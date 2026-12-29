import test from "node:test";
import assert from "node:assert/strict";
import { adaptTimePrompt, answerLimit, createAnswerTimer, timerLimits } from "../src/answer-timer.js";
import { createMicrophone } from "../src/microphone.js";

function fixture() {
  let now = 0, id = 0, expiry = 0;
  const jobs = new Map();
  const clock = {
    performance:{now:() => now},
    setTimeout(callback, delay) {
      jobs.set(++id,{callback,at:now+delay});
      return id;
    },
    clearTimeout(handle) { jobs.delete(handle); }
  };
  const timer = createAnswerTimer({clock,onChange(){},onExpire(){expiry++;}});
  function advance(ms) {
    // Simulate a late browser callback, rather than assuming ticks are exact.
    now += ms;
    for (const [handle,{callback,at}] of [...jobs]) {
      if (now < at) continue;
      jobs.delete(handle);
      callback();
    }
  }
  return {timer,advance,jobs,get expiry(){return expiry;}};
}

test("teacher limits expire once, with consistent timed instructions in both languages", () => {
  assert.deepEqual(timerLimits,[30,45,60,90]);
  for (const timeLimit of timerLimits) {
    const state = {style:"timed",timeLimit};
    assert.equal(answerLimit(state),timeLimit);
    const setup = fixture();
    setup.timer.start(answerLimit(state));
    setup.advance(timeLimit*1000-1);
    assert.equal(setup.timer.remaining,1);
    setup.advance(1);
    setup.advance(90000);
    assert.equal(setup.expiry,1);
    assert.equal(setup.timer.running,false);
    assert.equal(setup.timer.remaining,0);
    assert.equal(setup.jobs.size,0);
    for (const topic of ["intro","practical"]) {
      assert.equal(adaptTimePrompt("請用大約一分鐘介紹",topic,state),"請用"+timeLimit+" 秒介紹");
      assert.equal(adaptTimePrompt("用約一分鐘示範",topic,state),"用"+timeLimit+" 秒示範");
      assert.equal(adaptTimePrompt("In about a minute, show",topic,state),"In "+timeLimit+" seconds, show");
    }
    assert.equal(adaptTimePrompt("活動得返約一分鐘","scenario",state),"活動得返約一分鐘");
  }
  for (const timeLimit of [undefined,0,-1,NaN,120,"30"]) assert.equal(answerLimit({style:"timed",timeLimit}),45);
  assert.equal(answerLimit({style:"standard",timeLimit:30}),60);
  assert.equal(adaptTimePrompt("用約一分鐘","practical",{style:"standard"}),"用約一分鐘");
});

test("paused time is not charged, fractional seconds survive, and a retake cancels stale deadlines", () => {
  const setup = fixture();
  const {timer,advance,jobs} = setup;
  timer.start(45);
  advance(1450);
  timer.pause();
  assert.equal(timer.remaining,44);
  assert.equal(jobs.size,0);
  advance(60000);
  timer.start(45);
  advance(43549);
  assert.equal(timer.remaining,1);
  timer.start(45,true);
  assert.equal(timer.remaining,45);
  assert.equal(jobs.size,1);
  advance(2);
  assert.equal(setup.expiry,0);
  advance(45000);
  assert.equal(setup.expiry,1);
  timer.start(45);
  advance(2200);
  timer.pause(true);
  assert.equal(timer.remaining,undefined);
  assert.equal(jobs.size,0);
  advance(50000);
  assert.equal(setup.expiry,1);
});

function recorderFixture(getUserMedia) {
  const trace = [];
  class Recorder extends EventTarget {
    constructor() { super(); this.state="inactive"; }
    start() { this.state="recording"; trace.push("record"); }
    stop() {
      trace.push("stop");
      this.state="inactive";
      queueMicrotask(() => {
        this.dispatchEvent(Object.assign(new Event("dataavailable"),{data:new Blob(["new"])}));
        this.dispatchEvent(new Event("stop"));
      });
    }
  }
  const mic = createMicrophone({
    device:{navigator:{mediaDevices:{getUserMedia}},MediaRecorder:Recorder},
    resume: info => { trace.push(info); return true; },
    analyze:() => ({finish:() => ({durationMs:3400}),cancel(){}}),
    halt(){},running:()=>true,refresh(){}
  });
  return {mic,trace};
}

