import test from "node:test";
import assert from "node:assert/strict";
import {createInterviewSession} from "../src/interview-session.js";
import {baseTopic,dependentTurns,interviewTurns,isSecondProbe,turnLabel} from "../src/interview-turns.js";
import {beginRetry,endRetry} from "../src/retry-session.js";
import {prepareLesson,lessonUrl,readLesson,topics} from "../src/short-practice.js";
import {languages,standardQuestions,practiceQuestionLanguage} from "../src/practice-plan.js";
import {questionClarification} from "../src/interview-activities.js";
import {catalogueRows} from "../src/course-library.js";
import {answerClues} from "../src/answer-clues.js";
import {secondProbe} from "../src/second-probe.js";
import {reviewTopic,initialTopic,compareTopic,focusAdvice,focusLabel} from "../src/coach-feedback.js";
import {createCoachView,comparisonAdvice} from "../src/coach-view.js";
import {competencyResults} from "../src/competency-review.js";
import {studentGuideFor} from "../src/student-guide.js";
import {fromRef,questionRef,recordPractice,newProgress,validateProgress} from "../src/progress-data.js";

const course=catalogueRows.find(row=>row.code==="JS3648").index;
const main="我想學護理，因為我喜歡幫人。";
const personal="我負責用圖卡解釋活動步驟";
const outcome="後來有兩位長者能夠自己完成";
const story=`探訪長者時，${personal}，${outcome}。`;
const again="我會先問社工，核對哪一步需要協助。";
const team="我哋小組一齊完成活動。";
const typed=(text,key="experience-follow")=>({mode:"type",key,text,language:"zh-HK"});
const skipped={mode:"skip",text:""};
function exercise({topic="motive",lang="yue",chained=true,full=false}={}){
  const lesson=prepareLesson({course,topic,lang,round:0,set:"base-0",seconds:0});
  const s={...lesson,grade:6,chained,answers:new Map(),index:0};
  if(full)Object.assign(s,{short:null,styleChoice:"auto",groupTask:null});
  const q=createInterviewSession(s);
  function answer(value){
    const key=q.question();
    const response=typeof value==="string"?{mode:"type",typed:value,materialCitation:"none"}:value;
    const entry=q.entryFor(key,value===skipped,response);
    s.answers.set(key,entry);
    s.index++;
    return entry;
  }
  return {s,q,answer};
}

test("all 11 short topics keep the parent language, a single second probe, an example and three practice options",()=>{
  assert.equal(Object.keys(topics).length,11);
  for(const topic of Object.keys(topics))for(const lang of Object.keys(languages)){
    const {q,answer}=exercise({topic,lang});
    const language=practiceQuestionLanguage(lang,topic);
    assert.deepEqual(q.route(),[topic,topic+"-follow",topic+"-follow-follow"]);
    const entries=[];
    for(const text of [main,team,again]){
      const key=q.question();
      assert.equal(q.defaultResponse().mode,"type");
      assert.equal(q.freeQuestion(key),true);
      assert.equal(q.questionLanguage(key),language);
      assert.equal(baseTopic(key),topic);
      assert.ok(q.questionLabel(key)&&!q.questionLabel(key).includes("undefined"));
      const question=q.content(key);
      if(isSecondProbe(key)){
        assert.equal(q.cueFor(key),"");
        assert.ok(questionClarification(key,question,language));
        assert.equal(q.parentEntry(key),entries.at(-1));
        assert.equal(q.currentPrompt(key),language==="en"?question.en:question.zh);
      }
      const entry=answer(text);
      assert.ok(entry.prompt&&entry.example&&entry.next,key);
      entries.push(entry);
    }
    const review=reviewTopic(entries);
    assert.ok(entries.at(-1).second);
    assert.deepEqual(q.reportEntries(false),entries);
    assert.equal(new Set(review.options).size,3);
    assert.ok(review.options.includes(review.target));
    for(const id of review.options){
      assert.ok(focusLabel(id));
      assert.match(focusAdvice(id,language).frame,language==="en"?/___|Thank you/:/＿＿|謝謝|多謝/u);
    }
  }
});

