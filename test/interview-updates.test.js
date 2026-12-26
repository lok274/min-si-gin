import {test} from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,writeFile,rm} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import baseline from "../data/interview-baseline.json" with {type:"json"};
import notices from "../data/interview-updates.json" with {type:"json"};
import {catalogueRows} from "../src/course-library.js";
import {applyNotice} from "../src/interview-notices.js";
import {kinds,formats} from "../src/interview-review.js";
import {hongKongDay} from "../src/interview-calendar.js";
import {watchList,checkSources} from "../scripts/check-interview-sources.mjs";
import {nextRun,update,watch,sleepUntil} from "../scripts/update-interviews.mjs";

test("the initial snapshot matches the entire official URL inventory including retry targets",()=>{
  const targets=new Set(watchList().flatMap(r=>r.urls));
  assert.equal(targets.size,262);
  assert.equal(baseline.sources.length,targets.size);
  assert.deepEqual(new Set(baseline.sources.map(s=>s.url)),targets);
  assert.equal(baseline.sources.filter(s=>s.digest).length,258);
  for(const s of baseline.sources){
    if(s.digest)assert.match(s.digest,/^[a-f0-9]{64}$/);
    assert.equal(s.lastSuccess,s.digest?baseline.checkedOn:null);
  }
});

test("each notice binds to a unique institution, code, title, year and route with an official source",()=>{
  const seen=new Set();
  for(const notice of notices){
    const rows=catalogueRows.filter(r=>["institution","title","code","year","route"].every(k=>(r[k]??"")===notice[k]));
    assert.equal(rows.length,1);
    const row=rows[0];
    assert.ok(!seen.has(row.index));seen.add(row.index);
    assert.equal(row.schedule.note,notice.note);
    assert.equal(row.schedule.kind,notice.kind);
    assert.equal(row.schedule.checkedOn,notice.checkedOn);
    assert.equal(new URL(row.schedule.sources[0][1]).href,notice.source);
    assert.equal(row.schedule.monitor,true);
  }
});

test("reject old, mismatched and ambiguous changes, including inferred exemptions",()=>{
  const n=notices[0];
  const row=catalogueRows.find(r=>r.code===n.code);
  const apply=extra=>applyNotice(row,row.schedule,kinds,formats,{...n,...extra});
  for(const bad of [{year:"2026/27"},{code:n.code+"K"},{route:"JUPAS"},{source:"https://invalid.example/"},
    {checkedOn:"2026-12-01"},{tags:["bogus"]},{kind:"none"},{kind:"missing"},{dates:[{date:"2027-02-29",label:"X"}]},
    {dates:[{date:"2027-05-10",end:"2027-05-09",label:"X"}]}])assert.throws(()=>apply(bad));
  const dates=[{date:"2027-05-10",end:"2027-05-11",label:"測試用日程"}];
  const result=apply({checkedOn:"2027-01-09",kind:"invited",dates});
  assert.equal(result.label,kinds.invited);
  assert.deepEqual(result.dates,dates);
  assert.equal(apply({kind:"none",explicitExemption:true,tags:[],dates:[]}).kind,"none");
});

test("fourteen Hong Kong days, leap years and a resumed local watcher",async()=>{
  assert.equal(nextRun("2026-12-26"),"2027-01-09");
  assert.equal(nextRun("2028-02-16"),"2028-03-01");
  assert.throws(()=>nextRun("2027-02-29"));
  assert.equal(hongKongDay(new Date("2027-01-08T16:00:00Z")),"2027-01-09");
  assert.equal(sleepUntil("2027-01-09",Date.parse("2027-01-09T00:30Z")),1800000);
  const waits=[],logs=[];
  let attempts=0;
  await assert.rejects(watch({run:async()=>{
    if(!attempts++)throw Error("offline");
    return {scanned:true,next:"2099-01-01"};
  },log:s=>logs.push(s),warn:s=>logs.push(s),sleep:async ms=>{
    waits.push(ms);if(waits.length===2)throw Error("stop");
  }}),/stop/);
  assert.deepEqual(waits,[6*3600000,24*3600000]);
  assert.equal(logs[0],"offline");
});

test("no network before day 14, partial success keeps failed baselines, total failure leaves previous data intact",async t=>{
  const dir=await mkdtemp(join(tmpdir(),"ms-interviews-"));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const get=name=>readFile(join(dir,name),"utf8");
  const opts={dir,today:"2027-01-08",check:()=>assert.fail("premature refresh")};
  assert.deepEqual(await update(opts),{scanned:false,next:"2027-01-09"});
  const checked={...opts,today:"2027-01-09",check:args=>checkSources({...args,pause:0,read:async url=>{
    const i=baseline.sources.findIndex(s=>s.url===url);
    if(i%3===0)return {error:"offline"};
    return {http:200,digest:i%3===1?"changed":baseline.sources[i].digest||"initial"};
  }})};
  const result=await update(checked);
  assert.equal(result.next,"2027-01-23");
  assert.equal(result.sources,262);
  assert.ok(result.failed&&result.changed&&result.unchanged);
  const snapshot=await get("latest.json");
  assert.equal(snapshot,await get("history/2027-01-09.json"));
  const saved=JSON.parse(snapshot);
  assert.equal(saved.courses.length,424);
  assert.equal(saved.sources[0].digest,baseline.sources[0].digest);
  assert.equal(saved.sources[0].lastSuccess,baseline.sources[0].lastSuccess);
  assert.ok((await get("report.md")).includes("2027-01-23"));
  assert.match(await get("courses.csv"),/^\ufeff"院校"/);
  assert.equal((await update({...opts,today:"2027-01-22"})).scanned,false);
  await assert.rejects(update({...opts,today:"2027-01-23",check:args=>checkSources({...args,pause:0,read:async()=>({error:"down"})})}),/keeping previous/);
  assert.equal(await get("latest.json"),snapshot);
  await writeFile(join(dir,".running"),"locked",{flag:"wx"});
  await assert.rejects(update(checked),{code:"EEXIST"});
  assert.equal(await get(".running"),"locked");
});
