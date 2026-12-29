import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows, interviewVariants } from "../src/course-library.js";
import { createInterviewSession } from "../src/interview-session.js";
import { practiceSlots, drawPractice } from "../src/practice-plan.js";
import { beginRetry, endRetry, nextRound } from "../src/retry-session.js";
import { interviewerStyles, stylePicker, styleCue, autoInterviewer, styleDescription } from "../src/interviewer-style.js";
import { groupPractice } from "../src/group-practice.js";

function fixture(lang="mixed",style="standard") {
  const course=catalogueRows.findIndex(r=>r.code==="IT114105");
  const draw=drawPractice(interviewVariants(course,lang),{},lang,()=>0);
  const state={course,lang,style,draw,page:5,answers:new Map(),index:0,round:0};
  const session=createInterviewSession(state);
  function answer(key,fields={},skip=false) {
    const entry=session.entryFor(key,skip,{mode:"type",typed:"我剛剛試過一個方案。",...fields});
    state.answers.set(key,entry);
    return entry;
  }
  return {state,session,answer};
}

test("a skipped motivation can be practised, skipped again or cancelled without changing 14 slots",()=>{
  const {state,session,answer}=fixture();
  const original=answer("motive",{},true);
  assert.equal(session.route().length,14);
  assert.ok(beginRetry(state,"motive-follow"));
  assert.deepEqual(session.route(),["motive","motive-follow"]);
  answer("motive",{},true);
  assert.deepEqual(session.route(),["motive"]);
  assert.equal(endRetry(state),undefined);
  assert.ok(beginRetry(state,"motive"));
  answer("motive");
  answer("motive-follow");
  assert.equal(endRetry(state).entries.length,2);
  assert.equal(session.route().length,14);
  assert.equal(state.answers.get("motive"),original);
  assert.equal(state.answers.has("motive-follow"),false);
  assert.ok(beginRetry(state,"motive"));
  answer("motive");
  assert.equal(endRetry(state,false),undefined);
  assert.equal(state.answers.get("motive"),original);
});

test("a new recording keeps its own metrics and never replaces the first recording",()=>{
  const {state,answer}=fixture();
  const original=answer("intro",{mode:"mic",clip:new Blob(["one"]),voice:{durationMs:3100}});
  assert.equal(beginRetry(state,"intro",true),false);
  assert.equal(beginRetry(state,"motive"),false);
  assert.ok(beginRetry(state,"intro"));
  assert.equal(beginRetry(state,"intro"),false);
  const retry=answer("intro",{mode:"mic",clip:new Blob(["two"]),voice:{durationMs:4300}});
  const result=endRetry(state);
  assert.equal(state.answers.get("intro"),original);
  assert.equal(result.entries[0],retry);
  assert.notEqual(original.clip,retry.clip);
  assert.equal(result.entries[0].voice.durationMs,4300);
  assert.equal(original.voice.durationMs,3100);
});

test("an elective group does not leak into any other retry or replace its handout",()=>{
  const {state,session,answer}=fixture();
  state.groupTask=groupPractice(catalogueRows[state.course].area,"en",0);
  for (const key of practiceSlots) {
    answer(key);
    const expected=session.content(key);
    assert.ok(beginRetry(state,key));
    answer(key);
    assert.equal(endRetry(state).context,expected);
  }
  const first=answer("evidence",{materialCitation:"A"});
  const follow=answer("evidence-follow");
  assert.ok(beginRetry(state,"evidence"));
  const current=answer("evidence",{materialCitation:"B",typed:"9/20"});
  const second=answer("evidence-follow");
  const result=endRetry(state);
  assert.equal(result.context.material,session.content("evidence").material);
  assert.equal(first.citedMaterial.id,"A");
  assert.equal(current.citedMaterial.id,"B");
  assert.notEqual(follow.prompt,second.prompt);
  assert.equal(state.answers.get("evidence-follow").preceding,first);
  assert.equal(second.preceding,current);
});

test("the style selector reflects the current interview when returning to the notice",()=>{
  assert.equal(Object.keys(interviewerStyles).length,7);
  for (const [style,[,description]] of Object.entries(interviewerStyles)) {
    const html=stylePicker(style);
    assert.ok(html.includes('value="'+style+'" selected'));
    assert.ok(html.includes(description));
    assert.equal(html.match(/ selected/g).length,1);
  }
  assert.equal(stylePicker("unsupported"),stylePicker("standard"));
});

test("automatic interviewer uses existing course context, never guesses a real professor or imposes a timer",()=>{
  const row=code=>catalogueRows.find(r=>r.code===code);
  assert.equal(autoInterviewer(row("IT114105")).style,"rigorous");
  assert.equal(autoInterviewer(row("JS3648")).style,"challenge");
  assert.equal(autoInterviewer(row("JS3569")).style,"probing");
  assert.equal(autoInterviewer({area:"教育及社會服務"}).style,"friendly");
  assert.equal(autoInterviewer({}).style,"standard");
  assert.equal(autoInterviewer({area:"醫療及健康",schedule:{kind:"conflict",tags:["group"]}}).style,"rigorous");
  for(const r of catalogueRows){
    const pick=autoInterviewer(r);
    assert.ok(Object.hasOwn(interviewerStyles,pick.style));
    assert.notEqual(pick.style,"timed");
    assert.deepEqual(autoInterviewer(r),pick);
  }
  assert.match(stylePicker("auto",row("IT114105")),/value="auto" selected/);
  assert.match(styleDescription("auto",row("IT114105")),/嚴謹型.*模擬練習.*真實教授/);
});

test("the selected interviewer changes the live prompt and its report without altering source questions",()=>{
  for (const lang of ["mixed","yue","en","cmn"]) {
    const {state,session,answer}=fixture(lang);
    for (const [style,key] of Object.entries({friendly:"intro",rigorous:"experience",probing:"scenario-follow",challenge:"evidence-follow",timed:"motive"})) {
      state.style="standard";
      const raw=session.currentPrompt(key);
      state.style=style;
      const cue=styleCue(style,key,session.questionLanguage(key));
      assert.ok(cue);
      const saved=answer(key);
      assert.equal(saved.prompt,raw+" "+cue);
      assert.equal(saved.rawPrompt,raw);
      state.style="quiet";
      assert.equal(session.currentPrompt(key),raw);
    }
  }
});

test("practice cycles through three rounds and tolerates missing or stale history",()=>{
  assert.deepEqual([undefined,null,-1,"0",0,1,2,3].map(nextRound),[0,0,0,0,1,2,0,0]);
});
