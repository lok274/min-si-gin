import test from "node:test";
import assert from "node:assert/strict";
import { newPlan, newJunior, toggleSubject, switchExtension, setBlock,
  schoolWarnings, comparePlans } from "../src/junior-plan.js";

function choose(...ids) {
  const plan = newPlan();
  for (const id of ids) toggleSubject(plan, id);
  return plan;
}

test("adding, replacing and removing an elective preserves the other choices and their blocks", () => {
  const [first, reserve] = newJunior().plans;
  assert.match(toggleSubject(first, "bio"), /已加入生物/);
  toggleSubject(first, "apl");
  toggleSubject(first, "lang");
  setBlock(first, "bio", "1");
  setBlock(first, "apl", "other");
  const full = structuredClone(first);
  assert.match(toggleSubject(first, "art"), /最多.*三科/);
  assert.deepEqual(first, full);
  assert.match(toggleSubject(first, "bio"), /已移除生物/);
  assert.deepEqual(first, {ids:["apl", "lang"], ext:"", blocks:{apl:"other"}});
  toggleSubject(first, "bio");
  assert.deepEqual(first.ids, ["apl", "lang", "bio"]);
  assert.equal(Object.hasOwn(first.blocks, "bio"), false);
  assert.deepEqual(reserve, newPlan());
});

test("Technology and Living options are mutually exclusive within each plan in either order", () => {
  for (const [one, other] of [["food", "living"], ["living", "food"]]) {
    const first = choose(one), reserve = choose(other);
    setBlock(first, one, "1");
    assert.match(toggleSubject(first, other), /科技與生活只算一科/);
    assert.deepEqual(first, {ids:[one], ext:"", blocks:{[one]:"1"}});
    assert.deepEqual(reserve.ids, [other]);
    toggleSubject(first, one);
    toggleSubject(first, other);
    assert.deepEqual(first, reserve);
  }
});

test("one extension can accompany three electives and changing it removes only the stale block", () => {
  const plan = choose("bio", "chem", "phy");
  setBlock(plan, "bio", "2");
  switchExtension(plan, "M1");
  setBlock(plan, "M1", "2");
  switchExtension(plan, "M1");
  assert.match(schoolWarnings(plan).join(" "), /生物、M1同在第 2 欄/);
  switchExtension(plan, "M2");
  assert.deepEqual(plan, {ids:["bio", "chem", "phy"], ext:"M2", blocks:{bio:"2"}});
  assert.throws(() => setBlock(plan, "M1", "6"));
  setBlock(plan, "M2", "closed");
  assert.match(schoolWarnings(plan).join(" "), /M2.*未開辦/);
  switchExtension(plan, "");
  assert.equal(plan.ext, "");
  assert.deepEqual(plan.blocks, {bio:"2"});
  assert.doesNotMatch(schoolWarnings(plan).join(" "), /M[12]/);
});

test("unselected subjects, invalid blocks, unknown IDs and inherited properties cannot mutate a plan", () => {
  const plan = choose("music");
  switchExtension(plan, "M1");
  setBlock(plan, "music", "6");
  const before = structuredClone(plan);
  for (const key of ["__proto__", "constructor", "unknown"]) {
    assert.throws(() => toggleSubject(plan, key));
    assert.throws(() => switchExtension(plan, key));
    assert.throws(() => setBlock(plan, "music", key));
  }
  assert.throws(() => toggleSubject(plan, "M2"));
  assert.throws(() => switchExtension(plan, "music"));
  for (const id of ["", "art", "M2"]) assert.throws(() => setBlock(plan, id, "1"));
  for (const block of ["0", "7", null]) assert.throws(() => setBlock(plan, "music", block));
  assert.deepEqual(plan, before);
});

test("block checks distinguish an empty plan, a single elective and unchecked timetables", () => {
  const plan = newPlan();
  assert.deepEqual(schoolWarnings(plan), []);
  switchExtension(plan, "M2");
  toggleSubject(plan, "phy");
  assert.match(schoolWarnings(plan).join(" "), /探索其他選修/);
  setBlock(plan, "M2", "other");
  setBlock(plan, "phy", "1");
  assert.equal(schoolWarnings(plan).length, 1);
  toggleSubject(plan, "ict");
  assert.match(schoolWarnings(plan).join(" "), /未核對選科欄/);
  setBlock(plan, "ict", "2");
  assert.deepEqual(schoolWarnings(plan), []);
  setBlock(plan, "ict", "");
  assert.ok(!Object.hasOwn(plan.blocks, "ict"));
  assert.match(schoolWarnings(plan).join(" "), /未核對選科欄/);
});

