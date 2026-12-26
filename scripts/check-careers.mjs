// Test every year, occupation and language using the actual session and retry engines.
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { profileFor, careerLesson, englishTitle, matchRoles, occupationIndex } from "../src/career-directory.js";
import { lessonUrl } from "../src/short-practice.js";
import { createInterviewSession } from "../src/interview-session.js";
import { beginRetry, endRetry } from "../src/retry-session.js";
import { questionClarification } from "../src/interview-activities.js";

const jobs=new Map(), fields=new Set(), links=new Set();
let drills=0;
for (const {index} of catalogueRows) {
  const p=profileFor(index);
  assert.ok(p?.pathway && p.field && p.skill, index);
  assert.equal(p.roles.length,3);
  assert.equal(new Set(p.roles.map(r=>r.title)).size,3);
  fields.add(p.field);
  assert.ok(p.sources.length>=2);
  for (const [label,url] of p.sources) {
    assert.ok(label && new URL(url).protocol==="https:");
    assert.doesNotMatch(label+url,/undefined/);
    links.add(url);
  }
  for (const [position,role] of p.roles.entries()) {
    assert.ok(role.title && role.task && role.aliases.every(Boolean));
    assert.match(englishTitle(role),/[a-z]{3}/i);
    assert.equal(typeof role.gated,"boolean");
    if (jobs.has(role.title)) assert.equal(jobs.get(role.title),role.gated,role.title);
    jobs.set(role.title,role.gated);
    assert.deepEqual(matchRoles(index,role.title),[role]);
    assert.ok(matchRoles(index,englishTitle(role)).includes(role),role.title);
    for (const lang of ["yue","cmn","en"]) {
      const lesson=careerLesson(index,position,lang);
      assert.equal(lessonUrl(lesson,"https://example.org/"),null);
      const state={...lesson,page:5,index:0,answers:new Map()};
      const s=createInterviewSession(state);
      assert.deepEqual(s.route(),["motive","motive-follow"]);
      assert.equal(s.currentPrompt("motive"),lesson.short.prompt);
      assert.ok(lesson.short.prompt.includes(lang==="en"?englishTitle(role):role.title));
      for (const key of s.route()) {
        assert.equal(s.question(),key);
        assert.ok(questionClarification(key,s.content(key),s.questionLanguage(key)));
        const entry=s.entryFor(key,false,drills%2 ?
          {mode:"type",typed:lang==="en"?"I helped with our school fair.":"我曾經幫忙籌辦校園開放日。"} :
          {mode:"mic",clip:new Blob(["test"])});
        assert.ok(entry.example && entry.next && entry.prompt);
        assert.doesNotMatch(entry.example+entry.prompt,/undefined|\[object Object\]/);
        state.answers.set(key,entry);
        state.index++;
      }
      const first=s.reportEntries(false);
      assert.equal(first.length,2);
      assert.ok(beginRetry(state,"motive"));
      assert.deepEqual(s.route(),["motive"]);
      assert.equal(s.currentPrompt("motive"),first[0].prompt);
      state.answers.set("motive",s.entryFor("motive",false,{mode:"type",typed:"今次我想加上個人例子。"}));
      assert.equal(endRetry(state).entries.length,1);
      assert.deepEqual(s.reportEntries(false),first);
      drills++;
    }
  }
}
const nonArchived=catalogueRows.filter(r=>!r.archived);
const visible=nonArchived.filter(r=>!r.intake);
console.log(JSON.stringify({rows:catalogueRows.length,nonArchived:nonArchived.length,defaultVisible:visible.length,fields:fields.size,
  occupations:jobs.size,currentOccupations:occupationIndex(visible).length,
  checkQualifications:[...jobs.values()].filter(Boolean).length,sourceUrls:links.size,drills}));
