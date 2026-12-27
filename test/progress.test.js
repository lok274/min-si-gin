import test from "node:test";
import assert from "node:assert/strict";
import {newProgress,validateProgress,progressSummary,trends,questionRef,fromRef,recordPractice,
  upcomingTasks,maxPractice,maxStars,progressReport} from "../src/progress-data.js";
import {topics,prepareLesson} from "../src/short-practice.js";
import {interviewVariants,catalogueRows} from "../src/course-library.js";
import {createInterviewSession} from "../src/interview-session.js";
import {careerLesson} from "../src/career-directory.js";
import {identity} from "../src/plan-records.js";

const drill=()=>prepareLesson({course:0,topic:"intro",set:"base-0",seconds:60,round:1,lang:"en"});
const answers=[{key:"intro",mode:"mic",clip:{marker:"SECRET"},text:"PRIVATE"},{key:"intro-follow",mode:"skip",prompt:"NOTE"}];
const ratings=[0,2,1,0];
const save=(p,item=null)=>recordPractice(p,drill(),answers,ratings,item,-1,"2026-12-31");

test("progress retains no raw answers, notes, prompts or recordings, including in summaries and outputs",()=>{
  const p=newProgress();
  const saved=save(p);
  assert.deepEqual([saved.short,saved.count,saved.total,saved.day],[true,1,2,"2026-12-31"]);
  p.stars=[saved.ref];
  p.date="2027-01-01";p.target=identity(catalogueRows[0]);p.days=["2026-12-30"];p.checked=[1,3];
  const clean=validateProgress(JSON.parse(JSON.stringify(p)));
  assert.deepEqual(clean,p);
  clean.history[0].ratings[2]=0;
  assert.equal(p.history[0].ratings[2],1);
  assert.doesNotMatch(JSON.stringify(p)+progressReport(drill(),answers,p),/SECRET|PRIVATE|NOTE/);
  assert.doesNotMatch(progressSummary(p),/2026|2027|JS3648|SECRET|PRIVATE|NOTE/);
  assert.match(progressSummary(p),/完成 2 \/ 6/);
  assert.equal(recordPractice(p,drill(),answers.map(e=>({...e,mode:"skip"})),ratings),null);
  assert.equal(p.history.length,1);
});

test("one attempt updates in place and only recent explicit self reviews influence the trend",()=>{
  const p=newProgress();
  const first=save(p);save(p,first);
  assert.equal(p.history.length,1);
  save(p).ratings=[0,1,2,0];
  save(p).ratings=[0,0,0,0];
  const scores=trends(p.history);
  assert.equal(scores[0].label,"未自評");
  assert.equal(scores[1].movement,"今次想再練");
  assert.equal(scores[2].movement,"由想加強到已做到");
  for(let i=0;i<maxPractice;i++)save(p);
  assert.equal(validateProgress(p).history.length,maxPractice);
  assert.ok(!p.history.includes(first));
});

test("countdown uses the supplied local day, crosses leap days and year boundaries, and stops after interview",()=>{
  assert.deepEqual(upcomingTasks("2027-01-01","2026-12-30").map(d=>d.left),[2,1,0]);
  assert.equal(upcomingTasks("2028-03-01","2028-02-28")[1].day,"2028-02-29");
  assert.equal(upcomingTasks("2028-02-29","2028-02-29").length,1);
  assert.equal(upcomingTasks("2027-02-29","2027-02-28").length,0);
  assert.equal(upcomingTasks("2027-06-30","2027-07-01").length,0);
  const week=upcomingTasks("2027-06-30","2027-02-01");
  assert.equal(new Set(week.map(d=>d.topic)).size,7);
  assert.ok(week.every(d=>Object.hasOwn(topics,d.topic)));
});

test("imports reject stale lessons, duplicate or oversized stars, extra fields, impossible dates and invalid self reviews",()=>{
  const p=newProgress();
  const entry=save(p);
  for(const patch of [
    {stars:[entry.ref+"x"]},{stars:[entry.ref.replace("v1.","v2.")]},{stars:[entry.ref,entry.ref]},
    {stars:[entry.ref.replace("timed","standard")]},{stars:[entry.ref.replace("main","solo")]},
    {stars:[entry.ref.replace("timed","constructor")]},{stars:Array(maxStars+1).fill(entry.ref)},
    {history:[{...entry,extra:"PRIVATE"}]},{history:[{...entry,ratings:[0,3,1,2]}]},
    {history:[{...entry,total:15}]},{history:[{...entry,count:0}]},{history:[{...entry,count:3}]},
    {history:Array(maxPractice+1).fill(entry)},{date:"2026-02-29"},{checked:[0,6]},
    {target:"<b>fake</b>"},{days:["2026-12-31"],date:"2026-12-29"},{answers:{}}
  ])assert.throws(()=>validateProgress({...p,...patch}));
});

test("catalogued exercise IDs recover all 11 opening prompts for mixed languages, styles, timings and sets",()=>{
  for(const lang of ["en","cmn","mixed","yue"])for(const style of ["friendly","timed","challenge"]){
    for(const variant of interviewVariants(0,lang,2)){
      const state={course:0,round:2,style,lang,answers:new Map(),draw:Object.fromEntries(Object.keys(topics).map(k=>[k,variant]))};
      const interview=createInterviewSession(state);
      for(const key in topics){
        const {lesson}=fromRef(questionRef(state,key));
        assert.equal(lesson.short.prompt,interview.currentPrompt(key));
        assert.equal(lesson.timeLimit,style==="timed"?45:0);
      }
    }
  }
  const task=prepareLesson({course:0,topic:"collaboration",set:"base-0",seconds:0,round:0,lang:"yue"});
  const copy=fromRef(questionRef(task,task.short.topic)).lesson;
  assert.equal(copy.short.prompt,task.short.prompt);
  assert.deepEqual(copy.groupTask,task.groupTask);
  assert.equal(questionRef(task,"intro"),null);
  assert.equal(questionRef(task,"collaboration-follow"),null);
});

test("career replay uses the original catalogue position, with no job title supplied by an import",()=>{
  const task=careerLesson(0,1,"cmn");
  const ref=questionRef(task,"motive",1);
  assert.equal(questionRef(task,"motive"),null);
  const {lesson,position}=fromRef(ref);
  assert.equal(careerLesson(lesson.course,position,lesson.lang).short.prompt,task.short.prompt);
  assert.ok(!ref.includes(task.short.career.title));
  assert.throws(()=>fromRef(ref.replace("job1","job3")));
});
