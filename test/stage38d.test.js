import test from "node:test";
import assert from "node:assert/strict";
import {continuation,progressHint} from "../src/learning-progress.js";
import {newJunior} from "../src/junior-plan.js";

test("首頁只顯示當前步驟和數量，略去成績、職業、搜尋和表格內容",()=>{
  const tabs={junior:"初中選科",dse:"DSE 配對",role:"職業探索",portfolio:"生涯檔案"};
  const items=Object.keys(tabs).map(tab=>({tab,visit:{occupation:{title:"測試職業"},grade:2}}));
  const state={junior:{...newJunior(),search:"敏感字句"},dse:{input:{zh:"5**",electives:[]}},
    profile:{targets:["JS3648"],experiences:"<b>學生分享</b>"}};
  const html=continuation(items,state,0,tabs,null,true);
  assert.doesNotMatch(html,/5\*\*|JS3648|敏感字句|學生分享|測試職業|完成/);
  assert.match(html,/中二 · 初中選科/);
  assert.match(html,/已填部分資料/);
  assert.match(html,/1 個課程目標/);
  assert.match(html,/清除並交機/);
  assert.equal(continuation([],state,0,tabs,null,true),"");
});
test("改動對照、清除成績或移除收藏時，不沿用陳舊的完成狀態",()=>{
  const state={junior:{...newJunior(),step:"pick"},dse:{checked:true,input:{electives:[]}}};
  const junior={tab:"junior",visit:{pair:["bio"]}};
  const dse={tab:"dse",visit:{dsePair:[1,2]}};
  assert.match(progressHint(junior,state),/再揀一科/);
  junior.visit.pair.push("chem");
  assert.match(progressHint(junior,state),/2 科/);
  state.junior.step="compare";
  state.junior.plans[0].ids.push("bio");
  assert.match(progressHint(junior,state),/首選 1 科，後備 0 科/);
  assert.match(progressHint(dse,state),/2 個課程/);
  state.dse.checked=false;
  assert.match(progressHint(dse,state),/先填一科/);
  assert.doesNotMatch(progressHint({tab:"list"},state,0),/已收藏/);
});
