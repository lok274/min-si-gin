import assert from "node:assert/strict";
import { catalogueRows, interviewVariants } from "../src/course-library.js";
import { createInterviewSession } from "../src/interview-session.js";
import { drawPractice, practiceLanguage, practiceSlots } from "../src/practice-plan.js";
import { beginRetry, endRetry, canChangeContext, twoChecks } from "../src/retry-session.js";
import { groupPractice } from "../src/group-practice.js";
import { interviewerStyles } from "../src/interviewer-style.js";

const totals={records:0,originalTopic:0,newContext:0,alternateGroups:0};
const styles=Object.keys(interviewerStyles);
for (const row of catalogueRows) {
  const course=row.index, lang=practiceLanguage(row), round=course%3;
  const rng=()=>((course*7+17)%100)/100;
  const draw=drawPractice(interviewVariants(course,lang,round),{},lang,rng);
  const answers=new Map();
  const state={course,lang,round,draw,answers,page:5,style:styles[course%styles.length]};
  const s=createInterviewSession(state);
  function submitAll(initial) {
    for (state.index=0;state.index<s.route().length;state.index++) {
      const key=s.question();
      const entry=s.entryFor(key,initial && key==="motive" && course%2===0,{
        mode:"type", typed:initial ? "我訪問過三位同學。" : "我會先核對兩次紀錄，再檢查原因。",
        materialCitation:initial ? "A" : "B"
      });
      assert.ok(entry.prompt && entry.example && entry.next, [course,key].join(" "));
      assert.doesNotMatch(entry.prompt,/undefined|\[object Object\]/);
      state.answers.set(key,entry);
    }
  }
  submitAll(true);
  const original=s.reportEntries(false);
  const count=s.answeredCount();
  assert.equal(original.length,course%2===0?14:15);
  for(const topic of practiceSlots) {
    const before=s.content(topic);
    const initial=answers.get(topic);
    assert.equal(twoChecks(topic).length,2);
    assert.ok(beginRetry(state,topic));
    assert.equal(s.question(),topic);
    assert.equal(s.currentPrompt(topic),initial.prompt);
    assert.equal(s.content(topic),before);
    submitAll(false);
    const result=endRetry(state);
    assert.equal(result.context,before);
    assert.equal(result.entries[0].language,initial.language);
    if(topic==="evidence") {
      assert.equal(result.entries[0].citedMaterial.id,"B");
      assert.equal(initial.citedMaterial.id,"A");
      assert.equal(result.entries[1].preceding,result.entries[0]);
      assert.notEqual(result.entries[1].prompt,answers.get("evidence-follow").prompt);
    }
    totals.originalTopic++;
    if(canChangeContext(topic)) {
      const observed=new Set();
      function fingerprint(item) {
        return JSON.stringify(item.material ?? item.activity?.turns ?? item[initial.english?"en":"zh"]);
      }
      observed.add(fingerprint(before));
      let previous;
      for(let i=0;i<2;i++) {
        assert.ok(beginRetry(state,topic,true,previous,rng));
        const changed=s.content(topic);
        observed.add(fingerprint(changed));
        assert.equal(observed.size,i+2, [course,topic,i].join(" "));
        submitAll(false);
        previous=endRetry(state);
        assert.equal(previous.context,changed);
        totals.newContext++;
      }
    }
    assert.equal(state.answers,answers);
    assert.equal(state.draw,draw);
    assert.equal(state.round,round);
    assert.equal(s.answeredCount(),count);
    assert.deepEqual(s.reportEntries(false),original);
  }
  if (!s.content("collaboration").activity) {
    state.groupTask=groupPractice(row.area,s.questionLanguage("collaboration"),round);
    const initial=state.groupTask;
    answers.set("collaboration",s.entryFor("collaboration",false,{mode:"type",typed:"我同意考生 A。"}));
    assert.ok(beginRetry(state,"collaboration",true,undefined,rng));
    assert.notDeepEqual(s.content("collaboration").activity.turns,initial.activity.turns);
    assert.equal(endRetry(state,false),undefined);
    assert.equal(state.groupTask,initial);
    totals.alternateGroups++;
  }
  totals.records++;
}
console.log(JSON.stringify(totals));