test("additional turns are optional, depend on both answers and never follow a skipped turn",()=>{
  const replies=new Map();
  assert.deepEqual(interviewTurns(standardQuestions,replies,false),standardQuestions);
  assert.equal(interviewTurns(standardQuestions,replies,true).length,19);
  assert.deepEqual(dependentTurns("motive"),["motive-follow","motive-follow-follow"]);
  assert.deepEqual(dependentTurns("motive-follow"),["motive-follow-follow"]);
  assert.deepEqual(dependentTurns("motive-follow-follow"),[]);
  for(const key of ["motive","experience","scenario-follow","evidence-follow"])replies.set(key,skipped);
  const route=interviewTurns(standardQuestions,replies,true);
  assert.equal(route.length,14);
  assert.ok(!route.some(isSecondProbe));
  assert.ok(!route.includes("motive-follow")&&route.includes("experience-follow"));
  assert.equal(interviewTurns(standardQuestions,replies,false).length,14);
  const {answer,q}=exercise({topic:"evidence"});
  answer("我先看資料。");answer(skipped);
  assert.equal(q.route().length,2);
  assert.deepEqual(q.reportEntries(false).map(e=>e.mode),["type","skip"]);
  assert.equal(exercise({chained:false}).q.route().length,2);
});

test("the S6 walkthrough locates the new setting and practice sentences match the spoken language",()=>{
  assert.equal(studentGuideFor("practice",6).steps.at(-1)[2],"[data-chain]");
  assert.equal(studentGuideFor("practice",5).steps.at(-1)[2],"[data-launch]");
  assert.match(studentGuideFor("catalogue",6).steps[1][2],/data-library/);
  assert.match(focusAdvice("course","zh-HK").frame,/呢次經歷/u);
  assert.match(focusAdvice("course","cmn-Hant").frame,/這次經歷/u);
  assert.match(focusAdvice("course","en").frame,/That experience/u);
});

test("full mixed-language interview counts each of 19 turns exactly once and only explicit self-checks count",()=>{
  const {q,answer}=exercise({full:true,lang:"mixed"});
  const entries=q.route().map(key=>answer(key.endsWith("-follow")?again:story));
  assert.equal(entries.length,19);
  assert.deepEqual(entries.filter(e=>isSecondProbe(e.key)).map(e=>e.language),["zh-HK","zh-HK","en","en"]);
  const summary=competencyResults(entries);
  assert.deepEqual(summary.flatMap(r=>r.questions.map(e=>e.key)).sort(),q.route().sort());
  assert.ok(!summary.some(r=>r.status==="已展示"));
  const key="scenario-follow-follow";
  const rated=competencyResults(entries,new Map([[key,[true,true]]]));
  assert.equal(rated.filter(r=>r.status==="已展示").length,1);
  assert.equal(rated.find(r=>r.status==="已展示").title,"解難能力");
  assert.equal(turnLabel(key),"再追問");
});

test("the second probe uses the latest reply, avoids repeating the first and handles uncertainty",()=>{
  const probe=(text,earlier,topic="experience",lang="zh-HK")=>secondProbe(topic,
    {followUp:{probe:earlier},text:main},typed(text,topic+"-follow"),lang);
  assert.equal(probe(team).second,"role");
  assert.equal(probe(team,"teamRole").second,"teammate");
  assert.equal(probe(story).quote,outcome);
  assert.equal(probe(story).second,"verify");
  assert.equal(probe(story,"verifyResult").second,"alternative");
  assert.equal(probe("我沒有做過。").second,"first");
  assert.equal(probe("我會先核對出席表。","firstTry").second,"first");
  assert.equal(probe("我只是旁觀，看到大家一起安排。").second,"observe");
  assert.equal(probe("我唔知").second,"support");
  assert.equal(probe("I'm not sure.",null,"evidence","en").second,"support");
  assert.equal(probe("時間有限，先處理安全問題。",null,"scenario").second,"priority");
  assert.equal(probe("我會先核對原始紀錄。",null,"evidence").second,"fair");
  assert.equal(probe("我同意你的建議。",null,"collaboration").second,"consensus");
  assert.equal(probe("我想學習溝通技巧。",null,"motive").second,"study");
  assert.match(probe(team,null,"experience","cmn-Hant").zh,/你的組員/u);
  assert.match(probe("We designed this together.",null,"experience","en").en,/teammate/u);
  for(const text of ["我負責 <b>文字</b>","我負責聯絡 example@example.com","我負責致電 12345678","我負責"+"記錄".repeat(100)]){
    assert.equal(probe(text).quote,"");
  }
});

