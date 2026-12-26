import test from "node:test";
import assert from "node:assert/strict";
import { officialProgrammeRecords } from "../src/programmes.js";
import { catalogueSubject } from "../src/catalogue-subjects.js";
import { studyField } from "../src/study-fields.js";
import { appliedCase, appliedContexts } from "../src/course-cases.js";
import { appliedQuestions } from "../src/practice-plan.js";

function byCode(code) {
  const course = officialProgrammeRecords.find(row => row.code === code);
  assert.ok(course,code);
  return course;
}

function contexts(course) {
  const field = studyField(course);
  const applied = appliedContexts(course);
  return [
    ...field.contexts.map(item => item.case.join(" ")),
    ...applied.map(({situation,project},set) => {
      const questions = appliedQuestions(situation,project,course.modules?.[set] ?? situation.area,set);
      return ["scenario","course-case"].flatMap(key => [questions[key].zh,questions[key].en]).join(" ");
    })
  ];
}

test("all catalogue subjects have two base cases and three aligned bilingual project prompts", () => {
  for (const course of officialProgrammeRecords) {
    const {subject} = catalogueSubject(course);
    const field = studyField(course);
    assert.equal(field.caseKey === "general",subject === "跨學科及通識",course.title);
    assert.deepEqual(studyField(course,subject),field,course.title);
    const applied = appliedCase(course);
    assert.ok(applied,course.title);
    const variants = appliedContexts(course);
    assert.equal(variants.length,3);
    assert.equal(new Set(variants.map(row => row.project.case[0])).size,3,course.title);
    for (const item of [...field.contexts, applied]) {
      for (const pair of [item.area,item.case,item.step]) {
        assert.equal(pair.length,2);
        assert.ok(pair.every(text => text.trim()),course.title);
      }
    }
    const prompts = contexts(course);
    assert.equal(prompts.length,5);
    for (const text of prompts) assert.doesNotMatch(text,/undefined|null/);
  }
});

test("e-commerce programmes stay in retail for all five cases, including both project languages", () => {
  const courses = officialProgrammeRecords.filter(row => catalogueSubject(row).subject === "電子商務及零售");
  for (const code of ["BA114055K","BA114064"]) assert.ok(courses.includes(byCode(code)));
  assert.ok(courses.some(row => row.title.includes("管理及電子商務學")));
  for (const course of courses) {
    assert.equal(studyField(course).group,"商業與金融");
    for (const text of contexts(course)) {
      assert.match(text,/網店/);
      assert.match(text,/shop|online|checkout/i);
      assert.doesNotMatch(text,/路線|校園模型|測量|campus model|campus route/i);
    }
  }
});

test("play-based learning uses child participation, not software usability or video game design", () => {
  const course = byCode("CE114308");
  assert.equal(catalogueSubject(course).subject,"幼兒及特殊教育");
  assert.equal(studyField(course).group,"教育與照顧");
  for (const text of contexts(course)) {
    assert.match(text,/幼兒|同學|學生/);
    assert.doesNotMatch(text,/報名工具|網頁|試玩者|submit|button|playtester/i);
  }
  assert.equal(studyField(byCode("IT114206")).caseKey,"games");
  assert.equal(studyField(byCode("IT114105")).caseKey,"computing");
});

test("compound terms and secondary options cannot hijack the practice field", () => {
  for (const [code,subject,key] of [
    ["AS114113","醫學及獸醫","animal"],
    ["AS114211","化學、物理及實驗科學","lab"],
    ["CE114310","社會工作及社區服務","community"],
    ["JS3569","視覺、產品及室內設計","design"],
    ["JS1206","數學及統計","data"],
    ["JS6157","復康、視光及放射","clinical"],
    ["JS6028","建築、園境及城市規劃","architecture"],
    ["JSSV07","環境、地理及保育","environment"],
    ["JS3648","護理及助產","nursing"],
    ["JS7212","人工智能及數據科學","data"],
  ]) {
    const course = byCode(code);
    assert.equal(catalogueSubject(course).subject,subject,code);
    assert.equal(studyField(course).caseKey,key,code);
  }
});
