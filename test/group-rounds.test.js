import test from "node:test";
import assert from "node:assert/strict";
import { subjectAreas } from "../src/catalogue-subjects.js";
import { groupPractice } from "../src/group-practice.js";
import { activityQuestions } from "../src/interview-activities.js";

const rounds = [0,1,2];

function checkScripts(questions) {
  for (const {activity,answer} of questions) {
    assert.equal(activity.kind,"group");
    assert.equal(activity.turns.length,2);
    for (const [zh,en] of [activity.brief,...activity.turns,[answer.zh,answer.en]]) {
      assert.match(zh,/\p{Script=Han}/u);
      assert.match(en,/[a-z]/i);
    }
    assert.match(answer.zh,/考生 [AB]/);
    assert.match(answer.en,/\b[AB]\b/);
  }
  for (const [lang,answerLang] of [[0,"zh"],[1,"en"]]) {
    const uniqueCount = list => new Set(list).size;
    assert.equal(uniqueCount(questions.map(q => q.activity.brief[lang])),questions.length);
    assert.equal(uniqueCount(questions.flatMap(q => q.activity.turns.map(pair => pair[lang]))),questions.length*2);
    assert.equal(uniqueCount(questions.map(q => q.answer[answerLang])),questions.length);
  }
}

test("each of the eleven optional discussions rotates through three distinct bilingual scripts", () => {
  const questions = subjectAreas.flatMap(area => rounds.map(round => {
    const prompt = groupPractice(area,"zh-HK",round);
    if (round === 0) assert.deepEqual(prompt,groupPractice(area,"zh-HK"));
    assert.deepEqual(prompt.activity,groupPractice(area,"en",round).activity);
    assert.equal(prompt.activity.optional,true);
    assert.match(prompt.activity.brief[0],/自選模擬練習/);
    assert.match(prompt.activity.brief[1],/Optional simulation/);
    return prompt;
  }));
  assert.equal(questions.length,33);
  checkScripts(questions);
  for (const round of rounds) {
    assert.deepEqual(groupPractice("未分類","en",round),groupPractice("跨學科及通識","en",round));
  }
});

test("required discussion rounds are independent of the question set for both programmes", () => {
  const questions = [["JS3648","醫療及健康"],["JS8507","教育及社會服務"]].flatMap(([code,area]) => rounds.map(round => {
    const prompt = activityQuestions({code},area,0,round).collaboration;
    if (round === 0) assert.deepEqual(prompt,activityQuestions({code},area,0).collaboration);
    assert.equal(prompt.activity.optional,undefined);
    for (const set of [1,2,3,4]) {
      assert.deepEqual(prompt,activityQuestions({code},area,set,round).collaboration);
    }
    assert.equal(activityQuestions({code:"IT114105"},"資訊科技",0,round).collaboration,undefined);
    return prompt;
  }));
  assert.equal(questions.length,6);
  checkScripts(questions);
});
