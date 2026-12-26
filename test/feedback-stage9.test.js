import test from "node:test";
import assert from "node:assert/strict";
import { typedFollowUp } from "../src/typed-follow-up.js";
import { isUncertain, motivationSummary, reportHighlights } from "../src/report-feedback.js";
import { competencyReview } from "../src/competency-review.js";
import { materialQuestions, citeMaterial, resolveMaterialCitation } from "../src/interview-materials.js";
import { catalogueRows, interviewVariants } from "../src/course-library.js";
import { createInterviewSession } from "../src/interview-session.js";
import { practiceLanguage, practiceSlots } from "../src/practice-plan.js";

const courses=catalogueRows.filter(row=>!row.archived);
const languages=["zh-HK","zh-HK","cmn-Hant","en"];
const label=key=>key;
const question=(key,inputs,expected)=>inputs.forEach((input,i)=>{
  const follow=typedFollowUp(key,input,languages[i]);
  assert.equal(follow.probe,expected,input);
});
const materials=new Map();
for(const row of courses) for(const round of [0,1,2]) {
  const m=materialQuestions(row,0,round).evidence.material;
  materials.set(m.title[0],m);
}

function sessionFor(row,lang=practiceLanguage(row),set=0) {
  const state={page:5,course:row.index,lang,round:0,index:0,style:"standard",answers:new Map()};
  const variants=interviewVariants(row.index,lang);
  const select=variant=>{ state.draw=Object.fromEntries(practiceSlots.map(key=>[key,variant])); };
  select(variants[set]);
  const session=createInterviewSession(state);
  function answer(key,typed,materialCitation) {
    const entry=session.entryFor(key,false,{mode:"type",typed,materialCitation});
    state.answers.set(key,entry);
    return entry;
  }
  return {session,state,answer,variants,select};
}

test("a denied role, a double negative and a separate positive action have different meanings",()=>{
  const examples=["我唔係冇經驗，我負責過兩次義賣。","我並非沒有經驗，我負責過兩次義賣。",
    "我不是没有经验，我负责过两次义卖。","It's not true that I have no experience. I organised two charity sales."];
  question("experience",examples,"assessAction");
  const follow=typedFollowUp("experience",examples[0],"zh-HK");
  assert.match(follow.zh,/兩次義賣/);
  assert.doesNotMatch(follow.zh,/未試過都可以/);
  question("experience",["我唔係負責設計海報，淨係企喺側邊睇。","我只看到學長幫忙。","我不负责设计海报，只在旁边看。","I wasn't responsible for the survey. I only listened."],"observation");
  question("experience",["我未試過自己帶隊，但我負責整理問卷，錯漏少咗20%。","我未曾帶領團隊，但我負責整理問卷，錯漏減少20%。",
    "我没有负责带队，但我负责整理问卷，错误减少了20%。","I have never led a team, but I checked the forms and errors fell by 20%."],"verifyResult");
  question("scenario",["我未試過，但我會先測試手機版，比較完成率。","我沒有經驗，但我會先測試手機版，比較完成率。",
    "我没有经验，但我会先测试手机版，比较完成率。","I have no experience but I would test the mobile form and compare completion rates."],"planLimit");
});

test("cross-answer quotes require a positive reference and do not override a new example",()=>{
  const previousAnswers=new Map([["motive-follow",{mode:"type",text:"我負責設計班會海報。"}]]);
  const ask=text=>typedFollowUp("experience",text,"zh-HK",{previousAnswers});
  for(const text of ["同上一題冇關。","這與上題無關。","這跟上一題沒有關係。","This is unrelated to my previous answer.","Unlike my previous answer.","唔好用上一題。"]) {
    const f=ask(text);
    assert.equal(f.sourceKey,undefined,text);
    assert.equal(f.probe,"shortExperience",text);
    assert.doesNotMatch(f.zh,/海報/);
  }
  assert.match(ask("同上題一樣。").zh,/班會海報/);
  assert.match(ask("同上一題冇關，我負責核對出席表。").zh,/出席表/);
});

