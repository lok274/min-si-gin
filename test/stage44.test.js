import {test} from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {homeMode,homeTools,toolOrder} from "../src/study-entry.js";
import {continuation} from "../src/learning-progress.js";
import {identity,maxPlans} from "../src/plan-records.js";
import {blankMarks} from "../src/portfolio-base.js";
import {newStudyPlan,removeChoice,setGoal,studyDevice,studyPlanKey,studyTabs} from "../src/study-plan.js";
import {findCourses,newSearch} from "../src/study-search.js";
import {studyCard,compareCourses,matchSummary,routes} from "../src/study-courses.js";

const all=catalogueRows.filter(row=>!row.intake&&!row.archived);
const nursing=all.find(row=>row.code==="JS3648");
const software=all.find(row=>row.code==="IT114105");
const query=(query,extra)=>findCourses(catalogueRows,{...newSearch(),query,...extra});
const yes=()=>true;

test("中五的兩個入口及進度只顯示升學規劃和課程探索",()=>{
  const keys=["match","role","dse","progress","path","list","portfolio"];
  assert.equal(homeMode(5),"study");
  assert.deepEqual(toolOrder(keys,"plan"),["dse","match"]);
  const html=homeTools("plan",keys,()=>assert.fail());
  assert.match(html,/升學規劃.*與課程探索/);
  assert.deepEqual([...html.matchAll(/data-entry-action="(\w+)"/g)].map(m=>m[1]),["dse","match"]);
  assert.doesNotMatch(html,/面試|職業|選科|嘉年華|data-task-menu|其他升學工具/);
  const entries=["dse","match"].map(tab=>({study:true,tab,visit:{grade:5,detail:nursing.index}}));
  const state={plan:{...newStudyPlan(),saved:[nursing.index],action:"私人文字"},mode:"plan",pair:[0,1],
    dse:{checked:true,input:{zh:"5**"}},search:{query:"護士"}};
  const progress=continuation(entries,state,6,studyTabs,null,false,true);
  assert.match(progress,/已收藏 1 個課程/);
  assert.match(progress,/繼續比較兩個課程/);
  assert.doesNotMatch(progress,/私人|護理|護士|JS3648|5\*\*|生涯檔案/);
});

test("搜尋不需要成績，支援興趣、口語、編號、程度、年分、院校、資助和強項",()=>{
  const rows=query("").hits.map(hit=>hit.row);
  assert.equal(rows.length,974);
  assert.equal(new Set(rows.map(identity)).size,rows.length);
  assert.ok(rows.every((r,i)=>!r.archived&&!r.intake&&(!i||(r.year||"")<=(rows[i-1].year||""))));
  for(const [year,n] of [["2027/28",599],["2026/27",167],["unknown",208]]){
    const hits=query("",{year}).hits;
    assert.equal(hits.length,n);
    assert.ok(hits.every(({row})=>(row.year||"unknown")===year));
  }
  assert.equal(query("ＪＳ－３６４８").hits[0].row,nursing);
  assert.equal(query("我想喺理大讀護理").hits[0].row,nursing);
  assert.equal(query("寫程式").hits[0].row,software);
  assert.ok(query("畫畫").hits.some(r=>r.row.area==="設計、媒體及表演"));
  assert.deepEqual(query("我唔想做護士").hits,[]);
  assert.match(query("我唔想做護士").note,/否定句/);
  assert.match(query("2028/29").note,/未收錄/);
  assert.match(query("2027/28",{year:"2026/27"}).note,/不一致/);
  assert.equal(query("VTC 軟件工程",{level:"學士"}).hits.length,0);
  const hits=query("護理",{skills:[0],styles:[1],institution:nursing.institution,
    level:"學士",area:nursing.area,funding:nursing.fundingInfo.label}).hits;
  assert.ok(hits.some(r=>r.row===nursing));
  assert.ok(hits.every(r=>r.row.institution===nursing.institution&&r.reasons.length&&r.row.area===nursing.area));
});

test("名錄的每張卡及比較表都有學年、費用來源和科目資料或核實提示",()=>{
  const subsidy=all.find(r=>r.fundingInfo.type==="sssdp"&&r.year==="2027/28");
  const columns=compareCourses([nursing,subsidy],{});
  assert.match(columns,/參考學費 HK\$49,500/);
  assert.match(columns,/SSSDP · 實付學費待核實/);
  assert.match(columns,/資助額/);
  assert.match(columns,/不保證取錄/);
  for(const row of all){
    const html=studyCard(row,{})+compareCourses([nursing,row],{});
    assert.ok(html.includes(row.year||"學年待核實"));
    if(!row.requirements.length)assert.match(html,/未列明科目要求/);
    assert.doesNotMatch(html,/undefined|\[object Object\]|data-start-course|data-planner|data-careers|data-quick/);
  }
  const overview=routes(all);
  assert.match(overview,/未必能直接升讀三年級/);
  assert.equal(overview.match(/data-study-level=/g).length,3);
});