test("personal action, plans, observation, a group's role and denials stay distinct",()=>{
  for(const t of ["我會負責整理記錄","我沒有負責","我希望有機會設計教材","如果有人邀請，我負責安排活動","我只係睇住同學設計海報",
    "我哋負責安排活動。","I didn't design it.","We designed a map.","I would be responsible for the test."]){
    assert.equal(answerClues(typed(t)).action,undefined,t);
  }
  assert.equal(answerClues(typed(story)).action,personal);
  assert.equal(answerClues(typed(story)).outcome,outcome);
  assert.equal(answerClues(typed("我負責整理數據。下次我會負責收集資料。")).action,"我負責整理數據");
  assert.equal(answerClues(typed("我未試過帶隊，但我負責整理問卷。")).action,"我負責整理問卷");
  assert.equal(answerClues(typed("我希望完成率由五成升到八成。")).outcome,undefined);
  assert.equal(answerClues(typed("最後我會安排一次活動。")).outcome,undefined);
  assert.equal(answerClues(typed("I checked the notes. I would visit again.")).action,"I checked the notes");
  assert.equal(answerClues({...typed("資料 A","evidence"),citedMaterial:{id:"A"}}).detail,undefined);
  assert.equal(answerClues({...typed("資料 A 顯示 12 人","evidence"),citedMaterial:{id:"A",detail:"12 人"}}).detail,"資料 A 顯示 12 人");
});

test("coaching follows the selected focus and keeps every excerpt tied to the right turn",()=>{
  const {answer}=exercise();
  const entries=[main,story,again].map(answer);
  const view=reviewTopic(entries);
  assert.equal(view.move,true);
  assert.equal(view.target,"action");
  assert.deepEqual(view.highlight,{id:"action",quote:personal,key:"motive-follow",language:"zh-HK"});
  assert.equal(reviewTopic(entries,"course").highlight.key,"motive");
  assert.equal(reviewTopic(entries,"outcome").highlight.quote,outcome);
  assert.equal(initialTopic([{...skipped,key:"experience"},...entries],entries[0]),"motive");
  const alternative=reviewTopic([typed("我未試過。","experience"),typed("如果有機會，我會先請教老師。")]);
  assert.deepEqual(alternative.options,["try","reason","learning"]);
  assert.match(focusAdvice("try","zh-HK").guide,/不用編造/u);
  assert.equal(reviewTopic([typed("我只是旁觀。","motive")]).options[0],"observe");
  assert.equal(reviewTopic([typed("我唔知","motive")]).highlight,undefined);
  assert.equal(reviewTopic([{key:"motive",...skipped}]).tried,false);
  assert.equal(reviewTopic([typed("未想到例子","motive")]).highlight,undefined);
});

test("the first S6 probe and feedback both distinguish a plan, an interest and an observation",()=>{
  for(const [text,probe,option] of [
    ["我會負責整理問卷。","testPlan","try"],
    ["我想設計遊戲。","testPlan","try"],
    ["我喜歡幫助別人。","shortExperience","example"],
    ["我好鍾意設計海報。","shortExperience","example"],
    ["我見過護士點樣教人。","observation","observe"],
    ["I have seen a nurse help a patient.","observation","observe"],
    ["I would talk to my classmates first.","verifyPlan","try"]
  ]){
    const {answer,q}=exercise({topic:"experience",lang:/^[a-z]/i.test(text)?"en":"yue"});
    const first=answer(text);
    assert.equal(first.followUp.probe,probe,text);
    assert.equal(answerClues(first).action,undefined,text);
    assert.ok(reviewTopic([first]).options.includes(option),text);
    assert.doesNotMatch(q.currentPrompt(q.question()),/當時點知道|How did you tell/u);
  }
  const both=exercise({topic:"experience"}).answer("我喜歡幫助別人。我負責整理問卷。");
  assert.equal(answerClues(both).action,"我負責整理問卷");
  assert.equal(both.followUp.probe,"assessAction");
});

