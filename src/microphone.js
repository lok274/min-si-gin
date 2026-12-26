import { createVoiceCoach } from "./voice-coach.js";
// One live capture. A late permission response must never activate an abandoned question.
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
  }
  function cancel() {
    if (!active) return;
    const op = active;
    active = undefined;
    halt();
    try {
      if (op.recorder?.state === "recording") op.recorder.stop();
    } finally {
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
  function stop() {
    const op = active;
    if (!op) return;
    if (!op.recorder) {
      cancel();
      refresh();
      return;
    }
    if (op.recorder.state !== "recording") return;
    halt();
    op.draft.mic = "stopping";
    op.recorder.stop();
    release(op);
    refresh();
  }
  async function start(draft) {
    if (active) return;
    draft.micError = "";
    if (!device.MediaRecorder || !device.navigator.mediaDevices?.getUserMedia) {
      draft.micError = "目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。";
      refresh('[data-action="record"]');
      return;
    }
    device.speechSynthesis?.cancel();
    const wasRunning = running();
    halt();
    const op = active = {draft,chunks:[]};
    draft.mic = "requesting";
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
        halt();
        draft.clip = new Blob(op.chunks, {type:recorder.mimeType || op.chunks[0].type});
        draft.voice = op.stats;
        draft.mic = "review";
        refresh('[data-action="record"]');
      });
      recorder.start();
      try { op.coach = analyze(op.stream,onLevel); }
      catch { /* Recording works even without the Web Audio API. */ }
      draft.mic = "recording";
      if (wasRunning) resume();
      op.timeout = setTimeout(stop,90000);
      refresh('[data-action="stop-record"]');
    } catch (err) {
      fail(op, ["NotAllowedError","SecurityError"].includes(err.name)
        ? "未能取得咪高峰權限。請允許後重試，或切換打字。"
        : "暫時無法使用咪高峰。請檢查裝置，或切換打字。");
    }
  }
  return {start,stop,cancel,get busy(){return !!active;}};
}
