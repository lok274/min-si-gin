import test from "node:test";
import assert from "node:assert/strict";
import {choiceHeader,choiceDetails,choiceSubject,choicePair,choiceTabs,topics} from "../src/choice-view.js";
import {interestFor} from "../src/interest-words.js";
import {choiceStep,newJunior,subjectNames,exportJunior} from "../src/junior-plan.js";
import {homeMode,homeTools} from "../src/study-entry.js";
import {planSuggestions} from "../src/next-steps.js";
import {newTrip,spotName} from "../src/fair-trip.js";
import {activityCard} from "../src/fair-discovery.js";
import {connections,activityStory,workbenches} from "../src/fair-work.js";
import {newMission} from "../src/fair-missions.js";
import {missionScreen} from "../src/fair-mission-view.js";
import {continuation} from "../src/learning-progress.js";

const unrelated=/大學|大專|升學|入學|聯招|職業|院校|生涯檔案|DSE|JS\d{4}|面試|收生|<a |data-j-(?:portfolio|explore|role|jump)/;

test("中三兩個入口並列，嘉年華只在興趣之內",()=>{
  assert.deepEqual([1,2,3,4,5,6,undefined].map(homeMode),["interests","interests","choice","career","study","apply","full"]);
  const home=homeTools("choose",["junior"],()=>assert.fail());
  assert.doesNotMatch(home,unrelated);
  assert.doesNotMatch(home,/data-fair|data-task-menu/);
  assert.equal(home.match(/data-entry-action=/g).length,2);
  assert.deepEqual(Object.keys(choiceTabs),["activity","pick","compare","school"]);
  assert.match(choiceHeader(true),/data-fair-mission/);
  assert.doesNotMatch(choiceHeader(false),/data-fair/);
  assert.doesNotMatch(choiceHeader(false)+choiceHeader(true),unrelated);
});

test("五組興趣各有兩個或以上活動可以對照，未有方向時另看示例",()=>{
  const groups=[["art","design"],["bio","chem","phy"],["ict","design"],["clit","elit"],["health","ethics"]];
  assert.equal(topics.at(-1),"我仲未知道");
  assert.deepEqual(topics.slice(0,-1).map(word=>interestFor(word)?.subjects),groups);
  for(const id of groups.flat())assert.ok(choiceSubject(id).tryIt);
});

test("22 個科目選項可試活動、比較及手動選擇",()=>{
  const ids=Object.keys(subjectNames);
  assert.equal(ids.length,22);
  for(const id of ids){
    const {tryIt,learn,interest}=choiceSubject(id);
    assert.ok(tryIt&&learn&&interest);
    for(const activity of [true,false]){
      const body=choiceDetails(id,activity,"手動選擇");
      assert.ok(body.includes(tryIt)&&body.includes(learn)&&body.includes(interest));
      assert.ok(body.includes("手動選擇"));
      assert.doesNotMatch(body,unrelated);
    }
    const pair=choicePair([id,id==="art"?"design":"art"],(_,read)=>read(choiceSubject(id)));
    assert.doesNotMatch(pair,unrelated);
    assert.ok(pair.includes(subjectNames[id]));
  }
});

test("興趣搜尋及科目搜尋獨立，切換及比較不會代選科目",()=>{
  const s=newJunior();
  const before=exportJunior(s);
  choiceStep(s,"activity");
  Object.assign(s,{search:"我鍾意畫畫",group:"藝術教育",pair:["art","design"]});
  choiceStep(s,"pick");
  assert.equal(s.search+s.group,"");
  s.search="物理";
  choiceStep(s,"compare");
  choiceStep(s,"activity");
  assert.equal(s.search,"我鍾意畫畫");
  assert.equal(s.group,"藝術教育");
  assert.deepEqual(s.pair,["art","design"]);
  choiceStep(s,"pick");
  assert.equal(s.search,"物理");
  assert.deepEqual(exportJunior(s),before);
  const entries=["activity","pick"].map(step=>({tab:"junior",choice:true,visit:{grade:3,step}}));
  const html=continuation(entries,{junior:s},0,{},null,false,true);
  assert.match(html,/data-resume="activity"/);
  assert.match(html,/data-resume="junior"/);
  assert.doesNotMatch(html,unrelated);
});

test("中三首選與後備排好後，下一步為向老師確認",()=>{
  const fit={status:"fit"};
  for(const b of ["fit","pending","empty","blocked"]){
    const actions=planSuggestions([fit,{status:b,message:"檢查校本表"}],true,true);
    assert.ok(!actions.steps.includes(3));
    assert.doesNotMatch(actions.message,/課程/);
    if(b==="fit")assert.equal(actions.steps[0],4);
  }
  assert.ok(planSuggestions([fit,fit],true).steps.includes(3));
});

test("嘉年華 11 個小挑戰連到高中科目，6 個攤位的結局只顯示活動名稱",()=>{
  const trip=newTrip(),mission=newMission(3);
  const street=missionScreen(mission,"",trip.interests,true);
  assert.doesNotMatch(street,unrelated);
  assert.equal(spotName("street",true),"體驗街");
  for(const [id,[job,,activity]] of Object.entries(connections)){
    const card=activityCard(id,trip.interests,true);
    assert.doesNotMatch(card,unrelated);
    assert.ok(card.includes(subjectNames[id])&&card.includes(activity)&&!card.includes(job));
    assert.match(card,/data-cf="pickSubject"/);
    assert.doesNotMatch(activityCard(id,trip.interests),/選科|科目|pickSubject/);
    if(!workbenches[id])continue;
    assert.ok(!street.includes(job));
    const text=job+" · 試一試";
    assert.equal(activityStory(text),activity+" · 試一試");
    const ending=missionScreen({...mission,end:{text,links:[id],title:"完成",icon:"bot"}},"",trip.interests,true);
    assert.ok(!ending.includes(job)&&ending.includes(activity));
    assert.doesNotMatch(ending,unrelated);
  }
});
