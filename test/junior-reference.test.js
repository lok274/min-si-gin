import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { jupasRule } from "../src/dse-rules.js";
import { subjects } from "../src/dse.js";
import { referenceFor } from "../src/junior-reference.js";

const row = code => catalogueRows.find(r => !r.archived && !r.intake && r.code === code);
const check = (code, ids, ext) => referenceFor(row(code), ids, ext);
const conditional = ["JS1202", "JS4238", "JS4468", "JS4502", "JS4824", "JS6365"];

test("only active, sourced 2027/28 JUPAS rules are shown, using the matching course URL", () => {
  const course = row("JS5240");
  for (const change of [
    {archived: true}, {intake: "suspended"}, {year: "2026/27"}, {route: "非聯招（Non-JUPAS）"},
    {institution: "香港大學"}, {requirements: []}, {sources: undefined}, {sources: []},
    {sources: row("JS3648").sources}, {sources: [["X", "https://www.jupas.edu.hk.example/tc/programme/hkust/JS5240/"]]},
    {sources: [["X", "https://www.jupas.edu.hk/tc/programme/hkust/JS5240/?next=foo"]]}
  ]) assert.equal(referenceFor({...course, ...change}, ["ict", "art"]), null);
  assert.equal(referenceFor(null), null);
  assert.equal(check("JS8507"), null);
  assert.equal(check("IT114105"), null);
  // This course lists an institutional page first and JUPAS second.
  assert.equal(check("JS3648").url, "https://www.jupas.edu.hk/tc/programme/polyu/JS3648/");
});

test("requirements and sources are fixed for comparison and display every specified choice", () => {
  const totals = {open: 0, fixed: 0, conditional: 0};
  for (const course of catalogueRows) {
    const item = referenceFor(course);
    const rule = jupasRule(course, {});
    if (course.archived || course.intake || !rule) {
      assert.equal(item, null, course.code);
      continue;
    }
    const changed = referenceFor(course, ["bio", "art"], "M1");
    assert.equal(changed.requirement, item.requirement);
    assert.equal(changed.url, item.url);
    assert.ok(course.sources.some(([, link]) => link === item.url && link.endsWith("/" + course.code + "/")));
    assert.match(item.requirement, /M1／M2/);
    assert.doesNotMatch(item.requirement, /undefined|null|NaN/);
    for (const slot of rule.slots) {
      if (slot === "*") continue;
      for (const key of slot.split(" ")) {
        if (key !== "M") assert.ok(item.requirement.includes(subjects[key]), course.code + " " + key);
      }
    }
    assert.match(item.explanation, /尚未選科/);
    assert.match(changed.explanation, /不能判斷入學資格/);
    if (conditional.includes(course.code)) {
      totals.conditional++;
      assert.equal(changed.status, "review");
      assert.equal(item.status, "review");
    } else if (rule.slots.every(slot => slot === "*")) {
      totals.open++;
      assert.equal(changed.status, "open");
      assert.equal(item.status, "open");
      assert.ok(item.requirement.includes("任選 " + rule.slots.length + " 科"));
    } else {
      totals.fixed++;
      assert.equal(item.status, "review");
      assert.ok(["covered", "missing"].includes(changed.status));
    }
  }
  assert.deepEqual(totals, {open: 326, fixed: 99, conditional: 6});
});

test("named and free slots must use distinct subjects and both Technology and Living options count once", () => {
  const course = "JS5240";
  assert.match(check(course).requirement, /生物、化學、物理、資訊及通訊科技中選 1 科，另選 1 科/);
  assert.equal(check(course, ["ict", "ict"]).status, "missing");
  assert.match(check(course, ["ict"]).explanation, /另選 1 科/);
  assert.match(check(course, ["art", "econ"]).explanation, /生物、化學、物理、資訊及通訊科技/);
  assert.equal(check(course, ["art", "econ", "ict"]).status, "covered");
  assert.equal(check(course, ["ict", "art"]).status, "covered");
  assert.equal(check("JS6602", ["food", "living"]).status, "missing");
  assert.equal(check("JS6602", ["living", "food"]).status, "missing");
  assert.match(check("JS6602", ["living", "food"]).explanation, /只計 1 科/);
  assert.equal(check("JS6602", ["living", "art"]).status, "covered");
});

