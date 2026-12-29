import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {buildUpdates,resetFilters,searchUpdates,updateFilters} from "../src/updates-catalogue.js";

const items=buildUpdates(catalogueRows,"2026-12-26");
const course=items.find(i=>i.row.code==="JS3569").row;

test("a search outside recent updates can change just the category",()=>{
  const s={...resetFilters(),query:"ＪＳ ３５６９",school:course.institution,year:"2027/28"};
  const saved=new Map([[course.index,{}]]);
  assert.deepEqual(searchUpdates(items,s,saved),{results:[],otherCount:1});
  assert.equal(s.type,"recent");
  const {results,otherCount}=searchUpdates(items,{...s,type:"all"},saved);
  assert.deepEqual(results.map(i=>i.row.code),["JS3569"]);
  assert.equal(otherCount,0);
  for(const change of [{year:"2026/27"},{school:"香港大學"},{only:"alerts"},{query:"JS999999"}]){
    assert.deepEqual(searchUpdates(items,{...s,...change},saved),{results:[],otherCount:0});
  }
  assert.equal(searchUpdates(items,{...s,only:"saved"},new Map()).otherCount,0);
  assert.equal(searchUpdates(items,{...s,only:"saved"},saved).otherCount,1);
});

test("nested course and saved visits cannot overwrite the original page or filters",()=>{
  const state={},visit={};
  const first=updateFilters(items,{state,visit});
  Object.assign(first,{type:"notice",year:"2027/28",query:"THEi",page:1});
  state.updates=first;
  const original={...first};
  const second=updateFilters(items,{state,visit:{},index:0});
  assert.deepEqual(second,{...resetFilters("all"),index:0});
  state.updates=updateFilters(items,{state,visit:{},role:"saved"});
  assert.deepEqual(state.updates,resetFilters("all","alerts"));
  assert.deepEqual(updateFilters(items,{state,visit}),original);
  const other=updateFilters(items,{state,visit:{}});
  other.query="JS1102";
  assert.equal(state.updates.query,"");
});

test("a removed report stays removed on back navigation, keeping other filters",()=>{
  const state={updateScan:{marked:new Map([[course.index,["changed"]]])}};
  const visit={};
  const s=updateFilters(items,{state,visit});
  Object.assign(s,{type:"scan",query:"理大",page:4});
  assert.ok(!Object.hasOwn(visit.updates,"scan"));
  delete state.updateScan;
  assert.deepEqual(updateFilters(items,{state,visit}),{...resetFilters(),query:"理大"});
});
