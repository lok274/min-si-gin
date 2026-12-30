import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows,interviewVariants} from "../src/course-library.js";
import {audiences,toolOrder} from "../src/study-entry.js";
import {drawPractice} from "../src/practice-plan.js";
import {autoInterviewer} from "../src/interviewer-style.js";
import {createInterviewSession} from "../src/interview-session.js";
import {gradeAim,gradeCue,juniorFollow} from "../src/grade-practice.js";
import {reportHighlights,retryHint} from "../src/report-feedback.js";

const students=[1,2,3,4,5,6];
const languages=["yue","en","mixed","cmn"];
const vtc=catalogueRows.find(r=>r.code==="IT114105");
const answer={mode:"type",typed:"我鍾意電腦，因為可以幫到人。"};
function setup(row,lang,seed=0){
  const course=row.index;
  const draw=drawPractice(interviewVariants(course,lang),{},lang,()=>seed);
  return {course,lang,draw,page:5,style:autoInterviewer(row).style,styleChoice:"auto",answers:new Map()};
}
test("tool order limits S1–2 to activities, S3 to subjects, S4 to careers, S5 to study and S6 to applications",()=>{
  const keys="junior match role dse path list progress updates portfolio".split(" ");
  assert.deepEqual(Object.values(audiences).map(x=>x.grade),[...students,undefined]);
  for(const [key,{grade,label,first}] of Object.entries(audiences)){
    const order=toolOrder(grade===6?[...keys,"catalogue"]:keys,key);
    assert.deepEqual(order.slice(0,first.length),first);
    assert.deepEqual(order.toSorted(),grade<=2?[]:grade===3?["junior"]:grade===4?["portfolio","role"]:grade===5?["dse","match"]:grade===6?["catalogue","list"]:keys.toSorted());
    if(grade)assert.equal(gradeAim(grade).name,label);
  }
  assert.deepEqual(toolOrder(keys,""),keys);
  for(const value of [undefined,0,7,"1",1.2])assert.ok(!gradeAim(value));
});
test("same VTC answer receives six distinct prompts, review criteria and retry directions",()=>{
  for(const lang of languages){
    const prompts=new Set(),checks=new Set(),junior=new Set();
    for(const grade of students){
      const state={...setup(vtc,lang),grade};
      const session=createInterviewSession(state);
      const a=session.entryFor("motive",false,answer);
      state.answers.set("motive",a);
      const follow=session.currentPrompt("motive-follow");
      const entries=session.reportEntries(false);
      assert.equal(entries.find(e=>e.key==="motive").prompt,a.prompt);
      assert.equal(entries.find(e=>e.key==="motive-follow").prompt,follow);
      assert.equal(a.grade,grade);
      assert.ok(reportHighlights([a],k=>k,grade).next.includes(gradeAim(grade).next));
      assert.ok(retryHint({...a,mode:"skip"},a,false,grade).includes(gradeAim(grade).next));
      assert.ok(session.currentPrompt("intro").includes(gradeCue(grade,"intro",lang)));
      prompts.add(a.prompt);
      checks.add(gradeAim(grade).checks.join());
      if(grade<=3)junior.add(follow);
    }
    assert.deepEqual([prompts.size,checks.size,junior.size],[6,6,3]);
  }
});
test("specific feedback, manual styles and fixed drills take precedence",()=>{
  const state=setup(vtc,"yue");
  for(const extra of [{styleChoice:"rigorous",style:"rigorous"},{short:{keys:["motive"]}}]){
    const original=createInterviewSession({...state,...extra}).currentPrompt("motive");
    for(const grade of students){
      const a=createInterviewSession({...state,...extra,grade}).entryFor("motive",false,answer);
      assert.equal(a.prompt,original);
      assert.equal(a.grade,undefined);
    }
  }
  for(const grade of students){
    const s=createInterviewSession({...state,grade});
    const a=s.entryFor("scenario",false,{mode:"type",typed:"我會先測試手機版，再比較完成率，但人手有限。"});
    assert.equal(a.followUp.probe,"tradeOff");
    assert.ok(reportHighlights([a],k=>k,grade).next.includes(a.followUp.answer.next));
    for(const follow of [{sourceKey:"intro",probe:"courseLink"},{probe:"exploreInterest"}])
      assert.equal(juniorFollow(grade,"zh-HK",follow),follow);
    const mic=s.entryFor("motive",false,{mode:"mic"});
    assert.match(reportHighlights([mic],k=>k,grade).next,/回聽/);
    assert.equal(mic.text,"");
  }
});
test("all active courses can generate graded motivation questions and example answers in all language modes",t=>{
  const rows=catalogueRows.filter(r=>!r.intake&&!r.archived);
  assert.ok(rows.length);
  for(const row of rows)for(const lang of languages){
    const state=setup(row,lang,lang==="en"||lang==="cmn"?0.99:0);
    const prompts=new Set();
    for(const grade of students){
      const s=createInterviewSession({...state,grade});
      const a=s.entryFor("motive",false,answer);
      state.answers.set("motive",a);
      for(const line of [a.prompt,a.example,a.improvement,s.currentPrompt("motive-follow")]){
        assert.ok(line?.trim()&&!/undefined|null|\[object Object\]/.test(line),row.code+" "+lang+" "+grade);
      }
      prompts.add(a.prompt);
      state.answers.clear();
    }
    assert.equal(prompts.size,6,row.code);
  }
  t.diagnostic(rows.length+" courses, "+rows.length*languages.length*students.length+" combinations");
});
