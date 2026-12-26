import test from "node:test";
import assert from "node:assert/strict";
import { reportHighlights, motivationSummary } from "../src/report-feedback.js";
import { followModel } from "../src/follow-up-examples.js";
import { appliedQuestions } from "../src/practice-plan.js";
import { typedFollowUp } from "../src/typed-follow-up.js";
import { citeMaterial, materialFollowUp, materialQuestions } from "../src/interview-materials.js";

const details = materialQuestions({area:"資訊科技"},0);
const material = details.evidence.material;
const label = key => key;
const typed = (key,text,extra={}) => ({key,mode:"type",text,improvement:"再舉一例。",...extra});

test("global feedback uses actual submissions, independent of motivation self-review", () => {
  const entries = [
    typed("motive","我想學習設計和研究方法。"),
    typed("experience","我唔知。"),
    typed("evidence","I used record B, 9/20.",{citedMaterial:{id:"B",detail:"9/20"}})
  ];
  const summary = reportHighlights(entries,label);
  assert.equal(summary.target.key,"experience");
  assert.match(summary.good,/9\/20/);
  assert.match(summary.next,/澄清/);
  assert.notEqual(motivationSummary([true,true]),motivationSummary([false,false]));
  assert.deepEqual(summary,reportHighlights(entries,label));
  entries[1] = typed("experience","我曾經將故事改成一幅流程圖。");
  entries.push({key:"collaboration",mode:"skip",improvement:"講出分工。"});
  assert.equal(reportHighlights(entries,label).target.key,"collaboration");
});

test("audio, choices and skips are reported without attributing ability", () => {
  const mic = {key:"scenario",mode:"mic",improvement:"比較兩個方案。"};
  const choice = {key:"intro",mode:"choice",text:"先講興趣",improvement:"舉出例子。"};
  assert.match(reportHighlights([mic],label).next,/回聽/);
  assert.match(reportHighlights([choice],label).next,/只揀咗方向/);
  assert.match(reportHighlights([{...mic,mode:"skip"}],label).good,/未有提交/);
  assert.match(reportHighlights([typed("evidence","Maybe this is better.")],label).next,/未辨認到引用/);
});

test("manual material selection wins, including when a different record is mentioned first", () => {
  assert.deepEqual(citeMaterial(material,"我不採用資料 A，改用資料 B","B"),{id:"B"});
  assert.deepEqual(citeMaterial(material,"record A has 18/20","B"),{id:"B"});
  assert.deepEqual(citeMaterial(material,"record A has 18/20, record B 9 out of 20","B"),{id:"B",detail:"9/20"});
  assert.deepEqual(citeMaterial(material,"","A"),{id:"A"});
  assert.equal(citeMaterial(material,"","C"),undefined);
});

test("reject negated citations, avoid guessing between tied records and keep longer phrases", () => {
  for (const answer of ["我不採用資料 A，改用資料 B","I reject record A and prefer record B",
    "I don't use record A, but I use record B","我唔揀資料Ａ，揀資料Ｂ","record B instead of record A"])
    assert.equal(citeMaterial(material,answer)?.id,"B",answer);
  assert.equal(citeMaterial(material,"我唔用資料 A"),undefined);
  assert.equal(citeMaterial(material,"I don't use record A."),undefined);
  assert.equal(citeMaterial(material,"Record A and record B"),undefined);
  const budget = materialQuestions({area:"商業及金融"},1).evidence.material;
  assert.deepEqual(citeMaterial(budget,"未包括送貨"),{id:"B",detail:"未包括送貨"});
});

test("the original 14 handouts have distinct responses for both cited records and both languages", () => {
  const areas = ["資訊科技","工程","建築及物業","理學及環境","醫療及健康","商業及金融","航空、物流及旅遊",
    "設計、媒體及表演","教育及社會服務","人文、語言及社會科學","跨學科及通識"];
  const subjects = ["人工智能及數據科學","會計及審計","新聞、傳理及數碼媒體"];
  const samples = new Set();
  for (const scope of [...areas.map(area => ({area})),...subjects.map(subject => ({subject}))]) {
    const {evidence} = materialQuestions(scope,0);
    for (const {id} of evidence.material.records) {
      const follow = materialFollowUp(evidence.material,{id});
      for (const lang of ["zh","en"]) {
        assert.ok(follow.answer[lang]?.length >= 12);
        assert.notEqual(follow.answer[lang],evidence.answer[lang]);
        samples.add(follow.answer[lang]);
      }
    }
  }
  assert.equal(samples.size,56);
  assert.match(materialFollowUp(material,{id:"B"}).answer.en,/9\/20/);
});

test("applied follow-ups and targeted probes use separate responses", () => {
  const context = {case:["兩個時間唔同","Two times differ"],step:["核對原始通知","check the original notice"]};
  for (let set=0;set<3;set++) {
    const questions = appliedQuestions(context,context,["記錄","logging"],set);
    for (const key of ["motive","experience","scenario"])
      for (const lang of ["zh","en"])
        assert.notEqual(questions[key].answer[lang],questions[key+"-follow"].answer[lang]);
    if (set === 0) assert.match(questions["scenario-follow"].answer.en,/second observer/);
  }
  const personalized = typedFollowUp("experience","我負責整理小組記錄。","zh-HK");
  assert.equal(personalized.probe,"assessAction");
  assert.match(followModel({key:"experience-follow",details:personalized,language:"zh-HK"}),/前後/);
  const branch = {sample:{zh:"清楚回應實際情況。"}};
  assert.equal(followModel({key:"scenario-follow",details:branch,language:"zh-HK"}),branch.sample.zh);
  const nursing = followModel({key:"scenario-follow",code:"JS3648",id:"base-0",details:{},language:"en"});
  assert.match(nursing,/no confirmed time/);
});

test("a personalized follow-up may be skipped and the summary must not assume two answers",()=>{
  const summary=reportHighlights([
    typed("motive","我負責替小組設計報到表，記錄活動時間。",{followUp:{personalized:true}}),
    {key:"motive-follow",mode:"skip",next:"再練一次。"}
  ],label);
  assert.doesNotMatch(summary.good,/兩次回答/);
  assert.equal(summary.target.key,"motive-follow");
});