test("未配對、修改後或成績有錯時不顯示舊結果，往年課程標示待核實",()=>{
  const dse={input:{...blankMarks(),zh:"1"}};
  assert.equal(matchSummary(nursing,{dse}),"");
  dse.checked=true;
  assert.match(matchSummary(nursing,{dse}),/未達已列科目要求/);
  assert.match(matchSummary(all.find(r=>r.year==="2026/27"),{dse}),/待核實/);
  dse.input.electives[0]=["bio",""];
  assert.equal(matchSummary(nursing,{dse}),"");
  dse.checked=false;
  assert.equal(matchSummary(nursing,{dse}),"");
});

test("首選和後備必須來自收藏，交換、取消及刪除不影響筆記或其他課程",()=>{
  const p={...newStudyPlan(),saved:[0,1,2],action:"查看院校課程大綱"};
  setGoal(p,"first",7);
  assert.equal(p.first,null);
  setGoal(p,"first",0);
  setGoal(p,"backup",1);
  setGoal(p,"backup",0);
  assert.deepEqual([p.first,p.backup],[1,0]);
  setGoal(p,"backup",0);
  assert.equal(p.backup,null);
  setGoal(p,"backup",2);
  removeChoice(p,1);
  assert.deepEqual([p.first,p.backup],[null,2]);
  assert.deepEqual(p.saved,[0,2]);
  assert.equal(p.action,"查看院校課程大綱");
});

function memory(){
  const data=new Map([["other","keep"]]);
  const storage=()=>({getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value),removeItem:key=>data.delete(key)});
  return {storage,data,device:studyDevice(all,false,storage)};
}
test("儲存只保留計劃，課程按院校、編號、名稱及學年重新對應，保護其他分頁",()=>{
  const {storage,data,device}=memory();
  const p={...newStudyPlan(),first:0,saved:[0,1],day:"2028-02-29",reason:"<em>測試</em>",action:"核對收生科目"};
  assert.equal(device.save(p,()=>false),false);
  assert.throws(()=>device.load(),/未有/);
  device.save({...p,dse:{zh:"5**"},query:"私人搜尋",pair:[2,3]},yes);
  assert.deepEqual(device.load(),p);
  assert.doesNotMatch(data.get(studyPlanKey),/5\*\*|私人搜尋|pair|dse/);
  const changed=all.map(r=>({...r,index:r.index+10}));
  assert.deepEqual(studyDevice(changed,false,storage).load(),{...p,saved:[10,11],first:10});
  assert.throws(()=>studyDevice(all.slice(1),false,storage).load(),/學年/);
  assert.throws(()=>device.save(p,()=>{data.set(studyPlanKey,"changed");return true;}),/另一分頁/);
  assert.equal(device.remove(()=>false),false);
  assert.equal(device.remove(yes),true);
  assert.deepEqual([...data],[["other","keep"]]);
});
test("拒絕損壞的中五計劃及超額收藏，共用模式完全不接觸私人副本",()=>{
  const {data,device}=memory();
  const id=identity(nursing);
  for(const change of [{saved:[id,id]},{first:id},{first:id,backup:id,saved:[id]},{saved:[1]},
    {action:"\0"},{reason:"字".repeat(301)},{day:"2027-02-29"},{done:1},{done:true},{extra:null},
    {saved:all.slice(0,maxPlans+1).map(identity)}]){
    data.set(studyPlanKey,JSON.stringify({...newStudyPlan(),...change}));
    assert.throws(()=>device.load());
  }
  for(const bad of ["[]","{","null","x".repeat(120001)]){
    data.set(studyPlanKey,bad);
    assert.throws(()=>device.load(),/未能讀取/);
  }
  let accesses=0;
  const blocked=()=>{accesses++;throw Error("blocked");};
  const shared=studyDevice(all,true,blocked);
  for(const attempt of [shared.load,()=>shared.save(newStudyPlan(),yes),()=>shared.remove(yes)])assert.throws(attempt,/共用模式/);
  assert.equal(accesses,0);
  assert.throws(()=>studyDevice(all,false,blocked).load(),/列印/);
});
