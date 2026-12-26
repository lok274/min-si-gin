import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { profileFor, matchRoles, occupationIndex, careerLesson } from "../src/career-directory.js";
import { jobSearch, jobList, profileView, comparisonView } from "../src/career-view.js";
import { createInterviewSession } from "../src/interview-session.js";
import { prepareLesson, lessonUrl, readLesson } from "../src/short-practice.js";

const latest=catalogueRows.filter(row=>!row.archived);
const byCode=code=>latest.find(r=>r.code===code).index;
const found=q=>latest.filter(r=>matchRoles(r.index,q).length).map(r=>r.index);
const titles=(code,q="")=>matchRoles(byCode(code),q).map(r=>r.title);

test("Career profiles cover each level and every year without merging historical records",()=>{
  assert.equal(latest.length,1001);
  assert.equal(catalogueRows.length-latest.length,35);
  assert.equal(new Set(latest.map(r=>r.subject)).size,59);
  for (const r of catalogueRows) {
    const p=profileFor(r.index);
    assert.equal(p.roles.length,3);
    assert.match(p.pathway,r.level==="學士"?/實習/:/銜接/);
    assert.ok(p.sources.some(([,url])=>url.includes("lifeplanning.edb.gov.hk")));
  }
  assert.deepEqual([profileFor(-1),profileFor("0"),profileFor(1e6)],[null,null,null]);
});

test("Nursing branches and qualifications are distinct from support roles",()=>{
  assert.deepEqual(found("Ｎｕｒｓｅ"),found("護士"));
  assert.deepEqual(found("nursing"),found("護士"));
  assert.equal(found("護士").length,16);
  assert.equal(found("RN").length,10);
  assert.equal(found("EN").length,6);
  assert.deepEqual(found("註冊精神科護士"),found("RN(P)"));
  assert.deepEqual(titles("JS3337","精神科 護士"),["註冊護士（精神科）"]);
  assert.deepEqual(titles("JS3648","精神科"),[]);
  assert.deepEqual(titles("AS114218","rn"),[]);
  for (const job of ["護士","律師","物理治療師","核數師","教師","社工","牙醫"]) {
    const indices=found(job);
    assert.ok(indices.length>0,job);
    for (const i of indices) assert.ok(matchRoles(i,job).every(r=>r.gated),job);
  }
});

test("Exact occupation lookup avoids broader roles, unrelated aliases and partial matches",()=>{
  assert.deepEqual(found("醫生"),found("doctor"));
  assert.equal(found("獸醫").length,1);
  assert.deepEqual(titles("AS114113","獸醫"),[]);
  assert.ok(titles("AS114113").includes("獸醫助理"));
  assert.deepEqual(found("律師"),found("lawyer"));
  assert.deepEqual(found("程式設計師"),found("software engineer"));
  assert.deepEqual(titles("IT114105","Software Engineer"),["程式員"]);
  assert.deepEqual(titles("IT114105","程式員 測試員"),[]);
  assert.deepEqual(found("UI/UX 設計師"),found("UX Designer"));
  assert.ok(found("UI/UX 設計師").length>0);
  assert.deepEqual(found("---"),[]);
  assert.deepEqual(found("i-do-not-exist"),[]);
});

test("Study schemes, dual degree options and educational technology retain distinct directions",()=>{
  assert.ok(titles("JS3223").includes("數據科學家"));
  assert.ok(titles("JS3223").includes("人工智能工程師"));
  assert.ok(titles("JS4386").includes("教學設計助理"));
  assert.ok(titles("JS1063").includes("人工智能工程師"));
  assert.ok(titles("JS1062").includes("會計師"));
  assert.ok(titles("JS1123").includes("犯罪研究助理"));
});

test("Occupation picker counts once globally and lists a shared occupation in each area",()=>{
  const jobs=occupationIndex(latest);
  assert.equal(jobs.length,new Set(jobs.map(j=>j.title)).size);
  const journalist=jobs.find(j=>j.title==="新聞記者");
  assert.equal(journalist.count,found(journalist.title).length);
  assert.ok(journalist.areas.includes("設計、媒體及表演"));
  assert.ok(journalist.areas.includes("商業及金融"));
  assert.doesNotMatch(jobSearch('"><img src=x>'),/<img/);
  assert.match(jobList([]),/清除其他條件/);
});

test("Programme profiles highlight a match without reassigning its practice button",()=>{
  const index=byCode("IT114105");
  const p=profileFor(index);
  const view=profileView(index,[],p.roles[2].title);
  assert.match(view,/job-match/);
  assert.ok(view.indexOf('data-occupation="2"')<view.indexOf('data-occupation="0"'));
  assert.match(view,/rel="noopener noreferrer"/);
  assert.match(comparisonView([byCode("JS3648"),byCode("JS3337")]),/兩個課程都有的職業例子/);
  assert.match(comparisonView([index,byCode("JS3648")]),/沒有重疊/);
});

test("Career practice never overwrites standard or shared classroom prompts",()=>{
  const i=byCode("JS3648");
  const options={course:i,topic:"motive",lang:"yue",round:0,set:"base-0",seconds:0};
  const base=prepareLesson(options);
  const link=lessonUrl(base,"https://example.org/");
  const task=careerLesson(i,0);
  assert.notEqual(task.short.prompt,base.short.prompt);
  assert.deepEqual(prepareLesson(options).short,base.short);
  assert.equal(readLesson(new URL(link).searchParams).short.prompt,base.short.prompt);
  assert.equal(lessonUrl(task,"https://example.org/"),null);
  for(const invalid of [[i,3],[i,-1],[i,0,"de"],[-1,0],[i,"1"]])assert.equal(careerLesson(...invalid),null);
  const state={...task,page:5,index:0,answers:new Map()};
  const s=createInterviewSession(state);
  assert.equal(s.defaultResponse().mode,"type");
  state.answers.set("motive",s.entryFor("motive",true,{}));
  assert.deepEqual(s.route(),["motive"]);
});
