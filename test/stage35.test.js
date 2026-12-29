import test from "node:test";
import assert from "node:assert/strict";
import { filterRecovery } from "../src/filter-feedback.js";

test("放寬後只統計符合保留條件的選項",()=>{
  const rows=[{a:1},{a:1},{b:1},{}];
  const plan=filterRecovery(rows,[["甲",r=>r.a],["乙",r=>r.b]]);
  assert.deepEqual(plan.indices,[1]);
  assert.equal(plan.count,2);
});
test("取消學年後剔除舊條目，即使舊條目符合原學年",()=>{
  const rows=[{degree:true},{year:true,old:true},{old:true,degree:true}];
  const plan=filterRecovery(rows,[["學年",r=>r.year,r=>!r.old],["程度",r=>r.degree]]);
  assert.deepEqual(plan.indices,[0]);
  assert.equal(plan.count,1);
});
test("關鍵字限定學年或沒有候選時不提供無效操作",()=>{
  const filters=[["學年",()=>false,()=>false]];
  for(const rows of [[],[{}]]) assert.equal(filterRecovery(rows,filters).count,undefined);
});
