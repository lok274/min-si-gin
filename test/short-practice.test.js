import test from "node:test";
import assert from "node:assert/strict";
import { createInterviewSession } from "../src/interview-session.js";
import { practiceSlots } from "../src/practice-plan.js";
import { catalogueRows } from "../src/course-library.js";
import { beginRetry,endRetry } from "../src/retry-session.js";
import { prepareLesson, readLesson, lessonUrl, sets, topics, quickTopics, yearChoices } from "../src/short-practice.js";
import { reportHighlights } from "../src/report-feedback.js";
import { questionClarification } from "../src/interview-activities.js";
import { qrSvg } from "../src/classroom-qr.js";

const defaults={course:2,topic:"evidence",lang:"yue",seconds:45,round:0,set:sets[0]};
const address="https://example.org/min-si-gin/?name=NAME&answer=PRIVATE#PRIVATE";
const generate=settings=>prepareLesson({...defaults,...settings});
const decoded=url=>readLesson(new URL(url).searchParams);

test("A shared URL only carries the public versioned exercise, with stale and malformed codes rejected",()=>{
  const state = generate({});
  state.notes="PRIVATE";state.answers=new Map([["evidence",{text:"NAME",clip:new Blob(["VOICE"])}]]);
  const url=lessonUrl(state,address);
  assert.match(url,/^https:\/\/example.org\/min-si-gin\/\?shared=1&lesson=v1\./);
  assert.doesNotMatch(url,/NAME|PRIVATE|VOICE|answer|#/);
  assert.deepEqual(decoded(url).short,state.short);
  assert.match(qrSvg(url),/<svg .*viewBox=/);
  for (const bad of [url+"x",url+"&lesson=abc",url+"&shared=0",url.replace("shared=1","shared=0"),
    url.replace("v1.","v2."),url.replace("2027","2026"),url.replace("evidence","intro"),
    url.replace("v1.2.","v1.0."),url.replace("base-0","base-1"),url.replace(".45.",".30.")])
    assert.equal(decoded(bad),null,bad);
  for(const bad of [{course:-1},{course:0.5},{course:catalogueRows.length},{topic:"__proto__"},{seconds:120},
    {round:3},{lang:"toString"},{set:"other"}]) assert.equal(generate(bad),null);
});

test("Every offered year uses its own catalogue entry",()=>{
  const archived=catalogueRows.filter(row=>row.archived);
  assert.ok(archived.length);
  for (const row of archived) {
    const years=yearChoices(row.index);
    assert.ok(years.some(r=>r===row));
    assert.ok(years.every(r=>r.series===row.series));
    const url=lessonUrl(generate({course:row.index}),address);
    assert.equal(decoded(url).course,row.index);
  }
});

test("The four quick topics and all eleven classroom topics support a prompt, follow-up and independent redo",()=>{
  assert.deepEqual(Object.keys(topics).sort(),practiceSlots.slice().sort());
  assert.equal(quickTopics.length,4);
  for(const lang of ["yue","en","cmn"]) for (const topic of practiceSlots) for (const set of sets) {
    const state={...generate({topic,lang,set}),answers:new Map(),index:0,page:5};
    const session=createInterviewSession(state);
    assert.deepEqual(session.route(),[topic,topic+"-follow"]);
    assert.equal(session.currentPrompt(topic),state.short.prompt);
    for(const key of session.route()) {
      assert.equal(session.question(),key);
      assert.ok(questionClarification(key,session.content(key),session.questionLanguage(key)));
      const entry=session.entryFor(key,false,{mode:"type",typed:"我會用資料 A，先確認時間。",materialCitation:"A"});
      assert.ok(entry.prompt && entry.example && entry.next,topic);
      state.answers.set(key,entry);
      state.index++;
    }
    const original=session.reportEntries(false);
    assert.equal(original.length,2);
    assert.ok(reportHighlights(original,session.questionLabel).target);
    assert.ok(beginRetry(state,topic));
    assert.deepEqual(session.route(),[topic]);
    assert.equal(state.answers.has(topic+"-follow"),false);
    assert.equal(session.currentPrompt(topic),state.short.prompt);
    state.answers.set(topic,session.entryFor(topic,false,{mode:"type",typed:"換一個例子。"}));
    assert.equal(endRetry(state).entries.length,1);
    assert.deepEqual(session.reportEntries(false),original);
  }
});
test("Shared group discussions and materials keep their selected version across devices and languages",()=>{
  for(const topic of ["collaboration","evidence"]) for(const lang of ["yue","en","cmn"]) {
    const seen=new Set();
    for(const round of [0,1,2]) {
      const lesson=generate({topic,lang,round});
      const reopened=decoded(lessonUrl(lesson,address));
      const context=l=>l.groupTask?.activity.turns??l.draw.evidence.questions.evidence.material.records;
      assert.deepEqual(context(lesson),context(reopened));
      seen.add(JSON.stringify(context(lesson)));
    }
    assert.equal(seen.size,3);
  }
});

test("A short-only follow-up counts as a real response even if the first turn was skipped",()=>{
  const lesson=generate({topic:"intro"});
  const state={...lesson,answers:new Map(),index:0,page:5};
  const session=createInterviewSession(state);
  state.answers.set("intro",session.entryFor("intro",true,{}));
  state.answers.set("intro-follow",session.entryFor("intro-follow",false,{mode:"type",typed:"同學見到我準備詳細筆記。"}));
  const summary=reportHighlights(session.reportEntries(false),session.questionLabel);
  assert.equal(summary.heading,"今局作答紀錄");
  assert.match(summary.good,/自我介紹追問/);
});

test("When the course has its own group material, the shortcut retains it",()=>{
  const row=catalogueRows.find(r=>r.code==="JS3648");
  for (const round of [0,1,2]) {
    const state=generate({course:row.index,topic:"collaboration",round});
    assert.equal(state.groupTask,state.draw.collaboration.questions.collaboration);
    assert.equal(state.groupTask.activity.turns.length,2);
  }
});
