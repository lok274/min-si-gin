import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows,interviewVariants } from "../src/course-library.js";
import { practiceLanguage } from "../src/practice-plan.js";
import { citeMaterial,materialFollowUp,materialQuestions } from "../src/interview-materials.js";
import { questionClarification } from "../src/interview-activities.js";

// Exercise the real dispatch for all catalogue rows, including specialist
// handouts that take precedence over the broad subject area.
const families = new Map();
for (const row of catalogueRows) {
  const title = materialQuestions(row,0,0).evidence.material.title[0];
  if (!families.has(title)) families.set(title,row);
}
const materials = [...families.values()].flatMap(row =>
  [0,1,2].map(round => materialQuestions(row,0,round).evidence.material)
);

test("all 17 material families serve three distinct bilingual contexts through the interview draw",()=>{
  assert.equal(families.size,17);
  for (const row of families.values()) for (const round of [0,1,2]) {
    const variants = interviewVariants(row.index,practiceLanguage(row),round);
    assert.equal(variants.length,5);
    const expected = materialQuestions(row,0,round).evidence.material;
    assert.deepEqual(expected.records.map(record=>record.id),["A","B"]);
    for (const [slot,{questions}] of variants.entries()) {
      for (const key of ["evidence","evidence-follow"]) {
        const prompt = questions[key];
        assert.equal(prompt.material,expected);
        assert.match(prompt.zh,/\p{Script=Han}/u);
        assert.match(prompt.en,/[a-z]/i);
      }
      assert.equal(questions.evidence.zh,materialQuestions(row,slot,round).evidence.zh);
    }
  }
  for (const key of ["title","context"]) for(const i of [0,1])
    assert.equal(new Set(materials.map(m=>m[key][i])).size,51,key);
  for (const {title,context,task} of materials) for(const pair of [title,context,task]) {
    assert.match(pair[0],/\p{Script=Han}/u);
    assert.match(pair[1],/[a-z]/i);
  }
});

test("all 102 A/B records support a numeric citation, a targeted question and bilingual guidance",()=>{
  for(const material of materials) {
    const [a,b] = material.records;
    for(const lang of ["zh","en"]) {
      assert.notEqual(a.follow[lang],b.follow[lang]);
      assert.notEqual(a.example[lang],b.example[lang]);
    }
    for (const record of material.records) {
      const where = material.title[0]+" "+record.id;
      const figure = record.aliases.find(alias=>/\d/.test(alias));
      assert.ok(figure,where);
      const cite = citeMaterial(material,figure);
      assert.deepEqual(cite,{id:record.id,detail:figure},where);
      const prompt = materialFollowUp(material,cite);
      assert.equal(prompt.material,material);
      for (const lang of ["zh","en"]) {
        assert.ok(prompt[lang].includes(figure),where);
        assert.ok(prompt[lang].includes(record.follow[lang]),where);
        assert.equal(prompt.answer[lang],record.example[lang],where);
        assert.match(prompt.answer[lang],lang==="zh"?/\p{Script=Han}/u:/[a-z]/i,where);
        assert.ok(questionClarification("evidence-follow",prompt,lang==="zh"?"zh-HK":"en").includes(record.id),where);
      }
    }
  }
});

test("the displayed Chinese and English records resolve to the right A/B citation without manual selection",()=>{
  for(const material of materials) for(const record of material.records) for(const lang of ["zh","en"]) {
    const where = material.title[0]+" "+record.id+" "+lang;
    const citation = citeMaterial(material,record[lang]);
    assert.equal(citation?.id,record.id,where);
    assert.ok(citation.detail,where);
    const prompt = materialFollowUp(material,citation);
    assert.ok(prompt[lang].includes(record.id),where);
    assert.ok(prompt.answer[lang]?.length>8,where);
  }
});
