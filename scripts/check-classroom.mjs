// Walk every catalogue-year row with each short topic. Exercise every duration,
// language and set across the catalogue without storing any student response.
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { prepareLesson,lessonUrl,readLesson,sets,topics } from "../src/short-practice.js";
import { createInterviewSession } from "../src/interview-session.js";
import { beginRetry,endRetry } from "../src/retry-session.js";
import { questionClarification } from "../src/interview-activities.js";
import { reportHighlights } from "../src/report-feedback.js";
import { timerLimits } from "../src/answer-timer.js";

const times=[0,...timerLimits];
let drills=0,qrLinks=0;
for(const row of catalogueRows) {
  for(const [i,topic] of Object.keys(topics).entries()) {
    const num=row.index+i;
    const useRound=topic==="evidence" || topic==="collaboration";
    const lesson=prepareLesson({course:row.index,topic,lang:["yue","cmn","en"][num%3],
      round:useRound?num%3:0,set:useRound?sets[0]:sets[num%sets.length],seconds:times[(num+i)%times.length]});
    const raw=lessonUrl(lesson,"https://example.org/practice/");
    const copy=readLesson(new URL(raw).searchParams);
    assert.deepEqual(copy.short,lesson.short);
    if(useRound) assert.deepEqual(lesson.groupTask?.activity ?? lesson.draw[topic].questions[topic].material,
      copy.groupTask?.activity ?? copy.draw[topic].questions[topic].material);
    qrLinks++;
    const state={...copy,answers:new Map(),index:0,page:5};
    const session=createInterviewSession(state);
    assert.equal(session.currentPrompt(topic),lesson.short.prompt);
    for (const key of session.route()) {
      assert.equal(session.question(),key);
      const details=session.content(key);
      assert.ok(questionClarification(key,details,session.questionLanguage(key)));
      const entry=session.entryFor(key,false,details.choices.length && num%2===0
        ? {mode:"choice",choice:num%details.choices.length}
        : {mode:"type",typed:"我想先了解問題，再設計一個小測試。",materialCitation:"B"});
      assert.ok(entry.example && entry.prompt && entry.next && !entry.prompt.includes("undefined"),[row.index,key]);
      state.answers.set(key,entry);
      state.index++;
    }
    const entries=session.reportEntries(false);
    assert.equal(entries.length,2);
    assert.ok(reportHighlights(entries,session.questionLabel).target);
    assert.ok(beginRetry(state,topic));
    assert.deepEqual(session.route(),[topic]);
    assert.equal(session.currentPrompt(topic),entries[0].prompt);
    state.answers.set(topic,session.entryFor(topic,false,{mode:"type",typed:"改為先試一小步。"}));
    assert.equal(endRetry(state).entries.length,1);
    assert.deepEqual(session.reportEntries(false),entries);
    drills++;
  }
}
console.log(JSON.stringify({records:catalogueRows.length,topics:Object.keys(topics).length,drills,lessonLinks:qrLinks}));
