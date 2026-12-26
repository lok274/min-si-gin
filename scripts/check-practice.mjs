import assert from "node:assert/strict";
import { catalogueRows, interviewVariants } from "../src/course-library.js";
import { createInterviewSession } from "../src/interview-session.js";
import { practiceLanguage, practiceSlots, drawPractice } from "../src/practice-plan.js";
import { reportHighlights } from "../src/report-feedback.js";
import { questionClarification } from "../src/interview-activities.js";

const totals = { records:0, fixedReports:0, fixedQuestions:0, mixedReports:0, followUps:0, choices:0 };
const state = {};
const session = createInterviewSession(state);
const fakeClip = new Blob(["test only"],{type:"audio/webm"});
function check(value, key) {
  if (!value || /undefined|\[object Object\]/u.test(value)) throw new Error([state.course,key,value].join(" "));
}
function run(mode, fixed) {
  state.answers = new Map();
  state.selfReview = [false,false];
  for (state.index=0;state.index<session.route().length;state.index++) {
    const key = session.question();
    const details = session.content(key);
    const response = session.defaultResponse();
    response.mode = "type";
    response.typed = mode === "full" ? "我訪問咗三位同學，記錄佢哋遇到嘅問題。" : "ok";
    if (typeof mode === "number" && details.choices.length) {
      response.mode="choice";
      response.choice=Math.min(mode,details.choices.length-1);
    }
    if (mode === "audio") Object.assign(response,{mode:"mic",clip:fakeClip});
    if (key === "evidence" && (mode === "audio" || mode === "full")) response.materialCitation="B";
    const entry = session.entryFor(key,mode === "skip",response);
    check(entry.prompt,key);
    check(questionClarification(key,details,session.questionLanguage(key)),key);
    check(entry.example,key);
    check(entry.next,key);
    if (entry.mode === "choice") {
      assert.notEqual(entry.example,entry.text);
      if (fixed) totals.choices++;
    }
    if (key.endsWith("-follow")) {
      assert.notEqual(entry.example,state.answers.get(key.slice(0,-7)).example);
      if (fixed) totals.followUps++;
    }
    if (fixed) totals.fixedQuestions++;
    state.answers.set(key,entry);
  }
  const entries=session.reportEntries(false);
  assert.equal(entries.length,mode === "skip" ? 14 : 15);
  const {target,good,next}=reportHighlights(entries,session.questionLabel);
  check(target.example,"summary");
  check(good,"good");
  check(next,"next");
  if (fixed) totals.fixedReports++;
  else totals.mixedReports++;
}

for (const row of catalogueRows) {
  state.course=row.index;
  state.lang=practiceLanguage(row);
  const variants=interviewVariants(row.index,state.lang);
  for (const variant of variants) {
    state.draw=Object.fromEntries(practiceSlots.map(key=>[key,variant]));
    for (const mode of ["short",0,1,2,"skip","full","audio"]) run(mode,true);
  }
  let previous;
  for (const [i,mode] of ["short","full","skip","audio"].entries()) {
    state.draw=drawPractice(variants,previous,state.lang,()=>0.22*i);
    if (previous) for(const key of practiceSlots) assert.notEqual(state.draw[key].id,previous[key]);
    previous=Object.fromEntries(practiceSlots.map(key=>[key,state.draw[key].id]));
    run(mode,false);
  }
  totals.records++;
}
console.log(totals);
