import test from "node:test";
import assert from "node:assert/strict";
import { subjects, readGrades } from "../src/dse.js";
import { fields } from "../src/subject-guide.js";
import { juniorSubjects, subjectGroups } from "../src/junior-subjects.js";

test("each DSE elective option has one guide and one EDB learning area",()=>{
  const ids=Object.keys(subjects).sort();
  assert.deepEqual(Object.keys(juniorSubjects).sort(),ids);
  assert.deepEqual(subjectGroups.flatMap(group=>group.ids).sort(),ids);
  const byArea=Object.fromEntries(subjectGroups.map(({label,ids})=>[label,ids]));
  assert.equal(subjectGroups.length,7);
  assert.deepEqual(byArea,{
    "中國語文教育":["clit"],
    "英國語文教育":["elit"],
    "個人、社會及人文教育":["chist","econ","ethics","geog","history","tourism"],
    "科學教育":["bio","chem","phy"],
    "科技教育":["bafs","design","health","ict","living","food"],
    "藝術教育":["music","art"],
    "體育":["pe"]
  });
});

test("Technology and Living has two exploration activities but counts as one DSE subject",()=>{
  const {living,food}=juniorSubjects;
  assert.notEqual(living.tryIt,food.tryIt);
  assert.match(living.learn,/服裝、成衣與紡織/);
  assert.match(food.learn,/食品科學與科技/);
  assert.equal(living.url,food.url);
  assert.equal(new Set(Object.values(juniorSubjects).map(s=>s.url)).size,19);
  for(const option of ["living","food"]){
    assert.deepEqual(readGrades({electives:[[option,"4"]]}).errors,[]);
  }
  assert.ok(readGrades({electives:[["living","4"],["food","4"]]}).errors.length);
});

test("every introduction has an activity, an official guide and valid study fields",()=>{
  for(const [id,{learn,interest,tryIt,areas,url}] of Object.entries(juniorSubjects)){
    for(const sentence of [learn,interest,tryIt]){
      assert.match(sentence,/^[^。！？\n]+。$/u,id);
      assert.match(sentence,/\p{Script=Han}/u,id);
    }
    assert.ok(areas.length>=1 && areas.length<=3,id);
    assert.equal(new Set(areas).size,areas.length,id);
    for(const area of areas) assert.ok(Object.hasOwn(fields,area),id+" → "+area);
    const guide=new URL(url);
    assert.equal(guide.origin,"https://www.edb.gov.hk",id);
    assert.match(guide.pathname,/^\/attachment\/(tc|en)\/curriculum-development\/kla\/.+\.pdf$/i,id);
  }
});
