// Analyse a short, local power envelope. No transcription, audio playback or
// recording persistence. The MediaRecorder caller owns the microphone tracks.
const sampleMs = 50;
const longPauseMs = 1500;
const quietRms = 0.014;
const clamp = value => Math.max(0,Math.min(1,value));

function percentile(sorted, fraction) {
  return sorted[Math.floor((sorted.length - 1) * fraction)];
}

function waveform(samples, durationMs) {
  const bars = Array(60).fill(0);
  for (const {ms,rms} of samples) {
    const index = Math.min(bars.length - 1,Math.floor(ms / durationMs * bars.length));
    bars[index] = Math.max(bars[index],rms);
  }
  return bars;
}

// Use wall time rather than sample counts so a slow frame cannot become a
// fabricated pause. Short sounds, leading silence and trailing silence do not
// count as pauses between utterances.
export function analyseVoice(samples, durationMs) {
  if (!Number.isFinite(durationMs) || durationMs <= 0 || !samples.length) return;
  let previous = 0;
  let gap = 0;
  for (const {ms,rms} of samples) {
    if (!Number.isFinite(ms) || ms < previous || ms > durationMs || !Number.isFinite(rms) || rms < 0 || rms > 1) return;
    gap = Math.max(gap,ms - previous);
    previous = ms;
  }
  if (Math.max(gap,durationMs - previous) > 300 || samples.length * sampleMs < durationMs * 0.7) return;
  const stats = {durationMs,wave:waveform(samples,durationMs)};
  if (durationMs < 2000) return {...stats,status:"short"};
  const levels = samples.map(sample => sample.rms).sort((a,b) => a-b);
  const floor = percentile(levels,0.10);
  const peak = percentile(levels,0.97);
  // Very faint or steady signals cannot be reliably separated from noise.
  if (peak < 0.003 || peak < floor * 1.9) return {...stats,status:"unclear"};
  const threshold = Math.max(0.002, peak * 0.09, Math.min(floor * 2.5, peak * 0.4));
  const active = samples.filter(sample => sample.rms >= threshold);
  const segments = [];
  for (const {ms} of active) {
    const last = segments.at(-1);
    if (!last || ms - last.end > 200) segments.push({start:ms,end:ms,count:1});
    else {
      last.end = ms;
      last.count++;
    }
  }
  const sounds = segments.filter(segment => segment.count >= 3);
  if (sounds.reduce((total,segment) => total + segment.count,0) * sampleMs < 600) {
    return {...stats,status:"unclear"};
  }
  let pauses = 0;
  for (let index = 1; index < sounds.length; index++) {
    if (sounds[index].start - sounds[index - 1].end - sampleMs >= longPauseMs) pauses++;
  }
  const volume = percentile(active.map(sample => sample.rms).sort((a,b) => a-b),0.8);
  return {...stats,status:"measured",waitMs:Math.max(0,sounds[0].start - sampleMs),pauses,lowVolume:volume < quietRms};
}

export function createVoiceCoach(stream,onLevel = () => {},device = globalThis) {
  let context, source, analyser, timer, started;
  let closed = false;
  const samples = [];
  function cancel() {
    if (closed) return;
    closed = true;
    if (timer !== undefined) device.clearInterval(timer);
    // Disconnect only these nodes. A failed meter must never stop recording.
    try { source?.disconnect(); } catch {}
    try { analyser?.disconnect(); } catch {}
    try { context?.close()?.catch(() => {}); } catch {}
    samples.length = 0;
  }
  function finish() {
    if (closed) return;
    try {
      return analyseVoice(samples,device.performance.now() - started);
    } finally {
      cancel();
    }
  }

  try {
    const Audio = device.AudioContext || device.webkitAudioContext;
    if (!Audio) throw new Error("Web Audio unavailable");
    started = device.performance.now();
    context = new Audio();
    source = context.createMediaStreamSource(stream);
    analyser = context.createAnalyser();
    analyser.fftSize = 2048;
    source.connect(analyser);
    const useFloat = typeof analyser.getFloatTimeDomainData === "function";
    const buffer = useFloat ? new Float32Array(analyser.fftSize) : new Uint8Array(analyser.fftSize);
    if (context.state === "suspended") context.resume().catch(cancel);
    timer = device.setInterval(() => {
      if (closed || context.state !== "running") return;
      try {
        if (useFloat) analyser.getFloatTimeDomainData(buffer);
        else analyser.getByteTimeDomainData(buffer);
        let squares = 0;
        for (let i = 0; i < buffer.length; i++) {
          const value = useFloat ? buffer[i] : (buffer[i] - 128) / 128;
          squares += value * value;
        }
        const rms = clamp(Math.sqrt(squares / buffer.length));
        samples.push({ms:device.performance.now() - started,rms});
        onLevel(rms);
      } catch { cancel(); }
    },sampleMs);
  } catch { cancel(); }
  return {finish,cancel};
}

