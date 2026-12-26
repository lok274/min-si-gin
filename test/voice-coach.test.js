import assert from "node:assert/strict";
import test from "node:test";
import { analyseVoice, createVoiceCoach, voiceFeedback, voiceMeter, updateVoiceMeter } from "../src/voice-coach.js";

function envelope(...parts) {
  return parts.flatMap(([duration,rms]) => Array(duration / 50).fill(rms))
    .map((rms,index) => ({ms:50 * (index + 1),rms}));
}

test("ignore clicks and terminal silence; only count pauses of at least 1.5 seconds", () => {
  const samples = envelope([300,0],[50,0.5],[3150,0],[1200,0.04],[1500,0],[1600,0.05],[1450,0],[2000,0.03],[2500,0]);
  const stats = analyseVoice(samples,samples.at(-1).ms);
  assert.equal(stats.status,"measured");
  assert.equal(stats.waitMs,3500);
  assert.equal(stats.pauses,1);
  assert.equal(stats.lowVolume,false);
  assert.equal(stats.wave.length,60);
  const html = voiceFeedback(stats);
  for (const term of ["錄音時長","13.8 秒","開口前等候","3.5 秒","較長停頓","1 次","波形","關鍵詞","1.5 秒"]) {
    assert.ok(html.includes(term),term);
  }
  assert.doesNotMatch(html,/收音偏細|分數|評分/);
});

test("a quiet but distinct signal gets a microphone tip, silent or ambiguous inputs get no estimate", () => {
  const quiet = analyseVoice(envelope([1000,0.0004],[3000,0.009]),4000);
  assert.equal(quiet.lowVolume,true);
  assert.match(voiceFeedback(quiet),/收音偏細/);
  for (const samples of [
    envelope([4000,0]), envelope([4000,0.015]), envelope([4000,0.0005]),
    envelope([2000,0],[300,0.05],[1700,0]), envelope([200,0],[900,0.07])
  ]) {
    const stats = analyseVoice(samples,samples.at(-1).ms);
    assert.ok(["short","unclear"].includes(stats.status));
    assert.equal(stats.pauses,undefined);
    assert.equal(stats.waitMs,undefined);
    assert.doesNotMatch(voiceFeedback(stats),/收音偏細|開口前等候|較長停頓/);
  }
});

test("missing, throttled, or interrupted samples never become pause feedback", () => {
  const samples = envelope([3000,0.03],[2000,0]);
  assert.equal(analyseVoice(samples.filter(({ms})=>ms<1000 || ms>2000),5000),undefined);
  assert.equal(analyseVoice([],3000),undefined);
  assert.equal(analyseVoice(samples,5500),undefined);
  assert.equal(analyseVoice(samples.slice(12),5000),undefined);
  assert.equal(voiceFeedback(undefined),"");
  assert.equal(voiceFeedback({durationMs:NaN,wave:[]}),"");
  assert.equal(createVoiceCoach({},()=>{},{})?.finish(),undefined);
  assert.match(voiceMeter(),/id="voice-meter"/);
  assert.doesNotThrow(() => updateVoiceMeter(0.03));
});

function contextFixture({useByte=false,fail=false}={}) {
  let now = 0, callback;
  const count = {closed:0,source:0,analyser:0,stopped:0,cleared:0};
  const stream = {getTracks:() => [{stop(){ count.stopped++; }}]};
  const device = {
    performance:{now:()=>now},
    setInterval(fn,ms) { callback = fn; assert.equal(ms,50); return 1; },
    clearInterval() { count.cleared++; },
    AudioContext:class {
      state = "running";
      createMediaStreamSource(input) {
        assert.equal(input,stream);
        return {connect(){},disconnect(){ count.source++; }};
      }
      createAnalyser() {
        return {
          disconnect(){ count.analyser++; },
          getFloatTimeDomainData:useByte ? undefined : data => {
            if (fail) throw new Error("device disconnected");
            data.fill(now <= 1000 ? 0 : 0.125);
          },
          getByteTimeDomainData:data => data.fill(now <= 1000 ? 128 : 144)
        };
      }
      close() { count.closed++; return Promise.resolve(); }
    }
  };
  return {device,stream,count,tick() { now += 50; callback(); }};
}

test("both Web Audio formats emit RMS, then release once without stopping the recorder stream", () => {
  for (const useByte of [false,true]) {
    const {device,stream,count,tick} = contextFixture({useByte});
    const levels = [];
    const coach = createVoiceCoach(stream,level => levels.push(level),device);
    for (let i = 0; i < 80; i++) tick();
    assert.equal(levels[0],0);
    assert.equal(levels.at(-1),0.125);
    const stats = coach.finish();
    assert.equal(stats.durationMs,4000);
    assert.equal(stats.waitMs,1000);
    assert.equal(stats.pauses,0);
    assert.equal(coach.finish(),undefined);
    coach.cancel();
    tick();
    assert.equal(levels.length,80);
    assert.deepEqual(count,{closed:1,source:1,analyser:1,stopped:0,cleared:1});
  }
});

test("abandoning a recording and analyser failures discard feedback", () => {
  for (const fail of [false,true]) {
    const {device,stream,count,tick} = contextFixture({fail});
    const coach = createVoiceCoach(stream,()=>{},device);
    tick();
    coach.cancel();
    assert.equal(coach.finish(),undefined);
    tick();
    assert.deepEqual(count,{closed:1,source:1,analyser:1,stopped:0,cleared:1});
  }
});