test("retry starts from a clean chain, derives different probes, and restores the original replies exactly",()=>{
  const {s,q,answer}=exercise();
  const first=[main,story,again].map(answer);
  const before=s.answers;
  assert.ok(beginRetry(s,"motive-follow-follow"));
  assert.equal(s.answers.size,0);
  assert.equal(q.route().length,3);
  assert.equal(q.currentPrompt("motive"),first[0].prompt);
  const retry=[story,team,personal].map(answer);
  assert.equal(retry[2].second,"role");
  assert.ok(!retry[2].prompt.includes(outcome));
  const comparison=endRetry(s);
  assert.equal(s.answers,before);
  assert.deepEqual(comparison.entries,retry);
  assert.deepEqual(q.reportEntries(false),first);
  const change=compareTopic(first,comparison,"action");
  assert.match(change.message,/第一次在追問.+今次在主答/u);
  assert.equal(change.highlight.quote,personal);
  assert.ok(beginRetry(s,"motive"));
  answer("另一個嘗試");
  assert.equal(endRetry(s,false),undefined);
  assert.equal(s.answers,before);
  assert.deepEqual(q.reportEntries(false),first);
  assert.ok(beginRetry(s,"motive"));
  answer(skipped);
  assert.equal(q.route().length,1);
  assert.equal(endRetry(s),undefined);
  const ordinary=exercise({chained:false});
  [main,story].map(ordinary.answer);
  assert.ok(beginRetry(ordinary.s,"motive"));
  assert.deepEqual(ordinary.q.route(),["motive"]);
});

test("full retries can change the scenario without confusing it with the original",()=>{
  const {q,s,answer}=exercise({full:true});
  const before=q.route().map(()=>answer(again));
  const first=before.filter(e=>baseTopic(e.key)==="scenario");
  assert.ok(beginRetry(s,"scenario",true,undefined,()=>0));
  assert.equal(q.route().length,3);
  assert.ok(s.answers.has("intro")&&!s.answers.has("scenario-follow-follow"));
  q.route().forEach(()=>answer("時間有限，我會先核對。"));
  const retry=endRetry(s);
  assert.ok(retry.changed);
  assert.notEqual(retry.entries[0].rawPrompt,first[0].rawPrompt);
  assert.match(compareTopic(first,retry,"reason").message,/情境已改變/u);
  assert.deepEqual(q.reportEntries(false),before);
});

test("recordings and selections have no inferred words or scores and the second probe never quotes audio",()=>{
  const {answer,q}=exercise();
  const recording={mode:"mic",clip:new Blob(["sample"]),voice:{duration:12}};
  const first=answer(recording);
  assert.equal(q.defaultResponse().mode,"mic");
  const reply=answer(recording);
  const details=q.content(q.question());
  assert.equal(details.personalized,false);
  assert.equal(details.quote,"");
  assert.equal(q.defaultResponse().mode,"mic");
  const entries=[first,reply,answer(recording)];
  assert.ok(entries.every(e=>!e.text));
  const view=reviewTopic(entries);
  assert.equal(view.highlight,undefined);
  assert.equal(view.clips.length,3);
  assert.match(view.prompt,/回聽/u);
  assert.deepEqual(answerClues({mode:"choice",text:story}),{});
  assert.deepEqual(answerClues({mode:"mic",text:story}),{});
  assert.ok(!secondProbe("motive",first,{...reply,text:story},"zh-HK").quote);
  const result=compareTopic(entries,{entries:[typed(personal,"motive")],topic:"motive"},"action");
  assert.equal(result.highlight,undefined);
  assert.match(result.message,/自行回聽/u);
});