test("extension modules count only once and only in permitted slots", () => {
  for (const ext of ["M1", "M2"]) {
    assert.equal(check("JS5240", ["ict"], ext).status, "covered");
    assert.equal(check("JS5240", ["art"], ext).status, "missing");
    assert.equal(check("JS4501", ["bio"], ext).status, "missing");
    assert.match(check("JS4501").requirement, /不計 M1／M2/);
    assert.equal(check("JS4361", [], ext).status, "missing");
    assert.equal(check("JS4361", ["art"], ext).status, "covered");
    assert.match(check("JS4361", ["bio", "art"]).explanation, /還需選 M1 或 M2/);
    assert.equal(check("JSSV10", [], ext).status, "covered");
    assert.equal(check("JSST08", [], ext).status, "missing");
    assert.equal(check("JSST08", ["phy"]).status, "covered");
  }
  assert.equal(check("JS4361", ["art"], "M3").status, "missing");
});

test("two required choices can share an option list, name two distinct subjects, or use different groups", () => {
  assert.match(check("JS1200").requirement, /生物、化學、經濟、物理、M1／M2中選 2 科/);
  assert.equal(check("JS1200", ["econ", "art"]).status, "missing");
  assert.equal(check("JS1200", ["econ", "chem"]).status, "covered");
  assert.equal(check("JS1200", ["econ"], "M1").status, "covered");
  assert.match(check("JS1200", ["art"]).explanation, /還需選 2 科/);
  assert.equal(check("JS1801", ["chem", "bio"]).status, "covered");
  assert.match(check("JS1801", ["chem", "art"], "M2").explanation, /還需選生物/);
  assert.equal(check("JS4682", ["food"], "M2").status, "covered");
  assert.equal(check("JS4682", ["living"], "M2").status, "missing");
  assert.equal(check("JS4690", ["phy", "ict"]).status, "covered");
  assert.equal(check("JS4690", ["ict", "econ"]).status, "missing");
});

test("applied learning, other languages, unknown IDs and duplicate extensions cannot fill free slots", () => {
  for (const id of ["apl", "lang", "unknown", "__proto__", "M1", "M2"]) {
    assert.equal(check("JS5240", ["bio", id]).status, "missing");
    assert.equal(check("JS4361", [id], "M2").status, "missing");
  }
  assert.equal(check("JS5240", ["apl", "lang"]).status, "review");
  assert.match(check("JS5240", ["apl", "lang"]).explanation, /不計應用學習及其他語言/);
  assert.equal(check("JS3648", ["apl", "lang", "art"]).status, "open");
  assert.match(check("JS3648", ["apl", "lang", "art"]).explanation, /另選 1 科/);
  assert.match(check("JS3648", ["art"], "M2").explanation, /已選齊/);
  assert.match(check("JSSA01", [], "M2").explanation, /另選 1 科/);
});

test("conditional rules show both mathematics branches without inferring a grade or eligibility", () => {
  const chemistry = check("JS1202", ["chem"], "M2");
  assert.match(chemistry.requirement, /第 3 級或以上.*化學.*另選 1 科.*第 2 級.*化學.*生物.*企業、會計與財務概論.*設計與應用科技.*資訊及通訊科技.*物理/);
  assert.match(chemistry.explanation, /第 3 級或以上時，已選齊.*第 2 級時，還需/);
  assert.match(check("JS1202", ["phy", "chem"]).explanation, /第 2 級時，已選齊/);
  assert.match(check("JS4238", ["chem", "bio"]).explanation, /還須選 M1 或 M2/);
  assert.doesNotMatch(check("JS4238", ["chem"], "M1").explanation, /還須選/);
  assert.match(check("JS4238").requirement, /第 3 或 4 級.*M1 或 M2 達第 5 級/);
  assert.match(check("JS6365").requirement, /向港大確認/);
  assert.match(check("JS4468").requirement, /個別考慮/);
  assert.match(check("JS4502").requirement, /六科總分/);
  assert.match(check("JS4824").requirement, /雙學位/);
  for (const code of conditional) {
    for (const choices of [[], ["art"], ["chem", "bio", "ict"]]) {
      const item = check(code, choices, "M2");
      assert.equal(item.status, "review");
      assert.match(item.explanation, /條件須核實/);
    }
  }
});
