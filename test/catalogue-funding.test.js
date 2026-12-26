import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalogueFunding } from "../src/catalogue-funding.js";

// Read the embedded catalogue as JSON without executing the browser app.
const source = readFileSync(new URL("../src/main.js",import.meta.url),"utf8");
const records = JSON.parse(source.match(/^const officialProgrammeRecords = (.+);$/m)[1]);
const byCode = code => catalogueFunding(records.find(record => record.code === code));

test("the current catalogue classifies every entry exactly once", () => {
  const counts = {};
  for (const record of records) {
    const {type} = catalogueFunding(record);
    assert.notEqual(type,"unknown",record.institution + " " + record.title);
    counts[type] = (counts[type] || 0) + 1;
  }
  assert.deepEqual(counts,{ugc:345,self:545,public:118});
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

test("SSSDP is searchable within self-financing, including merged diploma records", () => {
  for (const code of ["JSSU12","HDNMF1"]) {
    assert.equal(byCode(code).type,"self");
    assert.match(byCode(code).label,/SSSDP/);
  }
  assert.doesNotMatch(byCode("HDNGF1").label,/SSSDP/);
  const food = records.find(row => row.title === "食品科學及安全高級文憑");
  assert.match(catalogueFunding(food).label,/SSSDP/);
  assert.doesNotMatch(catalogueFunding({...food,institution:"另一間院校"}).label,/SSSDP/);
});
