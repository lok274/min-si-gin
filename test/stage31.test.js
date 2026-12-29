import test from "node:test";
import assert from "node:assert/strict";
import {filterHint} from "../src/filter-feedback.js";

const filters=[["課程程度",r=>r.degree],["配對狀態",r=>r.pass],["歷屆平均",r=>r.history]];
test("零結果提示只建議同一課程實際需要放寬的條件",()=>{
  const rows=Object.freeze([Object.freeze({degree:true}),Object.freeze({pass:true})]);
  assert.equal(filterHint(rows,filters),"可試放寬「配對狀態」和「歷屆平均」，保留其餘條件。");
});
test("優先建議放寬一項，沒有關鍵字結果時不誤指篩選條件",()=>{
  assert.equal(filterHint([{}, {degree:true,pass:true}],filters),"可試放寬「歷屆平均」，保留其餘條件。");
  assert.match(filterHint([],filters),/課程編號/);
  assert.equal(filterHint([{degree:true,pass:true,history:true}],filters),"");
});
