import test from "node:test";
import assert from "node:assert/strict";
import {workExamples,relatedActivities,planSuggestions,comparedCourses} from "../src/next-steps.js";
import {subjectNames} from "../src/junior-plan.js";
import {juniorSubjects} from "../src/junior-subjects.js";
import {catalogueRows} from "../src/course-library.js";
import {directoryFor,occupationDetails} from "../src/occupation.js";

test("中一及中二所有活動都對應另一個活動和名錄已有的職業例子",()=>{
  const directory=directoryFor(catalogueRows);
  for(const id of Object.keys(subjectNames)){
    const title=workExamples[id],related=relatedActivities[id];
    assert.notEqual(related,id);
    assert.ok(juniorSubjects[related]?.tryIt,id);
    const row=directory.roles.get(title)?.[0];
    assert.ok(row,title);
    assert.ok(occupationDetails(row,title)?.role.task,title);
  }
  assert.equal(relatedActivities.art,"design");
  assert.equal(workExamples.art,"平面設計師");
});

test("中三按初選、撞欄和後備狀況更新下一步，連同目標課程不超過三個選項",()=>{
  const empty={status:"empty"},fit={status:"fit"},clash={status:"blocked",message:"撞欄"};
  for(const [first,backup,expected] of [[empty,empty,0],[clash,fit,1],[fit,empty,2],[fit,clash,2],[fit,fit,3]]){
    const hint=planSuggestions([first,backup],first!==empty);
    assert.equal(hint.steps[0],expected);
    assert.ok(hint.steps.length<=2);
    assert.ok(hint.message);
  }
});

test("中五按選擇次序比較兩項，保留不同學年的同名課程，重算後不沿用舊結果",()=>{
  const a={row:{index:0,title:"護理",year:"2026/27"},status:"review"};
  const b={row:{index:1,title:"護理",year:"2027/28"},status:"review"};
  const c={row:{index:2,title:"化學"},status:"pass"};
  const chosen=[1,0];
  assert.deepEqual(comparedCourses([1,1,0,2],[a,b,c]),[b,a]);
  assert.deepEqual(comparedCourses(chosen,[{...b,status:"pass"},c,a]).map(r=>r.status),["pass","review"]);
  assert.deepEqual(comparedCourses(chosen,[a,c]),[a]);
  assert.deepEqual(chosen,[1,0]);
});
