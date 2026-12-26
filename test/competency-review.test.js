import test from "node:test";
import assert from "node:assert/strict";
import { competencyReview, competencyResults, updateCompetencyReview } from "../src/competency-review.js";
import { standardQuestions } from "../src/practice-plan.js";
import { reportHighlights } from "../src/report-feedback.js";

const label = key => key;
const answer = (key, text, extra = {}) => ({key, mode:"type", text, language:"zh-HK", ...extra});
const skipped = standardQuestions.map(key => ({key, mode:"skip"}));
const render = (entries, checks = new Map()) => competencyReview(entries, label, checks, () => "<audio></audio>");

test("six collapsible areas cover the entire route exactly once and exclude omitted follow-ups", () => {
  const areas = competencyResults(skipped);
  assert.deepEqual(areas.map(area => area.title), ["自我認識","課程認識","邏輯思維","解難能力","溝通表達","團隊協作"]);
  assert.deepEqual(areas.flatMap(area => area.questions.map(q => q.key)).sort(), [...standardQuestions].sort());
  assert.ok(areas.every(area => area.status === "尚未練習"));
  assert.match(reportHighlights(skipped,label).heading,/未有作答/);
  const html = render(skipped.filter(entry => entry.key !== "motive-follow"));
  assert.equal(html.match(/data-retry-topic=/g).length,6);
  assert.equal(html.match(/<details /g).length,6);
  assert.doesNotMatch(html,/motive-follow|data-competency-check|做得好/);
});

test("a marked source or a choice alone cannot establish an ability", () => {
  for (const text of ["唔知","資料 B，我唔知。","B","我揀 B","Record B, I don’t know."]) {
    const entry = answer("evidence",text,{materialCitation:"B",citedMaterial:{id:"B"}});
    const summary = reportHighlights([entry],label);
    assert.doesNotMatch(summary.good,/資料 B|有標明|做得好/);
    assert.match(summary.next,/澄清/);
    assert.doesNotMatch(render([entry]),/data-competency-check/);
    assert.equal(competencyResults([entry],new Map([["evidence",[true,true]]]))[2].status,"可以加強");
  }
  assert.equal(competencyResults([{key:"intro",mode:"choice",text:"讀書"}])[0].status,"可以加強");
});

test("two related answers cannot pool their self-assessments, and feedback stays separate", () => {
  const entries = [answer("intro","<試答>"),answer("experience","負責分工")];
  const summary = reportHighlights(entries,label);
  const checks = new Map([["intro",[true,false]],["experience",[false,true]]]);
  assert.equal(competencyResults(entries,checks)[0].status,"可以加強");
  const badge = {dataset:{}}, hint = {};
  const panel = {dataset:{competency:"0"},querySelector:key => key.includes("status") ? badge : hint};
  const target = {dataset:{competencyCheck:"intro",point:"1"},checked:true,closest:() => panel};
  updateCompetencyReview(target,entries,checks);
  assert.equal(badge.textContent,"已展示");
  assert.match(hint.textContent,/自評/);
  assert.deepEqual(summary,reportHighlights(entries,label));
  assert.match(render(entries,checks),/&lt;試答&gt;/);
  assert.match(render(entries,checks),/data-point="1" checked/);
  target.checked = false;
  updateCompetencyReview(target,entries,checks);
  assert.equal(badge.textContent,"可以加強");
});

test("recordings require an explicit replay acknowledgement plus both self-assessments", () => {
  const mic = {key:"evidence",mode:"mic",clip:{},citedMaterial:{id:"B"}};
  const checks = new Map([["evidence",[false,true,true]]]);
  assert.equal(competencyResults([mic],checks)[2].status,"可以加強");
  assert.doesNotMatch(reportHighlights([mic],label).good,/資料 B/);
  assert.match(render([mic],checks),/我已回聽/);
  checks.get("evidence")[0] = true;
  assert.equal(competencyResults([mic],checks)[2].status,"已展示");
  assert.equal(competencyResults([{...mic,clip:null}],checks)[2].status,"可以加強");
  assert.equal(competencyResults([mic])[2].status,"可以加強");
});
