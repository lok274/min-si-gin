import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {analyse,alternativesFor,contrast} from "../src/junior-analysis.js";
import {referenceFor} from "../src/junior-reference.js";
import {newJunior,newPlan,exportJunior,importJunior,subjectNames} from "../src/junior-plan.js";
import {readSchool,schoolLink,schoolFromHash,slots,slotIds,arrange,autoAssign,
  feasibility,combinations,exampleSchool} from "../src/school-grid.js";

const course=code=>catalogueRows.find(row=>row.code===code&&!row.intake&&!row.archived);
const choice=(ids,ext="",blocks={})=>({ids,ext,blocks});
const vet=course("JS1801");
const two=()=>[choice(["bio","chem"]),choice(["bio","econ"])];
const school=()=>({version:1,min:2,max:2,slots:{bio:["1","2"],chem:["1"],econ:["1"],M1:["other"],M2:["2"]}});

test("Stage 20 comparison shows 431 sourced examples, true gains and losses, and reconciled fields",()=>{
  const result=analyse(catalogueRows,two());
  assert.equal(result.items.length,431);
  assert.equal(new Set(result.items.map(x=>x.row.code)).size,431);
  assert.deepEqual(result.totals,[
    {covered:90,missing:9,review:6,open:326,short:0},{covered:82,missing:17,review:6,open:326,short:0}]);
  assert.deepEqual(result.changes,{loss:9,gain:1});
  assert.deepEqual(result.items.filter(i=>i.change==="gain").map(i=>i.row.code),["JS8007"]);
  assert.equal(result.items.find(i=>i.row.code==="JS1801").change,"loss");
  assert.equal(result.fields.length,11);
  for(const [i,summary] of result.totals.entries())for(const [key,value] of Object.entries(summary)){
    assert.equal(result.fields.reduce((n,f)=>n+f.totals[i][key],0),value);
  }
});

test("No fake gains for blank plans, unsupported electives and conditional or unrestricted courses",()=>{
  assert.deepEqual(analyse(catalogueRows,[newPlan(),two()[0]]).changes,{loss:0,gain:0});
  const data=analyse(catalogueRows,[choice(["bio"]),choice(["bio","chem"])]);
  assert.ok(data.totals[0].short>0);
  assert.equal(data.items.find(x=>x.row.code==="JS3648").change,"");
  for(const id of ["apl","lang"]){
    const p=choice(["bio",id]);
    assert.equal(contrast(course("JS3648"),p).status,"review");
    assert.equal(contrast(course("JS5240"),p).status,"review");
    assert.equal(contrast(vet,choice(["bio","chem",id])).status,"covered");
    const list=analyse(catalogueRows,[p,two()[0]]);
    assert.equal(list.changes.gain,0);
  }
  for(const id of ["JS1202","JS4238","JS4468","JS4502","JS4824","JS6365"]){
    assert.deepEqual(alternativesFor(two()[1],null,course(id)),{review:true,choices:[]});
  }
});

test("Minimum edits respect named slots, M1/M2, closed classes and the school limit",()=>{
  const reserve=two()[1];
  const suggestions=alternativesFor(reserve,school(),vet).choices;
  assert.equal(suggestions[0].change.count,1);
  assert.deepEqual(suggestions[0].plan,choice(["bio","chem"],"",{bio:"2",chem:"1"}));
  for(const {plan} of suggestions){
    assert.equal(feasibility(plan,school()).status,"fit");
    assert.equal(contrast(vet,plan).status,"covered");
  }
  const manual=choice(["bio","chem"],"",{chem:"closed"});
  assert.equal(alternativesFor(manual,null,vet).choices.length,0);
  assert.equal(feasibility(manual).status,"blocked");
  const maths=alternativesFor(reserve,school(),course("JS4733")).choices;
  assert.equal(maths[0].plan.ext,"M1");
  assert.equal(maths[0].change.count,1);
  assert.equal(maths[0].plan.blocks.M1,"other");
  assert.ok(alternativesFor(reserve,school()).choices.every(x=>x.change.count>=1));
  assert.equal(reserve.ids[1],"econ");
});

test("Every suggested change on the sample school satisfies the table and the targeted stated slots",()=>{
  const school=exampleSchool(),plan=two()[1],initial=structuredClone(plan);
  let count=0;
  for(const row of catalogueRows){
    const ref=referenceFor(row);
    if(!ref)continue;
    const result=alternativesFor(plan,school,row);
    if(ref.conditional){assert.equal(result.review,true);continue;}
    let last=0;
    for(const {plan:p,change} of result.choices){
      assert.ok(last<=change.count);
      last=change.count;
      assert.equal(feasibility(p,school).status,"fit");
      assert.ok(contrast(row,p).slotsFilled,row.code);
      assert.ok(!p.ids.includes("food")||!p.ids.includes("living"));
      count++;
    }
  }
  assert.ok(count>1000);
  assert.deepEqual(plan,initial);
});

