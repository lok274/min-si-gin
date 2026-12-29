import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { inYear } from "../src/programmes.js";
import {
  parseCatalogueQuery, matchesQuery, matchesInterview, interviewFilters, compatibleFilters, searchYears, groupQueryNote, queryIssue
} from "../src/catalogue-search.js";

function results(text) {
  const query = parseCatalogueQuery(text);
  return catalogueRows.filter(row => inYear(row,query.year) && matchesQuery(row,query));
}

test("school aliases match the actual institution and exclude its colleges", () => {
  for (const [name, ...aliases] of [
    ["香港大學","港大","HKU","The University of Hong Kong"],
    ["香港中文大學","中大","中文大學","CUHK"], ["香港理工大學","理大","理工大學","PolyU"],
    ["香港教育大學","教大","EdUHK"], ["香港科技大學","科大","HKUST"],
    ["香港浸會大學","浸大","HKBU"], ["香港城市大學","城大","CityU"],
    ["嶺南大學","嶺大","LU"], ["香港都會大學","都大","HKMU"],
    ["香港大學附屬學院","HKU SPACE CC","港大附屬學院"],
    ["香港理工大學專業進修學院","PolyU SPEED"],
    ["理大香港專上學院（HKCC）","HKCC","理大香港專上學院"],
    ["香港大學專業進修學院","HKU SPACE"]
  ]) {
    const expected = catalogueRows.filter(row => inYear(row,"") && row.institution === name);
    assert.ok(expected.length,name);
    for (const query of [name,...aliases]) assert.deepEqual(results(query),expected,query);
  }
  assert.deepEqual(results("理大護理"),results("pOLyU  Nursing"));
  assert.deepEqual(results("理大 護理").map(row => row.code).sort(),["JS3337","JS3648"]);
  assert.equal(results("ＪＳ－３６４８")[0].code,"JS3648");
  assert.equal(results("JS 3648")[0].code,"JS3648");
  assert.equal(parseCatalogueQuery("JS2026").year,"");
  assert.equal(parseCatalogueQuery("JS 2026").year,"");
  assert.equal(results("HKUFOO").length,0);
});

test("short abbreviations avoid unrelated substrings and complete catalogue terms still match", () => {
  const unrelated = {searchText:"creative training"};
  for (const term of ["IVE","AI"]) assert.equal(matchesQuery(unrelated,parseCatalogueQuery(term)),false);
  assert.ok(results("IT").some(row => row.code === "IT114105"));
  for (const row of catalogueRows) {
    for (const text of [row.code,row.title,row.englishTitle,row.institution,row.subject]) {
      if (text) assert.ok(matchesQuery(row,parseCatalogueQuery(text)),text);
    }
  }
});

test("VTC provider searches retain its 112 existing programmes without inventing campus assignments",()=>{
  const expected=catalogueRows.filter(r=>inYear(r,"")&&r.institution==="職業訓練局（VTC）");
  assert.equal(expected.length,112);
  for(const q of ["VTC 課程","VTC課程","職訓局課程","VTC courses","VTC HD","VTC高級文憑課程","職業訓練局（VTC） 課程","VTC 2027/28"])
    assert.deepEqual(results(q),expected,q);
  for(const q of ["IVE","香港專業教育學院","HKDI","香港知專設計學院"]){
    assert.deepEqual(results(q),expected,q);
    assert.match(groupQueryNote(parseCatalogueQuery(q)),/VTC.*未逐項分拆/);
  }
  assert.ok(results("HKDI 設計").length>0);
  assert.ok(results("THEi").every(r=>r.institution==="香港高等教育科技學院"));
  assert.ok(!groupQueryNote(parseCatalogueQuery("VTC")));
  assert.equal(results("VTC 2026/27").length,0);
  assert.match(queryIssue(parseCatalogueQuery("VTC 2027/28 2026/27")),/一個學年/);
  assert.match(queryIssue(parseCatalogueQuery("VTC 2027/28"),"2026/27"),/不一致/);
});

test("year text includes archived records and respects funding and unknown years", () => {
  assert.ok(searchYears.includes("2026/27"));
  const expected = catalogueRows.filter(row => row.year === "2026/27" && row.fundingInfo.type === "sssdp");
  assert.ok(expected.some(row => row.archived));
  assert.deepEqual(results("SSSDP2026/27"),expected);
  for (const year of ["2026/27","2026/2027","2026–27學年","26-27","2026","２０２６／２７"]) {
    assert.deepEqual(results("SSSDP " + year),expected,year);
  }
  assert.deepEqual(results("學年待核實"),catalogueRows.filter(row => !row.year));
  assert.equal(parseCatalogueQuery("HKU 2027/28 UGC").withoutYear,"HKU UGC");
  assert.equal(results("2027/28 2026/27").length,0);
  assert.equal(results("2018/19").length,0);
  for (const [word,type] of [["教資會","ugc"],["一般自資","self"],["其他公帑資助","public"]]) {
    assert.deepEqual(results(word),catalogueRows.filter(row => inYear(row,"") && row.fundingInfo.type === type));
  }
});

test("interview filtering uses admissions labels exclusively, including unverified entries", () => {
  assert.deepEqual(results("小組面試"),catalogueRows.filter(r=>inYear(r,"") && r.schedule.tags.includes("group")));
  assert.ok(results("無面試").some(row => row.code === "JS1012"));
  assert.equal(results("模擬小組").length,0);
  for (const [key,label] of Object.entries(interviewFilters)) {
    const expected = catalogueRows.filter(row => inYear(row,"") && (row.schedule.kind === key || row.schedule.tags.includes(key)));
    assert.ok(expected.length,key);
    assert.deepEqual(results(label),expected,label);
    assert.ok(expected.every(row => matchesInterview(row,key)),key);
  }
  assert.ok(catalogueRows.every(row => row.intake ? row.interviewLabel===row.intake.label : Object.hasOwn(interviewFilters,row.schedule.kind)));
});

test("year changes retain the largest mutually compatible subset of all five filters", () => {
  const selected = {funding:"sssdp",institution:"聖方濟各大學",subject:"subject:護理及助產",level:"學士"};
  assert.deepEqual(compatibleFilters(catalogueRows,selected,"2026/27"),{...selected,level:""});
  const group = {institution:"香港理工大學",subject:"area:醫療及健康",interview:"group",funding:"ugc",level:"學士"};
  assert.deepEqual(compatibleFilters(catalogueRows,group,"2027/28"),group);
});