test("comparison stays with the chosen goal even if other words changed",()=>{
  const first=[typed(personal,"experience")];
  const compare=entries=>compareTopic(first,{topic:"experience",entries},"action");
  assert.match(compare(first).message,/相同/u);
  const changed=compare([typed("我負責整理問卷。","experience")]);
  assert.equal(changed.previous.quote,personal);
  assert.equal(changed.highlight.quote,"我負責整理問卷");
  const omitted=compare([typed(outcome,"experience")]);
  assert.equal(omitted.previous.quote,personal);
  assert.equal(omitted.highlight,undefined);
  assert.doesNotMatch(omitted.message,/做得更好|退步|進步|更高分/u);
  const next=compareTopic([typed("聽完分享。","experience")],{entries:first,topic:"experience"},"action");
  assert.equal(next.highlight.quote,personal);
  assert.match(next.message,/線索/u);
});

test("the recording card offers local playback tips only when voice measurements are available",()=>{
  const view=createCoachView(()=> "個人經歷",()=>"<audio></audio>");
  const e={key:"experience",mode:"mic",language:"zh-HK",prompt:"測試",example:"示例",clip:new Blob(["sample"])};
  const html=()=>view.render([e],e,true);
  assert.doesNotMatch(html(),/錄音提示|開口前等候|較長停頓/u);
  e.voice={status:"short",durationMs:850,wave:[0,.2,.1]};
  assert.match(html(),/錄音提示.+/u);
  assert.doesNotMatch(html(),/開口前等候|較長停頓/u);
  e.voice={status:"measured",durationMs:10200,waitMs:2000,pauses:1,wave:[0,.2,.1]};
  assert.match(html(),/約 2.0 秒/u);
  assert.match(html(),/較長停頓/u);
  assert.match(html(),/背景聲會影響/u);
});

test("answer text is escaped in the review and comparison, including fallback excerpts",()=>{
  const {q,answer}=exercise();
  const payload='<img src="x" onerror="alert(1)">';
  const entries=[payload,"我負責"+payload,again].map(answer);
  const coach=createCoachView(q.questionLabel,()=>{throw Error("unexpected audio")});
  const html=coach.render(entries,entries[0],true);
  assert.doesNotMatch(html,/<img|onclick=|你已做到/u);
  assert.match(html,/&lt;img/u);
  assert.match(html,/重看本題對答/u);
  assert.match(html,/參考答法 · 報讀動機</u);
  const result=comparisonAdvice(entries,{topic:"motive",goal:"action",entries:[typed("我設計"+payload,"motive")]});
  assert.match(result,/&lt;img/u);
  assert.doesNotMatch(result,/<img/u);
});

test("local practice references preserve chained mode and bounded counts, public classroom links retain their format",()=>{
  for(const full of [false,true])for(const chained of [true,false]){
    const {q,s,answer}=exercise({chained,full});
    const entries=q.route().map(()=>answer(story));
    const progress=newProgress();
    const item=recordPractice(progress,s,entries,[1,0,2,0],undefined,-1,"2026-12-30");
    assert.equal(item.total,full?(chained?19:15):(chained?3:2));
    assert.equal(Boolean(fromRef(item.ref).lesson.chained),chained);
    progress.stars.push(questionRef(s,full?"intro":"motive"));
    assert.deepEqual(validateProgress(progress),progress);
    assert.ok(!JSON.stringify(progress).includes(personal));
    if(!full){
      const url=new URL(lessonUrl(s,"https://example.invalid/?grade=6#secret"));
      assert.ok(!/chain|grade|secret/u.test(url.href));
      assert.ok(!readLesson(url.searchParams).chained);
    }
    item.count=1;
    for(const bad of [item.total+1,1,2.5,21]){
      item.total=bad;
      assert.throws(()=>validateProgress(progress));
    }
    assert.throws(()=>fromRef(item.ref+"-chain-chain"));
  }
});
