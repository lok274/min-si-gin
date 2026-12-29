import { createVoiceCoach } from "./voice-coach.js";

// A permission request, recorder and its pending final chunk belong to the
// same attempt. Never mutate the answer or open the microphone after leaving.
export function createMicrophone({refresh, halt, running, resume, onLevel, device=globalThis, analyze=createVoiceCoach, clock=globalThis}) {
  let active;
  function release(op) {
    clock.clearTimeout(op.permissionTimeout);
    clock.clearTimeout(op.timeout);
    clock.clearTimeout(op.finalizeTimeout);
    if (op.coach) {
      try {
        if (active===op) op.stats=op.coach.finish();
        else op.coach.cancel();
      } catch { /* A failed measurement must not lose a recording. */ }
      op.coach=undefined;
    }
    for (const track of op.stream?.getTracks() ?? []) {
      if (op.onEnded) track.removeEventListener?.("ended",op.onEnded);
      try{track.stop();}catch{/* A disconnected track must not block other releases. */}
    }
    op.stream=undefined;
  }
  function cancel() {
    if (!active) return;
    const op = active;
    active = undefined;
    halt();
    try {
      if (op.recorder&&op.recorder.state !== "inactive") op.recorder.stop();
    } catch { /* The input device may already have disconnected. */ }
    finally {
      release(op);
      op.draft.mic = op.draft.clip ? "review" : "ready";
    }
  }
  function fail(op, message) {
    if (active !== op) return;
    cancel();
    op.draft.micError = message;
    refresh('[data-action="record"]');
  }
  function stop(afterSave) {
    const op = active;
    if (!op) return;
    if (!op.recorder) {
      cancel();
      refresh();
      afterSave?.();
      return;
    }
    // Wait for dataavailable and stop before leaving this draft. The user can
    // request navigation while a manual stop is still being finalised.
    if (afterSave) op.afterSave ??= afterSave;
    if (op.draft.mic === "stopping") return;
    op.draft.mic = "stopping";
    halt();
    try {
      if(op.recorder.state!=="inactive")op.recorder.stop();
    } catch {
      return fail(op, "未能完成錄音，請重試或切換打字。");
    }
    release(op);
    if (active === op) {
      // Some devices become inactive without dispatching the final stop event.
      // Do not remain stuck in "stopping" or replace a good earlier recording
      // with an incomplete clip. A late event from this attempt is ignored.
      op.finalizeTimeout=clock.setTimeout(()=>{
        fail(op,"未能完成錄音回放。原有錄音及打字答案仍保留，可重試或切換打字。");
      },5000);
      refresh();
    }
  }
  async function start(draft) {
    if (active) return;
    draft.micError = "";
    if (!device.MediaRecorder || !device.navigator?.mediaDevices?.getUserMedia) {
      draft.micError = "目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。";
      refresh('[data-action="record"]');
      return;
    }
    device.speechSynthesis?.cancel();
    const wasRunning = running();
    const op = active = {draft,chunks:[]};
    draft.mic = "requesting";
    halt();
    refresh();
    try {
      // Browsers may leave the permission prompt pending indefinitely.
      op.permissionTimeout=clock.setTimeout(()=>{
        if(active===op && !op.recorder)fail(op,"等候咪高峰授權逾時。請檢查權限後重試，或切換打字。");
      },30000);
      op.stream = await device.navigator.mediaDevices.getUserMedia({audio:true});
      clock.clearTimeout(op.permissionTimeout);
      op.permissionTimeout=undefined;
      if (active !== op) return release(op);
      if(op.stream.active===false || op.stream.getAudioTracks?.().every(track=>track.readyState==="ended"))
        return fail(op,"咪高峰已斷線，請重新連接或切換打字。");
      const recorder = op.recorder = new device.MediaRecorder(op.stream);
      recorder.addEventListener("dataavailable", e => {
        if (e.data?.size && active === op) op.chunks.push(e.data);
      });
      recorder.addEventListener("error", () => fail(op, "錄音中斷，請重試或切換打字。"));
      recorder.addEventListener("stop", () => {
        release(op);
        if (active !== op) return;
        if (!op.chunks.length) return fail(op, "未有錄到聲音。請再試一次。");
        active = undefined;
        draft.clip = new Blob(op.chunks, {type:recorder.mimeType || op.chunks[0].type});
        op.chunks.length=0;
        draft.voice = op.stats;
        draft.mic = "review";
        halt();
        refresh(op.afterSave ? undefined : '[data-action="record"]');
        op.afterSave?.();
      });
      recorder.start();
      draft.mic = "recording";
      op.onEnded=()=>{
        if(active===op&&draft.mic==="recording")stop();
      };
      for(const track of op.stream?.getTracks()??[])track.addEventListener?.("ended",op.onEnded,{once:true});
      // In timed interviews the countdown owns the deadline, including the
      // 90-second teacher setting. There must not be two competing stop calls.
      const timed = resume({wasRunning,retake:Boolean(draft.clip)});
      if (!timed) op.timeout = clock.setTimeout(() => {
        if (active === op) stop();
      },90000);
      try { op.coach = analyze(op.stream,onLevel); }
      catch { /* Recording works even without the Web Audio API. */ }
      refresh('[data-action="stop-record"]');
    } catch (err) {
      fail(op, ["NotAllowedError","SecurityError"].includes(err.name)
        ? "未能取得咪高峰權限。可先切換打字，或允許使用咪高峰後再試。"
        : "暫時無法使用咪高峰。請檢查裝置，或切換打字。");
    }
  }
  return {start,stop,cancel,get busy(){return !!active;}};
}
