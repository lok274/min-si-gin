import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { readGrades, evaluateDse, alternatives, labels } from "../src/dse.js";
import { jupasRule } from "../src/dse-rules.js";

const rows=catalogueRows.filter(r=>!r.archived&&!r.intake);
const row=code=>rows.find(r=>r.code===code);
const sample={zh:"4",en:"3",math:"4",csd:"pass",electives:[["bio","5"],["chem","4"]],complete:true};
const profile=change=>readGrades({...sample,...change});
const match=(code,change)=>evaluateDse(row(code),profile(change));

test("single sitting grade validation rejects duplicates and missing pairs",()=>{
  for (const change of [{electives:[["bio","4"],["bio","3"]]}, {electives:[["living","4"],["food","3"]]},
    {electives:[["bio",""]]}, {ext:"M1"}, {extGrade:"4"}, {electives:[["__proto__","4"]]}]) {
    assert.ok(profile(change).errors.length);
    assert.equal(match("JS3648",change).status,"review");
  }
  assert.ok(readGrades({}).errors.length);
  assert.equal(match("JS3648",{zh:""}).status,"review");
  assert.equal(match("JS3648",{zh:"U"}).status,"fail");
  assert.equal(match("JS3648",{csd:"fail"}).status,"fail");
  assert.equal(match("JS3648",{electives:[["bio","5"]],complete:false}).status,"review");
  assert.equal(match("JS3648",{electives:[["bio","5"]],complete:true}).status,"fail");
});

test("specified electives use distinct slots, extension exceptions and different minima",()=>{
  assert.equal(match("JS5240",{electives:[["ict","4"]]}).status,"fail");
  assert.equal(match("JS5240",{electives:[["ict","4"]],ext:"M2",extGrade:"3"}).status,"pass");
  assert.equal(match("JS5240",{electives:[["econ","4"],["bafs","4"]]}).status,"fail");
  assert.equal(match("JS4238").status,"fail");
  assert.equal(match("JS4238",{ext:"M1",extGrade:"5"}).status,"pass");
  assert.equal(match("JS8008",{electives:[["econ","5"],["bio","2"]]}).status,"fail");
  assert.equal(match("JS8008",{electives:[["econ","2"],["bio","3"]]}).status,"pass");
  assert.equal(match("JS4502",{en:"5",electives:[["bio","4"],["chem","5"],["phy","5"]]}).status,"fail");
  assert.equal(match("JS4502",{zh:"5**",en:"5**",math:"5**",electives:[["bio","5**"],["chem","5**"],["phy","5*"]]}).status,"pass");
  assert.equal(match("JS6054",{csd:"fail"}).status,"fail");
  assert.equal(match("JS4824").status,"review");
});

test("HKCC and VTC apply additional requirements and count CSD or extension only once",()=>{
  assert.equal(match("IT114105",{electives:[["bio","2"]]}).status,"pass");
  assert.equal(match("IT114105",{electives:[]}).status,"fail");
  assert.equal(match("EG114401",{math:"1"}).status,"fail");
  assert.equal(match("EG114401",{math:"1",ext:"M2",extGrade:"2"}).status,"pass");
  assert.equal(match("8C112-SDS",{math:"1"}).status,"fail");
  assert.equal(match("8C110-CLL",{zh:"2"}).status,"fail");
  assert.equal(match("8C110-EPC",{en:"2"}).status,"fail");
  assert.equal(match("8C110-BC").status,"review");
});

test("weighted PolyU top five and HKCC language-inclusive sum are incomparable scales",()=>{
  assert.equal(match("JS3648").score.total,193);
  assert.equal(match("JS3648").score.average,222.8);
  assert.equal(match("JS3569").score.total,157.5);
  assert.equal(match("JS3569").score.average,204.3);
  const extra={zh:"3",en:"3",math:"5**",electives:[["bio","5**"],["chem","5*"],["phy","5*"]]};
  assert.equal(match("JS3648",extra).score.total,298);
  assert.equal(match("8C108-BM",extra).score.total,26);
  assert.equal(match("8C108-BM").score.average,15.18);
  assert.equal(match("JS3648",{electives:[]}).score.total,null);
  assert.equal(match("JS5240").score,null);
});

test("DSE invalid controls are identifiable and HKCC's language-plus-three estimate need not use maths",()=>{
  const invalid=profile({electives:[["bio","4"],["bio","3"],["","4"]],ext:"M2",extGrade:""});
  assert.deepEqual(invalid.invalidFields,["subject-2","subject-3","ext-grade"]);
  const result=match("8C108-BM",{math:"",electives:[["bio","4"],["chem","3"],["phy","2"]]});
  assert.equal(result.score.total,16);
  assert.equal(result.score.historyYear,"2026/27");
  assert.equal(match("JS3648",{math:"",electives:[["bio","4"],["chem","3"],["phy","2"]]}).score.total,null);
});

test("whole catalogue, old intakes, scoped rules and related alternatives",()=>{
  const data=profile();
  const results=rows.map(r=>evaluateDse(r,data));
  assert.equal(results.filter(x=>x.score).length,31);
  for (const r of catalogueRows) {
    const item=evaluateDse(r,data);
    assert.ok(Object.hasOwn(labels,item.status));
    assert.ok(item.conditions.length || item.pending.length);
    if (r.intake || r.archived || r.year==="2026/27" || !r.requirements.length) assert.equal(item.status,"review");
    if (r.code?.startsWith("JS") && r.code!=="JS8507" && !r.archived && !r.intake) {
      assert.ok(jupasRule(r,data.marks),r.code);
      assert.equal(jupasRule({...r,year:"2026/27"},data.marks),undefined);
    }
  }
  const options=alternatives(row("JS4238"),results);
  assert.ok(options.length);
  for (const candidate of options) {
    assert.equal(candidate.status,"pass");
    assert.equal(candidate.row.area,row("JS4238").area);
    assert.notEqual(candidate.row.code,"JS4238");
  }
});
