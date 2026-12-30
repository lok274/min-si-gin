import test from "node:test";
import assert from "node:assert/strict";
import {taskRoute,taskMenu} from "../src/student-tasks.js";
import {audiences,homeTools} from "../src/study-entry.js";

test("中一、中二只有體驗，中三只開兩個入口，其他年級保留八個任務",()=>{
  for(const audience of ["",...Object.keys(audiences)]){
    const actions=homeTools(audience,[],()=>"<span></span>");
    if(["start","explore"].includes(audience)){
      const grade=audiences[audience].grade;
      assert.doesNotMatch(actions,/data-task-menu|data-entry-action/);
      assert.equal(taskMenu(grade),"");
      for(const id of ["activity","subjects","role","match","dse","quick","catalogue","unsure"])assert.equal(taskRoute(id,grade),null);
      continue;
    }
    if(audience==="choose"){
      assert.equal(taskMenu(3),"");
      assert.deepEqual([...actions.matchAll(/data-entry-action="(\w+)"/g)].map(m=>m[1]),["activity","junior"]);
      assert.doesNotMatch(actions,/data-task-menu|data-fair|升學|聯招|職業|生涯檔案/);
      continue;
    }
    assert.equal(actions.match(/data-task-menu/g)?.length,1);
    assert.equal(actions.match(/data-entry-action/g)?.length??0,audiences[audience]?.actions.length??0);
    const grade=audiences[audience]?.grade;
    const tasks=[...taskMenu(grade).matchAll(/data-student-task="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(tasks).size,8);
    for(const id of tasks)assert.ok(taskRoute(id,grade)?.tab);
  }
  assert.equal(taskRoute("teacher"),null);
  assert.equal(taskRoute("constructor"),null);
});
test("不知如何開始時按所選年級建議第一步，未選年級先試一個活動",()=>{
  const routes=[{tab:"junior",mode:1},null,null,
    {tab:"junior",mode:3},{tab:"role"},{tab:"dse"},{tab:"catalogue"}];
  routes.forEach((route,i)=>assert.deepEqual(taskRoute("unsure",i||undefined),route));
});
test("中三只接受活動和選科，高中保留職業、課程、DSE 及短練",()=>{
  assert.deepEqual(taskRoute("activity",3),{tab:"junior",mode:1});
  assert.deepEqual(taskRoute("subjects",3),{tab:"junior",mode:3});
  for(const id of ["role","match","dse","quick","catalogue"])assert.equal(taskRoute(id,3),null);
  for(const grade of [4,5,6,undefined]){
    assert.deepEqual(taskRoute("subjects",grade),{tab:"junior",mode:3});
    for(const id of ["role","match","dse","quick","catalogue"])assert.deepEqual(taskRoute(id,grade),{tab:id});
  }
});