test("School arrangement backtracks across available columns and respects independent classes",()=>{
  const grid=school(),plan=choice(["bio","chem"],"M1");
  autoAssign(plan,grid);
  assert.deepEqual(plan.blocks,{bio:"2",chem:"1",M1:"other"});
  plan.ext="M2";
  assert.equal(arrange(plan,grid),null);
  autoAssign(plan,grid);
  assert.equal(feasibility(plan,grid).status,"blocked");
  const loop={...grid,max:3,slots:{bio:["1","2"],chem:["1","3"],econ:["1","3"]}};
  assert.deepEqual(arrange(choice(["bio","chem","econ"]),loop),{bio:"2",chem:"1",econ:"3"});
  const closed=choice(["bio","phy"]);
  autoAssign(closed,grid);
  assert.equal(closed.blocks.phy,"closed");
  assert.equal(feasibility(closed,grid).status,"blocked");
  assert.equal(feasibility(choice(["bio","econ","chem"]),grid).status,"blocked");
  assert.equal(feasibility(choice(["bio","chem"],"",{bio:"1",chem:"1"})).status,"blocked");
  assert.equal(feasibility(choice(["bio","chem"],"",{bio:"1"})).status,"pending");
});

test("Only viable school tables are accepted, including single-elective and branch constraints",()=>{
  assert.deepEqual(readSchool(school()),school());
  for(const patch of [{min:0},{max:4},{version:2},{name:"some name"},{min:3,max:2},{slots:null},
    {slots:{bio:["1"],chem:["1"]}},{slots:{bio:["1"],chem:["2"],M3:["3"]}},
    {slots:{living:["1"],food:["2"]}},{slots:{bio:["1","1"],chem:["2"]}},
    {slots:{bio:["7"],chem:["2"]}},{slots:{M1:["1"],M2:["2"]}}]){
    assert.throws(()=>readSchool({...school(),...patch}));
  }
  const profile=readSchool({version:1,min:1,max:1,slots:{food:["other"],living:["2"]}});
  assert.equal([...combinations(profile)].length,2);
});

test("The sharing payload encodes school options only, strips other URL fields and rejects tampering",()=>{
  assert.deepEqual(slotIds,[...Object.keys(subjectNames),"M1","M2"]);
  const table={version:1,min:1,max:3,slots:Object.fromEntries(slotIds.map(k=>[k,slots]))};
  const link=new URL(schoolLink(table,"https://example.invalid/app/?lesson=private&token=personal#private"));
  assert.equal(link.search,"?shared=1");
  assert.equal(link.pathname,"/app/");
  assert.equal(link.hash.length,59);
  assert.deepEqual(schoolFromHash(link.hash),table);
  for(const hash of [link.hash.toUpperCase(),"#school=",link.hash+"a",link.hash.slice(1),link.hash.slice(0,-2)+"zz",link.hash.slice(0,9)+"32"+link.hash.slice(11)]){
    assert.throws(()=>schoolFromHash(hash));
  }
});

test("Junior profile import is validated, detached, bounded and omits draft, search and shared-link state",()=>{
  const s={...newJunior(),plans:two(),checks:[1,3],school:school(),search:"私人",gridDraft:exampleSchool(),schoolHash:true};
  s.plans.forEach(p=>autoAssign(p,s.school));
  const data=exportJunior(s);
  assert.deepEqual(Object.keys(data).sort(),["checks","grade","plans","school","target"]);
  const imported=importJunior(JSON.parse(JSON.stringify(data)));
  assert.deepEqual(imported.plans,s.plans);
  assert.deepEqual(imported.school,s.school);
  assert.equal(imported.search,"");
  assert.deepEqual(importJunior(null),newJunior());
  assert.equal(exportJunior(undefined),null);
  for(const patch of [{checks:[0,0]},{checks:[8]},{grade:"3"},{target:"<script>"},{plans:[newPlan()]},
    {plans:[choice(["food","living"]),newPlan()]},{plans:[choice(["bio"],"M3"),newPlan()]},
    {plans:[choice(["chem"],"",{chem:"2"}),newPlan()]},{plans:[choice(["constructor"]),newPlan()]}]){
    assert.throws(()=>importJunior({...data,...patch}));
  }
  imported.plans[0].ids.shift();
  assert.equal(s.plans[0].ids.length,2);
});
