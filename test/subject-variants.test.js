import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows, interviewVariants, programs } from "../src/course-library.js";
import { practiceLanguage, practiceQuestionLanguage, standardQuestions } from "../src/practice-plan.js";
import { citeMaterial, materialFollowUp } from "../src/interview-materials.js";
import { studyField } from "../src/study-fields.js";

test("every course generates five variants with the right title, material and displayed language", () => {
  for (const course of catalogueRows) {
    const {index,title} = course;
    assert.equal(programs[index].title,title);
    const mode = practiceLanguage(course);
    const variants = interviewVariants(index,mode);
    assert.equal(variants.length,5,title);
    for (const {questions} of variants) {
      for (const key of standardQuestions) {
        const prompt = questions[key] ?? questions[key.replace(/-follow$/,"")].openFollow;
        const lang = practiceQuestionLanguage(mode,key) === "en" ? "en" : "zh";
        const text = prompt[lang];
        assert.ok(text?.trim(),title + " " + key);
        assert.doesNotMatch(text,/undefined|null/);
        if (mode === "cmn") assert.doesNotMatch(text,/[嘅哋喺唔咗搵俾冇]/u);
      }
      assert.equal(questions.evidence.material,questions["evidence-follow"].material);
      const scenario = [questions.scenario,questions["course-case"]].flatMap(q => [q.zh,q.en]).join(" ");
      if (course.subject === "電子商務及零售") {
        assert.doesNotMatch(scenario,/校園模型|量度.*路線|campus model|campus route/i);
        assert.match(scenario,/網店|市場學|商業定量分析/);
      }
      if (course.code === "CE114308") {
        assert.doesNotMatch(scenario,/試玩者|網頁|報名工具|playtester|button/i);
        assert.match(scenario,/幼兒|小組活動|學生/);
      }
    }
  }
});

test("specialised handouts and demonstrations share the subject used in the interview", () => {
  const focus = {
    retail:[/網店/,/online order/i],
    food:[/烘焙/,/bakery/i],
    animal:[/動物/,/dog/i],
  };
  const seen = new Set();
  for (const row of catalogueRows) {
    const {caseKey} = studyField(row,row.subject);
    if (!focus[caseKey]) continue;
    for (const {questions} of interviewVariants(row.index,practiceLanguage(row))) {
      const {material} = questions.evidence;
      assert.match(material.title[0],focus[caseKey][0]);
      assert.match(questions.practical.en,focus[caseKey][1]);
      assert.doesNotMatch(questions.practical.zh,/接駁車|校園健康活動/);
      seen.add(caseKey);
      for (const record of material.records) {
        const citation = citeMaterial(material,record.aliases[0]);
        assert.equal(citation?.id,record.id);
        const follow = materialFollowUp(material,citation);
        for (const lang of ["zh","en"]) {
          assert.ok(follow[lang].includes(record.follow[lang]));
          assert.ok(follow.answer[lang]?.length >= 12);
          assert.equal(follow.answer[lang],record.example[lang]);
        }
      }
    }
  }
  assert.deepEqual(seen,new Set(Object.keys(focus)));
});
