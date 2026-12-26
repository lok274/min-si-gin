import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { interviewPanel, reviewWarning } from "../src/interview-view.js";
import { checkSources, readSource, watchList } from "../scripts/check-interview-sources.mjs";

const current=catalogueRows.filter(r=>!r.archived && !r.intake);
const find=code=>current.find(r=>r.code===code);

test("the watch list keeps the original 421 courses plus three inconsistent sources",()=>{
  const list=watchList();
  assert.equal(list.length,424);
  assert.equal(list.filter(r=>r.kind==="unknown").length,408);
  assert.equal(list.filter(r=>r.kind==="unknown" && r.year==="2027/28").length,120);
  assert.equal(list.filter(r=>r.kind==="conflict").length,3);
  assert.equal(list.filter(r=>r.kind==="possible").length,13);
  assert.equal(new Set(list.map(r=>r.index)).size,list.length);
  const vtc=list.filter(r=>r.institution==="職業訓練局（VTC）");
  assert.equal(vtc.length,107);
  for (const r of vtc) {
    assert.ok(r.urls.some(url=>url.includes("/"+r.code.toLowerCase()+"-")));
    assert.equal(r.kind,"unknown");
  }
  for (const r of list.filter(r=>r.kind==="possible")){
    assert.ok(r.urls.some(url=>url.startsWith("https://thei.edu.hk/")));
    assert.match(catalogueRows[r.index].schedule.note,/一年級/);
  }
  for (const code of ["ST125206","DS125108"]) assert.equal(find(code).schedule.kind,"unknown");
  assert.match(interviewPanel(find("JS4501"),catalogueRows),/倫理/);
  assert.match(interviewPanel(find("DS125113K"),catalogueRows),/勿套用授課語言/);
  assert.match(interviewPanel(find("IT114105"),catalogueRows),/申請文件/);
});

test("a dated notice and an older catalogue year trigger different warnings",()=>{
  const row=find("CE114303");
  assert.equal(reviewWarning(row,"2027-01-08"),"");
  assert.match(reviewWarning(row,"2027-01-09"),/兩星期/);
  assert.match(reviewWarning(row,"2027-03-01"),/日期已過/);
  assert.match(reviewWarning(row,"2028-09-01"),/學年/);
});

test("HTTP check takes fingerprints, excludes executable content and refuses cross-domain redirects",async()=>{
  const url="https://www.vtc.edu.hk/admission/";
  const read=html=>readSource(url,async()=>new Response(html));
  const notice="公開課程入學申請內容".repeat(12);
  const a=await read(notice+"<script>面試</script>");
  const b=await read(notice+"<script>123</script>");
  assert.equal(a.digest,b.digest);
  assert.equal(a.excerpt,"");
  const c=await read(notice+" 面試時間");
  assert.notEqual(a.digest,c.digest);
  assert.equal(c.excerpt,"面試");
  assert.equal((await read("tiny")).error,"unreadable-page");
  assert.equal((await readSource(url,async()=>new Response("",{status:403}))).error,"HTTP 403");
  const redirect=await readSource(url,async()=>Response.redirect("https://example.com"));
  assert.equal(redirect.error,"redirect-review");
});

test("a failed or skipped check never erases a baseline or changes the interview requirement",async()=>{
  const row=find("JS2940");
  const rows=[row,{...row,index:8888}];
  const run=(baseline,read,extra={})=>checkSources({baseline,rows,read,pause:0,...extra});
  const first=await run(null,async()=>({digest:"one",http:200}),{checkedOn:"2026-12-26"});
  assert.equal(first.summary.initial,2);
  const offline=await run(first,()=>assert.fail(),{offline:true});
  assert.equal(offline.summary.skipped,2);
  const next=await run(offline,async url=>url===first.sources[0].url?{error:"timeout"}:{digest:"two",http:200},{checkedOn:"2027-01-09"});
  assert.equal(next.summary.failed,1);
  assert.equal(next.summary.changed,1);
  assert.equal(next.sources[0].lastSuccess,"2026-12-26");
  assert.equal(next.sources[0].digest,"one");
  assert.equal(next.courses[0].status,"changed");
  assert.equal(next.courses[0].failed.length,1);
  assert.equal(next.courses[0].kind,"conflict");
  const later=await run(next,async url=>({digest:url===first.sources[0].url?"one":"two",http:200}));
  assert.equal(later.summary.unchanged,2);
  assert.equal(row.schedule.kind,"conflict");
  await assert.rejects(run({version:2},()=>assert.fail()),/baseline/);
});