test("same-column warnings group all conflicts and disappear when each conflict is resolved", () => {
  const plan = choose("bio", "chem", "art");
  switchExtension(plan, "M1");
  for (let column = 1; column <= 6; column++) {
    for (const id of [...plan.ids, plan.ext]) setBlock(plan, id, String(column));
    const warnings = schoolWarnings(plan);
    assert.equal(warnings.length, 1);
    assert.ok(warnings[0].includes("生物、化學、視覺藝術、M1同在第 " + column + " 欄"));
  }
  setBlock(plan, "bio", "2");
  setBlock(plan, "chem", "2");
  const warnings = schoolWarnings(plan);
  assert.equal(warnings.length, 2);
  assert.match(warnings.join(" "), /生物、化學同在第 2 欄/);
  assert.match(warnings.join(" "), /視覺藝術、M1同在第 6 欄/);
  setBlock(plan, "chem", "other");
  setBlock(plan, "M1", "other");
  assert.deepEqual(schoolWarnings(plan), []);
});

test("closed subjects get separate warnings and independent arrangements never count as collisions", () => {
  const plan = choose("lang", "apl", "geog");
  setBlock(plan, "lang", "closed");
  setBlock(plan, "apl", "closed");
  setBlock(plan, "geog", "other");
  const warnings = schoolWarnings(plan);
  assert.equal(warnings.length, 2);
  assert.match(warnings.join(" "), /其他語言.*未開辦/);
  assert.match(warnings.join(" "), /應用學習.*未開辦/);
  assert.doesNotMatch(warnings.join(" "), /同在|未核對/);
  setBlock(plan, "lang", "other");
  setBlock(plan, "apl", "other");
  assert.deepEqual(schoolWarnings(plan), []);
});

test("comparison requires two plans, ignores order and school blocks, and includes extension differences", () => {
  const first = choose("bio", "chem"), reserve = choose("chem", "bio");
  assert.equal(comparePlans([first, newPlan()]), null);
  assert.equal(comparePlans([newPlan(), reserve]), null);
  setBlock(first, "chem", "2");
  setBlock(reserve, "chem", "3");
  switchExtension(first, "M1");
  switchExtension(reserve, "M1");
  assert.deepEqual(comparePlans([first, reserve]), {
    common:["bio", "chem", "M1"], onlyFirst:[], onlySecond:[]
  });
  toggleSubject(first, "chem");
  toggleSubject(reserve, "art");
  switchExtension(reserve, "M2");
  const snapshot = structuredClone([first, reserve]);
  assert.deepEqual(comparePlans([first, reserve]), {
    common:["bio"], onlyFirst:["M1"], onlySecond:["chem", "art", "M2"]
  });
  assert.deepEqual([first, reserve], snapshot);
  assert.deepEqual(comparePlans([choose("art"), choose("ict")]), {
    common:[], onlyFirst:["art"], onlySecond:["ict"]
  });
});

test("a fresh junior session discards both combinations, queries, grade, checklist and school blocks without device storage", t => {
  const accesses = [];
  for (const key of ["localStorage", "sessionStorage", "window"]) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {configurable:true, get() { accesses.push(key); }});
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  const initial = structuredClone(newJunior());
  const previous = newJunior();
  Object.assign(previous, {step:"compare", grade:1, search:"示例", area:"工程",
    group:"科學教育", courseQuery:"物理", target:"JS5240"});
  previous.checks.push(0, 2);
  for (const plan of previous.plans) {
    toggleSubject(plan, "phy");
    setBlock(plan, "phy", "closed");
    switchExtension(plan, "M2");
    setBlock(plan, "M2", "other");
  }
  const fresh = newJunior();
  assert.deepEqual(fresh, initial);
  assert.deepEqual(fresh.plans, [newPlan(), newPlan()]);
  assert.deepEqual(fresh.checks, []);
  assert.equal(comparePlans(fresh.plans), null);
  assert.deepEqual(accesses, []);
});