export function voiceMeter() {
  return `<div class="voice-input" hidden>
    <label for="voice-meter">即時音量</label>
    <meter id="voice-meter" min="0" max="1" value="0"></meter>
  </div>`;
}

export function updateVoiceMeter(level) {
  const meter = globalThis.document?.getElementById("voice-meter");
  if (!meter || !Number.isFinite(level)) return;
  meter.parentElement.hidden = false;
  // Compress the display scale for quiet microphones. Analysis uses raw RMS.
  meter.value = Math.sqrt(clamp(level * 3));
}

function drawWave(wave) {
  const scale = Math.max(0.03,...wave);
  return `<svg class="voice-wave" viewBox="0 0 300 48" preserveAspectRatio="none" role="img" aria-label="錄音音量波形，由左至右顯示聲音強弱">
    ${wave.map((value,index) => {
      const half = Math.max(1,Math.round(21 * Math.sqrt(clamp(value / scale))));
      const x = index * 5 + 2.5;
      return `<line x1="${x}" x2="${x}" y1="${24 - half}" y2="${24 + half}"/>`;
    }).join("")}
  </svg>`;
}

const seconds = ms => (ms / 1000).toFixed(1) + " 秒";
export function voiceFeedback(stats) {
  if (!stats || !Number.isFinite(stats.durationMs) || !Array.isArray(stats.wave) || !stats.wave.every(Number.isFinite)) return "";
  const measured = stats.status === "measured" && Number.isFinite(stats.waitMs) && Number.isInteger(stats.pauses);
  const tips = [];
  if (!measured) {
    tips.push(stats.status === "short"
      ? "錄音較短，未能估計等候同停頓。試講一個完整例子再回聽。"
      : "未能分辨說話同背景聲。試吓先回聽，再喺安靜位置試咪。");
  } else {
    if (stats.lowVolume) tips.push("收音偏細。試吓將咪移近少少，再回聽第一句。");
    if (stats.waitMs >= 3000) tips.push("開口前可以先諗一個關鍵詞，用一句短答講重點，再補例子。");
    if (stats.pauses) tips.push("回聽較長嘅停頓。如果當時搵緊字，試用「例如」接住講一件具體嘅事。");
    if (!tips.length) tips.push("回聽第一句，試吓喺重點同例子之間停一停，俾聽眾跟上。");
  }
  return `<section class="voice-feedback" aria-label="錄音回顧">
    <dl>
      <div><dt>錄音時長</dt><dd>${seconds(stats.durationMs)}</dd></div>
      ${measured ? `<div><dt>開口前等候</dt><dd>約 ${seconds(stats.waitMs)}</dd></div>
        <div><dt>較長停頓</dt><dd>${stats.pauses} 次</dd></div>` : ""}
    </dl>
    ${drawWave(stats.wave)}
    ${tips.map(tip => `<p>${tip}</p>`).join("")}
    ${measured ? `<p class="hint">按音量估算，背景聲會影響結果。只計回答中途至少 ${seconds(longPauseMs)} 嘅停頓。</p>` : ""}
  </section>`;
}
