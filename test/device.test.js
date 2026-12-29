import test from "node:test";
import assert from "node:assert/strict";
import {createMicrophone} from "../src/microphone.js";
import {clearHistory,drawPrefix,recentKey,hasDraft,sameSubmission} from "../src/history.js";

test("remove every draw, including ones no longer in recents, without touching unrelated data",()=>{
  const keys=new Set([recentKey,drawPrefix+"1",drawPrefix+"2",drawPrefix+"old","other","other."+drawPrefix]);
  const storage={get length(){return keys.size;},key:i=>[...keys][i],removeItem:k=>keys.delete(k)};
  clearHistory(storage,new Set(["1"]));
  assert.deepEqual([...keys],[recentKey,drawPrefix+"2",drawPrefix+"old","other","other."+drawPrefix]);
  clearHistory(storage);
  assert.deepEqual([...keys],["other","other."+drawPrefix]);
});

test("unfinished text, citations and recordings are drafts, changed material invalidates the follow-up",()=>{
  const before={mode:"type",text:"Yes",materialCitation:"A"};
  assert.ok(sameSubmission(before,{...before}));
  assert.ok(!sameSubmission(before,{...before,materialCitation:"B"}));
  assert.ok(!sameSubmission(before,{...before,text:"No"}));
  assert.ok(!hasDraft({typed:" "}));
  assert.ok(!hasDraft({choice:null}));
  for(const draft of [{choice:0},{choice:2},{typed:"test"},{clip:new Blob(["test"])},{materialCitation:"B"}]) assert.ok(hasDraft(draft));
});

function makeMic(getUserMedia,MediaRecorder=class {}) {
  return createMicrophone({device:{MediaRecorder,navigator:{mediaDevices:{getUserMedia}}},
    refresh(){},halt(){},running:()=>false,resume(){}});
}

test("late permission after leaving never opens a recorder and releases tracks",async()=>{
  const wait=Promise.withResolvers();
  const draft={};
  let stopped=false, opened=false;
  const mic=makeMic(()=>wait.promise,class {constructor(){opened=true;}});
  const result=mic.start(draft);
  mic.stop();
  wait.resolve({getTracks:()=>[{stop(){stopped=true;}}]});
  await result;
  assert.equal(stopped,true);
  assert.equal(opened,false);
  assert.equal(mic.busy,false);
  assert.equal(draft.mic,"ready");
});

test("denied or interrupted re-recording keeps the earlier clip available",async()=>{
  const clip=new Blob(["existing"]);
  for(const reason of ["NotAllowedError","NotFoundError"]) {
    const mic=makeMic(async()=>{throw new DOMException("test",reason);});
    const draft={clip};
    await mic.start(draft);
    assert.equal(mic.busy,false);
    assert.equal(draft.mic,"review");
    assert.equal(draft.clip,clip);
    assert.match(draft.micError,/切換打字/);
  }
});

test("an empty recording reports an error and releases its stream",async()=>{
  let stopped=false;
  const mic=makeMic(async()=>({getTracks:()=>[{stop(){stopped=true;}}]}),class extends EventTarget {
    start(){this.state="recording";}
    stop(){this.state="inactive";queueMicrotask(()=>this.dispatchEvent(new Event("stop")));}
  });
  const draft={};
  await mic.start(draft);
  mic.stop();
  await Promise.resolve();
  assert.ok(stopped);
  assert.equal(mic.busy,false);
  assert.match(draft.micError,/未有錄到/);
  assert.equal(draft.clip,undefined);
});
