export const timerLimits = Object.freeze([30, 45, 60, 90]);

export function answerLimit(state) {
  if (state.style !== "timed") return 60;
  return timerLimits.includes(state.timeLimit) ? state.timeLimit : 45;
}

// Only adapt instructions about the student's own response. A minute in
// a case study, group plan or follow-up belongs to the scenario itself.
export function adaptTimePrompt(text, key, state) {
  if (!text || state.style !== "timed" || !["intro", "practical"].includes(key)) return text;
  const limit = answerLimit(state);
  return text.replace(/大?約一分鐘/g, limit + " 秒")
    .replace(/about a minute/gi, limit + " seconds");
}

// A monotonic deadline preserves sub-second time through permission prompts
// and pauses. Only one scheduled tick may expire the current question.
export function createAnswerTimer({onChange, onExpire, clock = globalThis}) {
  let remainingMs, deadline, handle;
  const now = () => clock.performance.now();
  function unschedule() {
    clock.clearTimeout(handle);
    handle = undefined;
    deadline = undefined;
  }
  function tick() {
    remainingMs = Math.max(0, deadline - now());
    if (remainingMs <= 0) {
      unschedule();
      onChange();
      onExpire();
      return;
    }
    // Align the next update to the next whole-second display change.
    const delay = Math.ceil(remainingMs % 1000) || 1000;
    handle = clock.setTimeout(tick, delay);
    onChange();
  }
  function start(seconds, restart = false) {
    if (deadline !== undefined && !restart) return;
    unschedule();
    if (!remainingMs || restart) remainingMs = seconds * 1000;
    deadline = now() + remainingMs;
    tick();
  }
  function pause(reset = false) {
    if (reset) remainingMs = undefined;
    else if (deadline !== undefined) remainingMs = Math.max(0, deadline - now());
    unschedule();
    onChange();
  }
  return {
    start, pause,
    get running() { return deadline !== undefined; },
    get remaining() { return remainingMs === undefined ? undefined : Math.ceil(remainingMs / 1000); }
  };
}
