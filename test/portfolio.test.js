import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {identity} from "../src/plan-records.js";
import {newProfile,blankMarks,portfolioKey} from "../src/portfolio-base.js";
import {snapshot,readPortfolio,applyPortfolio,portfolioDevice,listedMarks,maxBytes} from "../src/portfolio.js";
import {newProgress} from "../src/progress-data.js";
import {newJunior} from "../src/junior-plan.js";
import {exampleSchool} from "../src/school-grid.js";
import {applyAreas,suggestAreas} from "../src/study-entry.js";

const rows=catalogueRows.filter(r=>!r.intake&&!r.archived);
const m={areas:["商業及金融"],job:"護士",skills:[0],styles:[2],year:"2027/28",level:"學士",show:true,limit:12};
const seed=()=>{
  const profile=newProfile(),dse={input:blankMarks()},junior=newJunior(),progress=newProgress();
  profile.job="職業治療師";
  profile.experiences="義工，安排小組活動";
  profile.targets=[identity(rows[2])];
  profile.goals.zh="5**";
  profile.goals.electives[0]=["bio","5"];
  junior.school=exampleSchool();
  junior.plans[0]={ids:["bio","chem"],ext:"M2",blocks:{bio:"3",chem:"2",M2:"1"}};
  junior.search="DO NOT COPY";
  dse.input.zh="4";dse.input.en="U";dse.input.csd="pass";
  dse.input.electives=[["bio","2"],["chem","3"],["",""]];
  progress.checked=[0];
  return {profile,match:{...m},junior,dse,progress,answers:["ANSWER"],notes:"NOTES",recording:true};
};

test("entering course discovery with active filters keeps them until a deliberate merge or replacement",()=>{
  const areas=["醫療及健康","理學及環境"];
  assert.deepEqual(suggestAreas(null,areas).areas,areas);
  const pending=suggestAreas(m,areas);
  assert.deepEqual(applyAreas(pending,"keep"),m);
  const merged=applyAreas(pending,"merge");
  assert.equal(merged.job,m.job);assert.equal(merged.year,m.year);assert.equal(merged.level,m.level);
  assert.deepEqual(merged.skills,m.skills);assert.deepEqual(merged.areas,[...m.areas,...areas]);
  assert.deepEqual(applyAreas(suggestAreas(merged,areas),"merge"),merged);
  assert.deepEqual(applyAreas(pending,"new"),suggestAreas(null,areas));
});
test("default portfolio excludes marks, transient searches, applications, answers and raw recordings",()=>{
  const s=seed(),out=snapshot(s,rows);
  assert.equal(out.grades,null);
  assert.equal(JSON.stringify(out).includes("5**"),false);
  assert.doesNotMatch(JSON.stringify(out),/ANSWER|NOTES|DO NOT COPY|recording|deadline/);
  const restored={dse:s.dse,profile:newProfile(),another:"untouched"};
  restored.profile.goals.math="3";
  applyPortfolio(restored,readPortfolio(JSON.stringify(out),rows));
  assert.equal(restored.profile.goals.math,"3");assert.equal(restored.dse.input.zh,"4");
  assert.equal(restored.another,"untouched");
  assert.equal(restored.junior.plans[0].blocks.M2,"1");
  assert.deepEqual(restored.match.areas,m.areas);
});
test("opted-in marks, supplementary subjects, training and school choices survive course reordering",()=>{
  const s=seed(),out=snapshot(s,rows,true);
  assert.deepEqual(listedMarks(out.grades.forecast).slice(0,3),[["zh","4"],["en","U"],["csd","達標"]]);
  const restored={};
  applyPortfolio(restored,readPortfolio(JSON.stringify(out),rows.slice().reverse()));
  assert.deepEqual(restored.profile,s.profile);
  assert.deepEqual(restored.dse.input,s.dse.input);
  assert.deepEqual(restored.junior.school,s.junior.school);
  assert.deepEqual(restored.progress,s.progress);
  s.profile.targets.length=0;
  assert.equal(out.profile.targets.length,1);
});
test("untrusted input cannot change any section before all sections pass validation",()=>{
  const f=snapshot(seed(),rows,true);
  for(const change of [
    o=>o.version++,o=>o.junior.target="JSZZZZ",o=>o.day="2027-02-29",o=>o.profile.interests="文".repeat(501),o=>o.profile.job={},
    o=>o.profile.targets.push(o.profile.targets[0]),o=>o.profile.targets=["missing"],
    o=>o.match.areas=["constructor"],o=>o.match.skills=[-1],o=>o.match.styles=[1,1],
    o=>o.grades.goals.electives[1]=["bio","3"],o=>o.grades.forecast.math="5***",
    o=>o.grades.goals.ext="M1",o=>o.grades.goals.electives[0]=["__proto__","3"],
    o=>o.progress.history=[{text:"raw"}],o=>o.junior.plans[0].blocks.bio="7",o=>o.profile.answers=[]
  ]){
    const copy=structuredClone(f);change(copy);
    const initial=seed(),before=structuredClone(initial);
    assert.throws(()=>applyPortfolio(initial,readPortfolio(JSON.stringify(copy),rows)));
    assert.deepEqual(initial,before);
  }
  for(const bad of ["{}",null,"[","0","文".repeat(maxBytes/2)])assert.throws(()=>readPortfolio(bad,rows));
});
test("device snapshot is opt-in, isolated in a shared session and fails closed on stale tabs",()=>{
  const storage=new Map();let writes=0;
  const api=()=>({getItem:k=>storage.get(k)??null,setItem:(k,v)=>{writes++;storage.set(k,v);},removeItem:k=>storage.delete(k)});
  const privateA=portfolioDevice(false,api),privateB=portfolioDevice(false,api);
  assert.equal(privateA.load(),null);privateB.load();assert.equal(writes,0);
  privateA.write("copy");
  assert.throws(()=>privateB.write("stale"));assert.throws(()=>privateB.write(null));
  assert.equal(storage.get(portfolioKey),"copy");
  let accessed=0;
  const shared=portfolioDevice(true,()=>{accessed++;return api();});
  assert.throws(()=>shared.load());assert.throws(()=>shared.write(null));assert.equal(accessed,0);
  const denied=portfolioDevice(false,()=>{throw new Error();});
  assert.throws(()=>denied.load());assert.throws(()=>denied.write("x"));
  assert.equal(privateB.load(),"copy");privateB.write(null);
  assert.equal(storage.size,0);
});
