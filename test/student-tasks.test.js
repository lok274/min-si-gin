import test from "node:test";
import assert from "node:assert/strict";
import {taskRoute,taskMenu} from "../src/student-tasks.js";
import {audiences,homeTools} from "../src/study-entry.js";

test("中一、中二只有體驗，中三至中六各開兩個入口，教師和未選年級保留八個任務",()=>{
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
    if(audience==="senior"){
      assert.equal(taskMenu(4),"");
      assert.deepEqual([...actions.matchAll(/data-entry-action="(\w+)"/g)].map(m=>m[1]),["role","portfolio"]);
      assert.doesNotMatch(actions,/data-task-menu|data-fair|升學|聯招|選科|生涯檔案/);
      continue;
    }
    if(audience==="plan"){
      assert.equal(taskMenu(5),"");
      assert.deepEqual([...actions.matchAll(/data-entry-action="(\w+)"/g)].map(m=>m[1]),["dse","match"]);
      assert.doesNotMatch(actions,/data-task-menu|data-fair|選科|面試|生涯檔案|職業/);
      continue;
    }
    if(audience==="apply"){
      assert.equal(taskMenu(6),"");
      assert.deepEqual([...actions.matchAll(/data-entry-action="(\w+)"/g)].map(m=>m[1]),["list","catalogue"]);
      assert.doesNotMatch(actions,/data-task-menu|data-fair|選科|生涯檔案|職業/);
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
test("中三只接受活動和選科，中四只接受職業任務，中五只接受升學任務，中六只接受申請及面試任務",()=>{
  assert.deepEqual(taskRoute("activity",3),{tab:"junior",mode:1});
  assert.deepEqual(taskRoute("subjects",3),{tab:"junior",mode:3});
  for(const id of ["role","match","dse","quick","catalogue"])assert.equal(taskRoute(id,3),null);
  assert.deepEqual(taskRoute("role",4),{tab:"role"});
  for(const id of ["activity","subjects","match","dse","quick","catalogue"])assert.equal(taskRoute(id,4),null);
  for(const id of ["match","dse"])assert.deepEqual(taskRoute(id,5),{tab:id});
  for(const id of ["activity","subjects","role","quick","catalogue"])assert.equal(taskRoute(id,5),null);
  for(const id of ["dse","quick","catalogue"])assert.deepEqual(taskRoute(id,6),{tab:id});
  for(const id of ["activity","subjects","role","match"])assert.equal(taskRoute(id,6),null);
  assert.deepEqual(taskRoute("subjects"),{tab:"junior",mode:3});
  for(const id of ["role","match","dse","quick","catalogue"])assert.deepEqual(taskRoute(id),{tab:id});
});
