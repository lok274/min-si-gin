import { createVoiceCoach } from "./voice-coach.js";

// A permission request, recorder and its pending final chunk belong to the
// same attempt. Never mutate the answer or open the microphone after leaving.
export function createMicrophone({refresh, halt, running, resume, onLevel, device=globalThis, analyze=createVoiceCoach}) {
  let active;
  function release(op) {
    clearTimeout(op.timeout);
    if (op.coach) {
      try {
        if (active===op) op.stats=op.coach.finish();
        else op.coach.cancel();
      } catch { /* A failed measurement must not lose a recording. */ }
      op.coach=undefined;
    }
    for (const track of op.stream?.getTracks() ?? []) track.stop();
    op.stream=undefined;
  }
  function cancel() {
    if (!active) return;
    const op = active;
    active = undefined;
    halt();
    try {
      if (op.recorder?.state === "recording") op.recorder.stop();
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
    if (op.draft.mic === "stopping" || op.recorder.state !== "recording") return;
    op.draft.mic = "stopping";
    halt();
    try {
      op.recorder.stop();
    } catch {
      return fail(op, "未能完成錄音，請重試或切換打字。");
    }
    release(op);
    if (active === op) refresh();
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
      op.stream = await device.navigator.mediaDevices.getUserMedia({audio:true});
      if (active !== op) return release(op);
      const recorder = op.recorder = new device.MediaRecorder(op.stream);
      recorder.addEventListener("dataavailable", e => {
        if (e.data.size && active === op) op.chunks.push(e.data);
      });
      recorder.addEventListener("error", () => fail(op, "錄音中斷，請重試或切換打字。"));
      recorder.addEventListener("stop", () => {
        release(op);
        if (active !== op) return;
        if (!op.chunks.length) return fail(op, "未有錄到聲音。請再試一次。");
        active = undefined;
        draft.clip = new Blob(op.chunks, {type:recorder.mimeType || op.chunks[0].type});
        draft.voice = op.stats;
        draft.mic = "review";
        halt();
        refresh(op.afterSave ? undefined : '[data-action="record"]');
        op.afterSave?.();
      });
      recorder.start();
      draft.mic = "recording";
      // In timed interviews the countdown owns the deadline, including the
      // 90-second teacher setting. There must not be two competing stop calls.
      const timed = resume({wasRunning,retake:Boolean(draft.clip)});
      if (!timed) op.timeout = setTimeout(() => {
        if (active === op) stop();
      },90000);
      try { op.coach = analyze(op.stream,onLevel); }
      catch { /* Recording works even without the Web Audio API. */ }
      refresh('[data-action="stop-record"]');
    } catch (err) {
      fail(op, ["NotAllowedError","SecurityError"].includes(err.name)
        ? "未能取得咪高峰權限。請允許後重試，或切換打字。"
        : "暫時無法使用咪高峰。請檢查裝置，或切換打字。");
    }
  }
  return {start,stop,cancel,get busy(){return !!active;}};
}