test("a whole-answer expression of uncertainty does not generate an invented action or achievement",()=>{
  for (const text of ["我真係唔識答呢條問題。","我真的不知道如何回答。","我真的不知道该怎么回答。","I really don't know how to answer this question."]) {
    const followUp=typedFollowUp("experience",text,"zh-HK");
    const e={key:"experience",mode:"type",text,followUp};
    assert.equal(followUp.probe,"shortExperience");
    assert.equal(followUp.personalized,false);
    assert.ok(isUncertain(e));
    assert.match(reportHighlights([e],label).next,/澄清/);
    assert.doesNotMatch(competencyReview([e],label,new Map(),()=>""),/data-competency-check/);
  }
  assert.equal(isUncertain({key:"scenario",mode:"type",text:"我唔知，但我會先問同學。"}),false);
});

test("first attempts and exploration receive relevant examples, criteria and self-review",()=>{
  const {answer}=sessionFor(courses.find(row=>row.code==="JS3648"));
  const first=answer("experience","我未試過。");
  const follow=answer("experience-follow","我會先請同學示範，因為咁樣可以睇清楚步驟。");
  const html=competencyReview([first,follow],label,new Map(),()=>"");
  assert.equal(first.followUp.probe,"firstTry");
  assert.match(first.example,/我會|如果有機會/);
  assert.match(follow.example,/如果有機會/);
  assert.notEqual(follow.example,first.example);
  assert.match(html,/可行嘅第一步/);
  assert.match(html,/點解會/);
  assert.doesNotMatch(html,/用原本嘅經歷|自己做過嘅一步同結果/);
  const motive=answer("motive","我沒有工作經驗。");
  assert.match(motivationSummary([true,true],motive),/探索方法/);
  assert.doesNotMatch(motivationSummary([true,true],motive),/親身例子/);
  const observed=answer("experience","我只係見到兩個同學停低。");
  assert.match(competencyReview([observed],label,new Map(),()=>""),/實際觀察/);
});

test("all handout ratios support equivalent Chinese, English and numeric readings",()=>{
  let ratios=0;
  for(const m of materials.values()) for(const r of m.records) {
    const fraction=r.aliases.find(alias=>/^\d+\/\d+$/u.test(alias));
    if(!fraction)continue;
    ratios++;
    const [n,d]=fraction.split("/");
    const unit=r.zh.match(/\d+\/\d+\s*(個重點|個座位|人|次|位|張|件|塊|份)/u)?.[1]??"次";
    for(const text of [fraction,n+" out of "+d,d+unit+"中有"+n+unit,d+" "+unit+"中有 "+n+" "+unit,d+"分之"+n]) {
      const citation=citeMaterial(m,text);
      assert.equal(citation?.id,r.id,m.title[0]+" "+text);
      assert.ok(r.aliases.includes(citation.detail));
    }
  }
  assert.ok(ratios>=47);
  const {answer}=sessionFor(courses.find(row=>row.code==="IT114105"));
  const e=answer("evidence","20 人中有 9 人成功提交");
  assert.deepEqual(e.citedMaterial,{id:"B",detail:"9/20"});
  assert.match(e.followUp.zh,/資料 B.*手機組/);
});

test("a different unit or a proposed sample does not become evidence in the report",()=>{
  for(const [title,bad,valid] of [
    ["校園地圖載入測試","我會請 4 名同學分別用兩款手機重試，等佢哋記低每次要等幾耐。","靜態地圖用了 4 秒。"],
    ["校園地圖載入測試","I would ask 4 students to test both maps and record the times.","It took 4 seconds."],
    ["校園烘焙試製紀錄","我會每盤抽 12 個麵糰，逐個磅重。","相隔了 12 分鐘。"],
    ["動物中心觀察紀錄","我會先重複 6 次實驗。","下午觀察了 6 分鐘。"]
  ]) {
    const m=materials.get(title);
    assert.equal(citeMaterial(m,bad),undefined,bad);
    assert.deepEqual(citeMaterial(m,bad,"B"),{id:"B"});
    assert.equal(citeMaterial(m,valid)?.id,"B");
  }
  const m=materials.get("校園地圖載入測試");
  assert.equal(citeMaterial(m,"用了 4.5 秒"),undefined);
  assert.equal(citeMaterial(m,"用了 14 秒"),undefined);
  assert.equal(citeMaterial(m,"用了 4 分鐘"),undefined);
});

