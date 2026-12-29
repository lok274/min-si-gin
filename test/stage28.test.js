import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows,interviewVariants} from "../src/course-library.js";
import {parseCatalogueQuery as parse,matchesQuery,groupQueryNote} from "../src/catalogue-search.js";
import {isUncertain,reportHighlights,retryHint} from "../src/report-feedback.js";
import {createInterviewSession} from "../src/interview-session.js";
import {autoInterviewer,starterTask} from "../src/interviewer-style.js";
import {typedFollowUp} from "../src/typed-follow-up.js";
import {drawPractice} from "../src/practice-plan.js";
import {beginRetry,endRetry} from "../src/retry-session.js";

const typed=text=>({mode:"type",key:"scenario",text});
const unsure="我未試過，唔知點做。";
function interview(code,lang) {
  const row=catalogueRows.find(r=>r.code===code);
  const course=row.index;
  const draw=drawPractice(interviewVariants(course,lang),{},lang,()=>0);
  const state={course,lang,draw,page:5,style:autoInterviewer(row).style,styleChoice:"auto",answers:new Map()};
  const session=createInterviewSession(state);
  function enter(key,text){
    const answer=session.entryFor(key,false,{mode:"type",typed:text});
    state.answers.set(key,answer);
    return answer;
  }
  return {session,state,enter};
}
test("separators do not change provider, variant, intake or member scope",()=>{
  for(const [query,count] of [["VTC-IT114105",2],["IT114105-K",1],["VTC：軟件工程",2],["VTC（軟件工程）",2],
    ["ＶＴＣ－ＩＴ－１１４１０５－Ｋ",1],["VTC 2027—28",112],["VTC 2026—27",0],["IVE-IT114105",2]]){
    const q=parse(query);
    const found=catalogueRows.filter(r=>matchesQuery(r,q));
    assert.equal(found.length,count,query);
    if(count===1) assert.equal(found[0].code,"IT114105K");
    if(query.startsWith("IVE"))assert.match(groupQueryNote(q),/未逐項分拆/);
  }
  assert.equal(parse("JS-2027").year,"");
});
test("uncertainty is a whole response, not an admission of inexperience or a hesitant proposal",()=>{
  for(const text of [unsure,"我沒有相關經驗，不知道怎麼做。","I haven't tried this before, so I don't know what to do.","I've never tried this. I'm not sure."]){
    assert.ok(isUncertain(typed(text)),text);
    assert.equal(typedFollowUp("experience",text,"zh-HK").probe,"firstTry");
  }
  for(const text of ["我未試過。","我未試過，但我會先問老師。","我唔知點答，但我會先測試手機版。",
    "我沒有經驗，但我會先問同學。","I don't know, but I'd check the form."])
    assert.ok(!isUncertain(typed(text)),text);
  assert.equal(typedFollowUp("scenario","我未試過，但我會先問老師。","zh-HK").probe,"testPlan");
  assert.ok(!isUncertain({...typed(unsure),mode:"mic"}));
});
test("all active courses have a starter task, and a beginner gets one question in the chosen language",()=>{
  const tasks=new Set();
  for(const r of catalogueRows.filter(r=>!r.archived&&!r.intake)){
    const task=starterTask(r);
    assert.ok(task?.every(Boolean),r.code);
    tasks.add(task[0]);
  }
  assert.equal(tasks.size,19);
  for(const [code,pattern] of [["IT114105",/報名系統|registration system/],["JS3648",/長者|older person/]]){
    for(const lang of ["yue","en","cmn","mixed"]){
      const {session,enter,state}=interview(code,lang);
      const main=enter("scenario",unsure);
      const follow=enter("scenario-follow","我會先問對方的需要。");
      assert.match(follow.prompt,pattern);
      assert.equal(follow.prompt.match(/[？?]/g)?.length,1);
      assert.doesNotMatch(follow.prompt,/你提到|You mentioned|異議|disagrees|邊界|edge case/);
      assert.match(follow.example,pattern);
      assert.equal(session.reportEntries(false).find(e=>e.key==="scenario-follow").prompt,follow.prompt);
      const report=reportHighlights([main,follow],k=>k);
      assert.equal(report.target,main);
      assert.match(report.next,/澄清.*步驟/);
      assert.ok(beginRetry(state,"scenario"));
      const retake=enter("scenario","我會先測試手機版，再比較完成率，但人手有限。");
      assert.equal(retake.followUp.probe,"tradeOff");
      const advanced=enter("scenario-follow","保留關鍵步驟。");
      assert.equal(advanced.prompt.match(/[？?]/g)?.length,1);
      assert.doesNotMatch(advanced.prompt,pattern);
      endRetry(state);
      assert.equal(state.answers.get("scenario"),main);
      assert.match(retryHint(main,retake,false),/已嘗試作答/);
    }
  }
});
test("a repeated detail is not recited again, and explicit references still have context",()=>{
  const {enter}=interview("IT114105","yue");
  const text="我負責測試手機版。";
  enter("scenario","我會先問老師。");
  assert.doesNotMatch(enter("scenario-follow","我會核對答案。").prompt,/報名系統/);
  assert.match(enter("experience",text).followUp.zh,/你提到/);
  assert.doesNotMatch(enter("scenario",text).followUp.zh,/你提到/);
  assert.match(enter("scenario","同上題一樣。").followUp.zh,/頭先提到/);
  assert.doesNotMatch(enter("scenario","我會先測試"+"手機版".repeat(35)).followUp.zh,/你提到/);
});
test("comparison copy distinguishes materials, speaking, changed conditions and incomplete attempts",()=>{
  const original=typed("先問清楚要求。");
  const mic={mode:"mic",key:original.key};
  assert.match(retryHint(mic,mic,false),/回聽兩段/);
  assert.doesNotMatch(retryHint(mic,mic,true),/兩段|分數/);
  assert.match(retryHint(original,typed(unsure),false),/澄清/);
  assert.match(retryHint(original,original,true),/新條件/);
  assert.match(retryHint(original,original,false),/文字相同/);
  assert.equal(retryHint(original,{...original,key:"intro"},false),"");
});
