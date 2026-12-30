import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {homeMode,homeTools} from "../src/study-entry.js";
import {applyViews,applyTabs,applicationChannel,applicationRoute,shortlist,addChoices} from "../src/application-plan.js";
import {applicationInfo} from "../src/application-search.js";
import {continuation} from "../src/learning-progress.js";
import {createPlan,encodePlans,emptyRecord,maxPlans,planKey} from "../src/plan-records.js";
import {newStudyPlan,studyDevice,studyPlanKey} from "../src/study-plan.js";

const rows=catalogueRows.filter(r=>!r.intake&&!r.archived);
const device=()=>{
  const copies=new Map();
  return {copies,storage:()=>({getItem:key=>copies.get(key)??null,setItem:(key,value)=>copies.set(key,value)})};
};

test("中六只顯示升學申請與面試實戰，接續位置不透露課程、日期或草稿",()=>{
  assert.equal(homeMode(6),"apply");
  const html=homeTools("apply",[],()=>assert.fail());
  assert.deepEqual([...html.matchAll(/aria-label="([^"]+)"/g)].map(m=>m[1]),["升學申請","面試實戰"]);
  assert.deepEqual(Object.keys(applyTabs),["list","find","dse","updates"]);
  assert.doesNotMatch(html,/選科|職業|教師|中五|生涯檔案|data-task-menu|data-fair|data-suggestion/);
  const entries=["catalogue","list","find","progress"].map(tab=>({tab,apply:true,visit:{grade:6}}));
  const state={applicationSearch:{query:"IT114105"},progress:{date:"2027-03-09",history:[]}};
  const paused={title:"面試已暫停",hint:"返回原題",id:"practice"};
  const card=continuation(entries,state,2,applyViews,paused,true,true);
  for(const key of ["catalogue","list","find","progress"])assert.ok(card.includes("中六 · "+applyViews[key]));
  assert.match(card,/data-resume="practice"/);
  assert.match(card,/data-finish-shared/);
  assert.doesNotMatch(card,/IT114105|2027|生涯檔案|undefined/);
});

test("名錄來源及資助不當作申請途徑，全部課程顯示原有官方來源",()=>{
  const channels=new Set();
  for(const row of rows){
    const ch=applicationChannel(row);
    channels.add(ch);
    assert.equal(ch==="unknown",row.route.includes("名錄"),row.route);
    assert.equal(ch==="jupas",row.route==="大學聯招（JUPAS）");
    const info=applicationInfo(row);
    assert.match(info,/href="https:\/\/[^"]+" target="_blank" rel="noopener noreferrer"/);
    assert.ok(row.sources.some(([,url])=>info.includes(url.replaceAll("&","&amp;"))));
    assert.equal(info.includes("途徑待核實"),ch==="unknown");
  }
  assert.deepEqual([...channels].sort(),["direct","jupas","unknown"]);
  assert.equal(applicationRoute({code:"JS3648",route:"直接申請待核實"}),"途徑待核實");
  assert.match(applicationInfo(rows.find(r=>r.code==="JS3648")),/www\.jupas\.edu\.hk/);
});

test("選擇性帶入中五收藏，包括索引零，既有申請與私人中五副本保持不變",()=>{
  const {storage,copies}=device();
  const p={...newStudyPlan(),saved:[0,2,1],first:0,backup:2,action:"問老師",reason:"個人原因",done:true,day:"2027-05-04"};
  const s5=studyDevice(rows,false,storage);
  s5.save(p,()=>true);
  const original=copies.get(studyPlanKey);
  const store=createPlan(rows,{storage});
  store.save(1);
  store.update(1,{stage:3,date:"2027-07-12",deadline:"2027-01-02",done:[0,4]});
  store.setRemember(true);
  const previous=structuredClone(store.records.get(1));
  const choices=shortlist(s5.load(),rows);
  assert.deepEqual(choices.map(c=>[c.row.index,c.label]),[[0,"首選"],[2,"後備"],[1,""]]);
  assert.equal(store.records.size,1);
  assert.throws(()=>addChoices(store,choices,[]));
  assert.throws(()=>addChoices(store,choices,[0,99]));
  assert.equal(store.records.size,1);
  assert.deepEqual(addChoices(store,choices,[1,0]),{added:1,missing:0,duplicates:1});
  assert.equal(addChoices(store,choices,[0]).added,0);
  const saved=createPlan(rows,{storage}).records;
  assert.equal(saved.has(2),false);
  assert.deepEqual(saved.get(0),emptyRecord(rows[0]));
  assert.deepEqual(saved.get(1),previous);
  assert.doesNotMatch(copies.get(planKey),/2027-05-04|問老師|個人原因|首選|後備/);
  assert.equal(copies.get(studyPlanKey),original);
  assert.deepEqual(s5.load(),p);
});

test("跨年不混淆同一編號，合併超額時整份清單不變，共用模式不讀寫裝置",()=>{
  const row=rows[0],otherYear={...row,index:rows.at(-1).index+1,year:"2025/26"};
  const list=[...rows,otherYear],store=createPlan(list,{storage:device().storage});
  const both=shortlist({...newStudyPlan(),saved:[row.index,otherYear.index]},list);
  assert.equal(addChoices(store,both,[row.index,otherYear.index]).added,2);
  assert.notEqual(store.records.get(row.index).id,store.records.get(otherYear.index).id);
  store.clear();
  for(const r of rows.slice(0,maxPlans-1))assert.ok(store.save(r.index));
  const before=encodePlans(store.records);
  const selected=rows.slice(maxPlans,maxPlans+2).map(r=>r.index);
  const choices=shortlist({...newStudyPlan(),saved:selected},rows);
  assert.throws(()=>addChoices(store,choices,selected),/超出上限/);
  assert.equal(encodePlans(store.records),before);
  const shared=createPlan(rows,{shared:true,storage:()=>assert.fail()});
  assert.equal(addChoices(shared,choices,selected),false);
  assert.equal(shared.records.size,0);
});