test("ambiguous citations ask for confirmation and accept A, B or no citation",()=>{
  const {answer}=sessionFor(courses.find(row=>row.code==="IT114105"));
  for(const text of ["資料 A 和 B 都值得跟進。","18/20 或 9/20","record A and record B"]) {
    const entry=answer("evidence",text);
    assert.equal(entry.needsCitationChoice,true,text);
    assert.equal(entry.citedMaterial,undefined);
    assert.match(entry.followUp.zh,/資料 A 或 B/);
    for(const id of ["A","B","none"]) {
      const manual=answer("evidence",text,id);
      assert.equal(manual.needsCitationChoice,false);
      assert.equal(manual.citedMaterial?.id,id==="none"?undefined:id);
    }
  }
  const form=materials.get("報名系統試用記錄");
  for(const text of ["手機組成功率只有45%。","二十人中有九人成功提交。","二十分之九。","Nine of twenty people completed the form."])
    assert.equal(citeMaterial(form,text)?.id,"B",text);
  assert.equal(citeMaterial(form,"我會把預算削減45%。"),undefined);
  assert.equal(citeMaterial(form,"20人中有9次。"),undefined);
  assert.equal(resolveMaterialCitation(form,"A 或 B").needsCitationChoice,true);
  assert.equal(resolveMaterialCitation(materials.get("網店優惠測試"),"20%").needsCitationChoice,true);
  assert.equal(citeMaterial(form,"I would rule out record A."),undefined);
  assert.equal(citeMaterial(form,"I don't think record A is reliable. I'd go with record B.")?.id,"B");
});

test("each three-way choice carries a distinct bilingual example through the report",()=>{
  let groups=0;
  for(const row of courses) {
    const {session,variants,select}=sessionFor(row);
    for(const v of variants) {
      select(v);
      for(const key of ["intro","experience","scenario","closing"]) {
        const options=session.content(key).choices;
        if(!options.length)continue;
        groups++;
        const where=[row.code,v.id,key].join(" ");
        const answers=options.map((_,choice)=>session.entryFor(key,false,{mode:"choice",choice}));
        for(const lang of ["zh","en"]) assert.equal(new Set(options.map(o=>o[lang])).size,3,where+lang);
        assert.equal(new Set(answers.map(e=>e.example)).size,3,where);
        for(const e of answers) {
          assert.ok(e.example.length>10 && e.next,where);
          assert.doesNotMatch(e.example,/undefined|先先|\[object Object\]/u);
        }
      }
    }
  }
  assert.ok(groups>=19000);
});

test("the JS3648 preparation direction asks about preparation and receives a relevant reply",()=>{
  const {session}=sessionFor(courses.find(r=>r.code==="JS3648"),"mixed",3);
  const choices=[0,1,2].map(choice=>session.entryFor("closing",false,{mode:"choice",choice}));
  assert.match(choices[0].example,/first practical task/);
  assert.match(choices[1].text,/prepare before term/);
  assert.match(choices[1].example,/before term starts/);
  assert.match(choices[1].closingReply,/introductory/);
  assert.doesNotMatch(choices[1].example,/feedback/);
  assert.match(choices[2].example,/give feedback/);
  assert.match(choices[2].closingReply,/feedback/);
  assert.match(session.entryFor("closing",false,{mode:"type",typed:"How can I prepare?"}).example,/before term starts/);
});
