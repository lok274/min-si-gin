import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows,courseLibrary} from "../src/course-library.js";
import {annexes,assembleProgrammes,catalogueCoverage,inYear,officialProgrammeRecords} from "../src/programmes.js";
import {snapshot} from "../src/programme-source.js";
import {courseId} from "../src/history.js";

const latest = catalogueRows.filter(row=>inYear(row,""));
const byYear = year => catalogueRows.filter(row=>inYear(row,year));
test("annual listings reproduce both lists, including provider, exact title and authority",()=>{
  for (const {year,entries,url} of annexes) {
    const rows = byYear(year).filter(r=>r.fundingInfo.type==="sssdp" && r.level==="高級文憑");
    assert.deepEqual(rows.map(row=>[row.institution,row.title]).sort(),entries.slice().sort());
    assert.ok(rows.every(row=>row.sources.some(link=>link[1]===url)));
  }
  const first = annexes[0];
  assert.throws(()=>assembleProgrammes(snapshot,[{...first, entries:[...first.entries, first.entries[0]]}]),/重複資助/);
  assert.throws(()=>assembleProgrammes([],annexes),/找不到/);
});

test("original sources, conditional transfers and earlier self-financed versions remain traceable",()=>{
  const merged = latest.filter(row=>row.fundingNote?.includes("只計一次"));
  assert.equal(merged.length,7);
  assert.ok(merged.every(row=>row.extraLinks.length && row.sources.length>=3));
  const changes=byYear("changes");
  assert.equal(changes.length,27);
  assert.equal(latest.length+changes.length,snapshot.length-merged.length);
  assert.ok(changes.every(r=>!r.archived && !latest.includes(r)));
  const prior = catalogueRows.filter(r=>r.series && r.archived && r.fundingInfo.type==="self");
  assert.equal(prior.length,3);
  for (const item of prior) {
    const now = latest.find(r=>r.series===item.series);
    assert.equal(now.year,"2027/28");
    assert.equal(now.fundingInfo.type,"sssdp");
    // Subsidy-only rows stay empty. The UI may only add independently sourced admission data.
    const raw=officialProgrammeRecords.find(r=>r.series===item.series && !r.archived);
    assert.equal(raw.requirements.length,0);
    assert.equal(now.requirements.length,now.review?.requirements?.length ?? 0);
    assert.ok(now.review.reviewed && now.review.sources.length);
  }
  assert.equal(latest.filter(r=>r.fundingNote?.includes("須獲評審批准")).length,2);
  assert.equal(latest.find(r=>r.aliases?.includes("HP819")).fundingInfo.type,"sssdp");
  assert.ok(latest.find(r=>r.title.startsWith("土木工程及可持續發展")).aliases.includes("工程學高級文憑（土木工程）"));
  assert.equal(latest.find(r=>r.title.includes("航空及機場營運／")).subject,"款待、旅遊及活動管理");
});

test("the student view preserves dates, undated states, interview notices and distinct local IDs",()=>{
  const years = [...annexes.map(list=>list.year),"unknown"];
  assert.equal(years.flatMap(byYear).length,catalogueRows.length);
  assert.equal(new Set(catalogueRows.map(courseId)).size,catalogueRows.length);
  for(const year of years) {
    assert.equal(byYear(year).length,officialProgrammeRecords.filter(row=>inYear(row,year)).length);
  }
  assert.equal(latest.filter(row=>row.interviewLabel.includes("無面試")).length,109);
  assert.equal(latest.filter(row=>row.route.includes("JUPAS") && row.schedule.kind==="none").length,107);
  assert.match(latest.find(r=>r.code==="JS1012").interviewLabel,/僅供模擬/);
  assert.equal(byYear("unknown").filter(r=>["8C111-PSY","8C108-BM"].includes(r.code)).length,2);
});

test("official links use HTTPS and duplicate links on one card are removed",()=>{
  for(const row of catalogueRows) {
    const urls=row.sources.map(([,url])=>url);
    assert.ok(urls.length);
    assert.equal(urls.length,new Set(urls).size,row.title);
    for(const url of urls) assert.equal(new URL(url).protocol,"https:");
  }
  for(const entry of [...catalogueCoverage,...courseLibrary.flatMap(c=>c.publicExamples??[])]) {
    assert.equal(new URL(entry.url).protocol,"https:");
  }
});

test("the 39 priority rows distinguish current entry requirements from unconfirmed annual data",()=>{
  const selected=catalogueRows.filter(r=>r.review);
  assert.equal(selected.length,39);
  for(const row of selected) {
    assert.equal(row.year,"2027/28");
    assert.ok(!row.archived && row.review.reviewed==="2026-12-26");
    assert.ok(row.review.sources.every(([,url])=>row.sources.some(([,v])=>v===url)));
    if (!row.review.requirements) {
      assert.equal(row.requirements.length,0);
      const expected=row.code==="HDNMF1" ? "none" :
        row.institution.includes("保良局") ? "possible" : "unknown";
      assert.equal(row.schedule.kind,expected);
    }
  }
  assert.equal(selected.filter(r=>r.interviewLabel==="須面試").length,6);
  assert.equal(selected.filter(r=>r.interviewLabel==="按甄選邀請面試").length,9);
  assert.equal(selected.filter(r=>r.requirements.length).length,15);
  assert.equal(selected.filter(r=>r.requirements.flat().join("").includes("數學必修")).length,1);
  assert.match(selected.find(r=>r.title==="護理學高級文憑").review.note,/廣東話/);
  assert.doesNotMatch(selected.find(r=>r.title==="健康科學高級文憑").review.note,/廣東話/);
  assert.equal(selected.find(r=>r.title==="醫療及保健產品管理高級文憑").review.sources.length,3);
  assert.ok(selected.find(r=>r.title.startsWith("社會工作 ")).review.note.includes("副學士"));
});
