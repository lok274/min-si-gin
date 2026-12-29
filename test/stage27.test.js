import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows as rows,interviewVariants} from "../src/course-library.js";
import {parseCatalogueQuery as parse,matchesQuery,exactFirst,groupQueryNote} from "../src/catalogue-search.js";
import {inYear} from "../src/programmes.js";
import {autoInterviewer,interviewCue,styleCue} from "../src/interviewer-style.js";
import {createInterviewSession} from "../src/interview-session.js";
import {drawPractice} from "../src/practice-plan.js";
import {readGrades,evaluateDse} from "../src/dse.js";
import {estimateCost} from "../src/education-path.js";
import {createMicrophone} from "../src/microphone.js";

const row=code=>rows.find(r=>r.code===code);
function search(text){
  const q=parse(text);
  const list=rows.filter(r=>inYear(r,q.year)&&matchesQuery(r,q));
  const rank=exactFirst(q);
  return (rank?list.sort(rank):list).map(r=>r.code);
}
test("provider/subject order, suffix, year and full-width aliases preserve filters",()=>{
  for(const [query,original,count] of [
    ["軟件工程VTC","VTC 軟件工程",2],["ＶＴＣ　軟件工程課程","VTC 軟件工程",2],
    ["VTC2027/28","VTC",112],["VTC資訊科技課程","VTC 資訊科技",11],
    ["HKDI設計課程","HKDI 設計",26],["護理理大","理大 護理",2],
    ["軟件工程職訓局","VTC 軟件工程",2],["VTC2026/27","VTC 2026/27",0]
  ]){
    assert.equal(search(query).length,count,query);
    assert.deepEqual(search(query),search(original),query);
  }
  assert.match(groupQueryNote(parse("設計課程HKDI")),/未逐項分拆/);
  assert.deepEqual(search("VTC2027/28 2026/27"),[]);
  assert.equal(parse("JS2027").year,"");
});
test("full identifiers win even if a language variant sorts earlier",()=>{
  for(const text of ["IT-114105","IT 114105","VTC IT‑114105","ＩＴ－１１４１０５"])
    assert.deepEqual(search(text),["IT114105","IT114105K"],text);
  assert.deepEqual(search("IT 114105K"),["IT114105K"]);
  assert.deepEqual(search("8C110CLL"),search("8C110-CLL"));
  const q=parse("VTC IT-114105");
  assert.ok(exactFirst(q)(row("IT114105K"),row("IT114105"))>0);
});
test("auto follow-ups vary within IT while manual, teacher and fixed styles retain their cues",()=>{
  const state={style:"rigorous",styleChoice:"auto"};
  for(const lang of ["en","zh-HK"]){
    const cues=["IT114105","IT114122","IT114118","EG114401"].map(code=>interviewCue(state,row(code),"scenario-follow",lang));
    assert.equal(new Set(cues).size,4);
    for(const r of rows){
      const style=autoInterviewer(r).style;
      const standard=styleCue(style,"scenario-follow",lang);
      assert.equal(interviewCue({style},r,"scenario-follow",lang),standard);
      assert.equal(interviewCue({...state,style,short:{}},r,"scenario-follow",lang),standard);
    }
  }
  assert.match(interviewCue({...state,style:"challenge"},row("JS3648"),"scenario-follow","zh-HK"),/異議.*願意/);
  assert.match(interviewCue({...state,style:"probing"},row("JS3569"),"scenario-follow","en"),/draft/);
});
test("automatic bilingual cues stay with the question and report, without modifying source prompts",()=>{
  const course=row("IT114105").index;
  for(const lang of ["yue","en","mixed","cmn"]){
    const draw=drawPractice(interviewVariants(course,lang),{},lang,()=>0);
    const state={course,lang,draw,page:5,style:"rigorous",styleChoice:"auto",answers:new Map()};
    const s=createInterviewSession(state);
    for(const key of ["scenario","scenario-follow","evidence","evidence-follow"]){
      const answer=s.entryFor(key,false,{mode:"type",typed:"我會進行一次測試。",materialCitation:"A"});
      state.answers.set(key,answer);
      if(!key.endsWith("-follow"))continue;
      assert.equal(answer.prompt,s.currentPrompt(key));
      if (key==="evidence-follow") {
        assert.equal(answer.prompt,answer.rawPrompt);
        assert.match(answer.prompt,/資料 A|record A/);
        assert.equal(s.cueFor(key),"");
        continue;
      }
      assert.equal(answer.prompt,answer.rawPrompt+" "+s.cueFor(key));
      assert.match(s.cueFor(key,"zh-HK"),/測試|重現/);
      assert.match(s.cueFor(key,"en"),/test|reproduce/);
    }
  }
});
const result=(code,changes)=>evaluateDse(row(code),readGrades({zh:"4",en:"3",math:"4",csd:"pass",electives:[["bio","5"],["chem","4"]],complete:true,...changes}));
test("U is a known low result but not a numeric subject for historical comparisons",()=>{
  for(const code of ["JS3648","8C108-BM"]){
    assert.equal(result(code,{zh:"U"}).status,"fail");
    assert.equal(result(code,{zh:"U"}).score.total,null);
    assert.equal(result(code,{electives:[["bio","U"],["chem","4"]]}).score.total,null);
    assert.equal(result(code,{electives:[["bio","U"],["chem","4"],["phy","3"]]}).score.items.length,5);
    assert.equal(result(code,{electives:[["bio","5"],["bio","5"]]}).score,null);
  }
});
test("missing grades and unverified programme conditions remain distinguishable",()=>{
  assert.ok(result("JS3648",{math:""}).missing.includes("未填數學必修"));
  assert.equal(result("JS4824",{}).missing.length,0);
  assert.equal(result("JS4824",{}).status,"review");
  for(const ext of ["M1","M2"]){
    assert.equal(result("EG114401",{ext,extGrade:"2",math:"1"}).status,"pass");
    assert.equal(result("EG114401",{ext,extGrade:"1",math:"1",complete:false}).status,"fail");
    assert.equal(result("EG114401",{ext,extGrade:"1",math:""}).status,"review");
  }
});
test("years use half steps including a typed decimal zero, never exponent notation",()=>{
  assert.equal(estimateCost("2.0","40000"),80000);
  assert.equal(estimateCost("0.5","9999999"),4999999.5);
  assert.equal(estimateCost("2.1","40000"),null);
  assert.equal(estimateCost("2","1e4"),null);
});
test("expired microphone requests release a late stream without opening it or replacing a recording",async()=>{
  const wait=Promise.withResolvers();
  let expire,stops=0,starts=0;
  const clock={setTimeout(fn,ms){assert.equal(ms,30000);expire=fn;return 1;},clearTimeout(){}};
  const device={navigator:{mediaDevices:{getUserMedia:()=>wait.promise}},MediaRecorder:class{constructor(){starts++;}}};
  const mic=createMicrophone({device,clock,halt(){},running:()=>true,refresh(){},resume(){assert.fail();}});
  const clip=new Blob(["old"]),draft={typed:"test",clip};
  const pending=mic.start(draft);
  expire();
  assert.equal(mic.busy,false);
  assert.match(draft.micError,/授權逾時/);
  wait.resolve({getTracks:()=>[{stop(){stops++;}}]});
  await pending;
  assert.equal(stops,1);
  assert.equal(starts,0);
  assert.equal(draft.clip,clip);
  assert.equal(draft.typed,"test");
});
test("every current subject has a bilingual focus, without inheriting unrelated area prompts",()=>{
  const current=rows.filter(r=>!r.archived&&!r.intake);
  const cues=new Set();
  for(const r of current){
    const state={styleChoice:"auto",style:autoInterviewer(r).style};
    for(const key of ["scenario-follow","evidence-follow"]){
      for(const lang of ["zh-HK","en"]){
        const cue=interviewCue(state,r,key,lang);
        assert.notEqual(cue,styleCue(state.style,key,lang),r.subject);
        assert.equal(/\p{Script=Han}/u.test(cue),lang==="zh-HK",r.code);
        if(key==="scenario-follow"&&lang==="en")cues.add(cue.replace("A teammate disagrees. ",""));
        if(r.subject==="物流及供應鏈")assert.doesNotMatch(cue,/客人|guest/i);
        if(r.subject==="音樂、戲劇及表演")assert.doesNotMatch(cue,/初稿|draft/i);
      }
    }
  }
  assert.equal(cues.size,19);
});
test("every active code ranks first even with an extra separator before its number",()=>{
  const active=rows.filter(r=>inYear(r,"")&&r.code);
  assert.ok(active.length>0);
  for(const {code} of active){
    const split=code.replace(/^([a-z]+)(?=\d)/i,"$1-");
    assert.equal(search(split)[0],code,split);
  }
});