test("after permission only, restart a timed retake and finish saving before leaving", async () => {
  const wait = Promise.withResolvers();
  const draft = {clip:new Blob(["earlier"])};
  const {mic,trace} = recorderFixture(() => wait.promise);
  const start = mic.start(draft);
  assert.equal(draft.mic,"requesting");
  assert.deepEqual(trace,[]);
  wait.resolve({getTracks:()=>[{stop(){trace.push("release");}}]});
  await start;
  assert.deepEqual(trace,["record",{wasRunning:true,retake:true}]);
  mic.stop(() => trace.push(draft.mic));
  mic.stop(() => trace.push("duplicate"));
  assert.equal(draft.mic,"stopping");
  await Promise.resolve();
  assert.equal(await draft.clip.text(),"new");
  assert.equal(draft.voice.durationMs,3400);
  assert.deepEqual(trace.slice(2),["stop","release","review"]);
  assert.equal(mic.busy,false);
});

test("cancelling during permission or while saving keeps old answers and prevents stale navigation", async () => {
  const old = new Blob(["safe"]);
  const draft = {clip:old,voice:{durationMs:9000}};
  const wait = Promise.withResolvers();
  const {mic,trace} = recorderFixture(() => wait.promise);
  const start = mic.start(draft);
  mic.stop();
  wait.resolve({getTracks:()=>[{stop(){trace.push("release");}}]});
  await start;
  assert.deepEqual(trace,["release"]);
  assert.equal(draft.mic,"review");
  await mic.start(draft);
  mic.stop(() => trace.push("leave"));
  mic.cancel();
  await Promise.resolve();
  assert.equal(trace.includes("leave"),false);
  assert.equal(draft.clip,old);
  assert.equal(draft.voice.durationMs,9000);
  assert.equal(draft.mic,"review");
  assert.equal(mic.busy,false);
});

test("recording finalisation timeout restores the previous answer and ignores late stop events",async()=>{
  const scheduled=new Map(),recorders=[],tracks=[];
  let seq=0,leaves=0;
  const clock={setTimeout(fn,delay){scheduled.set(++seq,{fn,delay});return seq;},clearTimeout(id){scheduled.delete(id);}};
  class Recorder extends EventTarget{
    constructor(){super();this.state="inactive";recorders.push(this);}
    start(){this.state="recording";}
    stop(){this.state="inactive";}
    finish(text){
      this.dispatchEvent(Object.assign(new Event("dataavailable"),{data:new Blob([text])}));
      this.dispatchEvent(new Event("stop"));
    }
  }
  const mic=createMicrophone({
    clock,device:{MediaRecorder:Recorder,navigator:{mediaDevices:{async getUserMedia(){
      const track=new EventTarget();track.stop=()=>{track.released=true;};tracks.push(track);
      return {getTracks:()=>[track]};
    }}}},refresh(){},halt(){},running:()=>true,resume:()=>true,analyze:()=>({finish:()=>({durationMs:3000}),cancel(){}})
  });
  const old=new Blob(["previous"]);
  const draft={clip:old,typed:"kept",voice:{durationMs:5000}};
  await mic.start(draft);
  mic.stop(()=>leaves++);
  assert.equal(draft.mic,"stopping");
  assert.ok(tracks[0].released);
  assert.equal(scheduled.size,1);
  const {fn,delay}=[...scheduled.values()][0];
  assert.equal(delay,5000);
  fn();
  assert.equal(mic.busy,false);
  assert.equal(draft.mic,"review");
  assert.equal(draft.clip,old);
  assert.equal(draft.typed,"kept");
  assert.equal(draft.voice.durationMs,5000);
  assert.match(draft.micError,/原有錄音/);
  assert.equal(leaves,0);
  assert.equal(scheduled.size,0);
  // A device unplug ends the new recording. The stale attempt cannot mutate it.
  await mic.start(draft);
  recorders[0].finish("late");
  assert.equal(draft.clip,old);
  tracks[1].dispatchEvent(new Event("ended"));
  assert.equal(draft.mic,"stopping");
  recorders[1].finish("replacement");
  assert.equal(await draft.clip.text(),"replacement");
  assert.equal(mic.busy,false);
  assert.equal(scheduled.size,0);
  assert.equal(leaves,0);
});
