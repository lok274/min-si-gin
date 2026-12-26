import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { inYear } from "../src/programmes.js";
import { parseCatalogueQuery, matchesQuery, groupSearch } from "../src/catalogue-search.js";

function rows(text) {
  const query = parseCatalogueQuery(text);
  return catalogueRows.filter(row=>inYear(row,query.year) && matchesQuery(row,query));
}
const codes = text => rows(text).map(row=>row.code).sort();

test("joined institution aliases support English and Chinese without mixing up colleges or years", () => {
  for (const text of ["PolyU護理","ＰｏｌｙＵ護理","Poly U護理","理大Nursing"]) {
    assert.deepEqual(codes(text),["JS3337","JS3648"],text);
  }
  assert.deepEqual(rows("HKU SPACE CC商業"),rows("HKU SPACE CC 商業"));
  assert.deepEqual(rows("HKU社工2027/28"),rows("港大 社會工作 2027/28"));
  assert.deepEqual(rows("SSSDP護理2026/27"),rows("SSSDP 護理 2026/27"));
  assert.deepEqual(rows("PolyUFOO護理"),[]);
});

test("informal subject names match actual programme names and respect exclusions", () => {
  assert.deepEqual(codes("港大 社工"),["JS6731"]);
  assert.deepEqual(codes("中大醫科"),["JS4501","JS4502"]);
  assert.deepEqual(codes("CUHK醫科"),codes("中大 內外全科"));
  assert.deepEqual(codes("醫科"),["JS4501","JS4502","JS6456","JS6626"]);
  assert.ok(!codes("社工").includes("JS1120"));
  assert.ok(!codes("社工").includes("JS6717"));
  assert.ok(codes("社工").includes("JS1113"));
});

test("group discussion search distinguishes official interview information from optional practice", () => {
  for (const text of ["小組討論","小組面試","group discussion","group interview"]) {
    const matches=rows(text);
    assert.equal(matches.length,42);
    assert.ok(matches.every(row => row.schedule.tags.includes("group")));
    for (const code of ["JS3648","JS8507","JS8003","JS1005"]) assert.ok(matches.some(row=>row.code===code));
  }
  const practice = groupSearch("中大小組討論 2027/28",true);
  assert.deepEqual(rows(practice),rows("中大 2027/28"));
  assert.deepEqual(rows(groupSearch(practice,false)),[]);
  assert.deepEqual(rows("練習小組討論"),catalogueRows.filter(row=>inYear(row,"")));
  assert.deepEqual(rows("練習小組討論 面試待核實"),rows("面試待核實"));
  assert.deepEqual(rows("無面試 小組討論"),[]);
  assert.deepEqual(rows("PolyU小組討論"),rows("小組討論").filter(r=>r.institution==="香港理工大學"));
  assert.ok(codes("PolyU小組討論").includes("JS3648"));
});
