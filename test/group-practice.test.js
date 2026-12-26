import test from "node:test";
import assert from "node:assert/strict";
import { subjectAreas } from "../src/catalogue-subjects.js";
import { groupPractice } from "../src/group-practice.js";
import { activityQuestions,questionClarification } from "../src/interview-activities.js";
import { standardQuestions } from "../src/practice-plan.js";

test("each subject offers a distinct optional bilingual group exercise with two candidates", () => {
  const briefs = new Set();
  const examples = new Set();
  for (const area of subjectAreas) {
    const prompt = groupPractice(area,"en");
    const {activity} = prompt;
    assert.equal(activity.kind,"group");
    assert.equal(activity.optional,true);
    assert.equal(activity.turns.length,2);
    assert.match(activity.brief[0],/模擬/);
    assert.match(activity.brief[1],/simulation/);
    assert.deepEqual(prompt.choices,[]);
    assert.equal(prompt.meaning,prompt.zh);
    for (const pair of [activity.brief,...activity.turns,prompt.clarification]) {
      assert.match(pair[0],/\p{Script=Han}/u);
      assert.match(pair[1],/[a-z]/i);
    }
    assert.notDeepEqual(activity.turns[0],activity.turns[1]);
    assert.match(prompt.answer.zh,/考生 [AB]/);
    assert.match(prompt.answer.en,/\b[AB]\b/);
    assert.equal(questionClarification("collaboration",prompt,"en"),prompt.clarification[1]);
    assert.equal(questionClarification("collaboration",prompt,"cmn-Hant"),prompt.clarification[0]);
    briefs.add(activity.brief[1]);
    examples.add(prompt.answer.zh);
  }
  assert.equal(briefs.size,11);
  assert.equal(examples.size,11);
});

test("optional group exercise keeps the standard route and original course scripts intact", () => {
  assert.equal(standardQuestions.length,15);
  assert.equal(standardQuestions.filter(key => key==="collaboration").length,1);
  for (const code of ["JS3648","JS8507"]) {
    const original = activityQuestions({code},"醫療及健康",0).collaboration;
    assert.equal(original.activity.kind,"group");
    assert.equal(original.activity.optional,undefined);
    assert.notDeepEqual(original.activity.turns,groupPractice("醫療及健康","en").activity.turns);
  }
  assert.equal(activityQuestions({code:"IT114105"},"資訊科技",0).collaboration,undefined);
  assert.notEqual(groupPractice("資訊科技","zh-HK").zh,groupPractice("資訊科技","cmn-Hant").zh);
  assert.deepEqual(groupPractice("未分類","en"),groupPractice("跨學科及通識","en"));
});
