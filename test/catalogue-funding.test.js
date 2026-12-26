import test from "node:test";
import assert from "node:assert/strict";
import { officialProgrammeRecords, inYear, annexes, interviewStatus } from "../src/programmes.js";
import { catalogueFunding, fundingTypes } from "../src/catalogue-funding.js";

const records = officialProgrammeRecords.filter(row => inYear(row,""));
const byCode = code => catalogueFunding(records.find(record => record.code === code));

test("the current catalogue classifies every entry exactly once", () => {
  const counts = {};
  for (const record of records) {
    const {type,label} = catalogueFunding(record);
    assert.notEqual(type,"unknown",record.institution + " " + record.title);
    assert.equal(label,fundingTypes[type]);
    counts[type] = (counts[type] || 0) + 1;
  }
  assert.equal(Object.values(counts).reduce((a,b)=>a+b),records.length);
  assert.equal(counts.sssdp, records.filter(r=>r.level==="學士" && r.funding==="SSSDP").length + annexes.at(-1).entries.length);
});

test("funding follows the programme, including when a JUPAS record also has an older iPASS link", () => {
  assert.equal(byCode("JS7133").type,"ugc");
  const lingnan = records.filter(row => row.institution === "嶺南大學");
  assert.equal(lingnan.filter(row => catalogueFunding(row).type === "self").length,4);
  assert.equal(byCode("JS9210").type,"self");
  assert.equal(byCode("8C108-BM").type,"self");
  assert.equal(byCode("ST125104").type,"self");
  assert.equal(catalogueFunding({institution:"香港科技大學",level:"學士"}).type,"unknown");
});

test("UGC and other publicly funded places stay separate at both levels", () => {
  assert.equal(byCode("JS3648").type,"ugc");
  assert.equal(byCode("JS8507").type,"ugc");
  assert.equal(byCode("IT114105").type,"public");
  assert.equal(catalogueFunding(records.find(row => row.institution === "香港演藝學院")).type,"public");
});

test("SSSDP has its own filter for both JUPAS degrees and sub-degree routes", () => {
  const subsidised = records.filter(record => catalogueFunding(record).type === "sssdp");
  assert.equal(subsidised.filter(row => row.level === "學士").length,59);
  assert.equal(subsidised.filter(row => row.level === "高級文憑").length,annexes.at(-1).entries.length);
  for (const code of ["JSSU12","HDNMF1"]) {
    assert.equal(byCode(code).type,"sssdp");
    assert.equal(byCode(code).label,"SSSDP");
  }
  assert.equal(byCode("HDNGF1").type,"self");
  assert.equal(byCode("HDNGF1").label,"一般自資");
  const food = records.find(row => row.aliases?.includes("HP819"));
  assert.equal(catalogueFunding(food).type,"sssdp");
  assert.equal(catalogueFunding({...food,fundingSource:null}).type,"unknown");
});

test("funding keywords keep ordinary self-financing and SSSDP results separate", () => {
  for (const {type,label,keywords} of records.map(catalogueFunding)) {
    const text = label + " " + keywords;
    assert.equal(/SSSDP|指定專業／界別/i.test(text),type === "sssdp");
    assert.equal(/自資|self-financing/i.test(text),type === "self");
  }
});
