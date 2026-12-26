import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows as rows, courseLibrary } from "../src/course-library.js";
import { inYear } from "../src/programmes.js";
import { matchesInterview, matchesQuery, parseCatalogueQuery } from "../src/catalogue-search.js";
import { hongKongDay, reminder, timeline } from "../src/interview-calendar.js";
import { interviewPanel } from "../src/interview-view.js";
import { formats, checkedOn } from "../src/interview-review.js";
import { prepareLesson } from "../src/short-practice.js";
import { jupasDetails } from "../src/interview-jupas.js";
import { directDetails } from "../src/interview-direct.js";

const current=rows.filter(r=>inYear(r,""));
const find=code=>rows.find(r=>r.code===code && !r.archived);
const search=text=>{
  const query=parseCatalogueQuery(text);
  return rows.filter(r=>inYear(r,query.year) && matchesQuery(r,query));
};
const now=new Date("2026-12-26T10:00:00Z");

test("all entries have a traceable assessment including uncertain and archived courses",()=>{
  assert.equal(rows.length,1036);
  assert.equal(current.length,974);
  assert.equal(new Set(current.map(r=>r.institution)).size,37);
  assert.equal(current.filter(r=>r.year==="2027/28").length,599);
  for(const r of rows){
    const s=r.schedule;
    assert.ok(s.note && s.label && s.sources.length);
    assert.equal(courseLibrary[r.index].interview,s.note);
    assert.equal(s.checkedOn,r.archived?null:checkedOn);
    for(const [name,url] of s.sources) {
      assert.ok(name && new URL(url).protocol==="https:" && !/\s/.test(url),url);
      assert.ok(r.sources.some(([,link])=>link===url));
    }
    for(const tag of s.tags) assert.ok(Object.hasOwn(formats,tag));
    if(r.archived || r.intake || s.kind==="none") assert.equal(s.dates.length,0);
    if(!r.archived && !r.intake && r.year==="2026/27") assert.equal(s.kind,"unknown");
  }
});

test("three inconsistent sources stay out of the no-interview filter",()=>{
  const conflicts=search("官方資料有差異");
  assert.deepEqual(conflicts.map(r=>r.code).sort(),["JS1102","JS2940","JS2950"]);
  for(const r of conflicts){
    assert.ok(!matchesInterview(r,"none"));
    const urls=r.schedule.sources.map(([,u])=>new URL(u).hostname);
    assert.ok(urls.includes("www.jupas.edu.hk") && new Set(urls).size>=2);
    assert.equal(jupasDetails({...r,year:"2026/27"}),undefined);
    assert.equal(directDetails(r),undefined);
  }
  assert.match(find("JS2940").schedule.note,/7 月底/);
  assert.ok(search("作品集").includes(find("JS2950")));
  assert.deepEqual(current.filter(r=>r.route.includes("JUPAS")&&matchesInterview(r,"required"))
    .map(r=>r.code).sort(),["JS9560","JSSA02","JSSA04","JSSA05"]);
});

test("closures are separate from old names and provisional intake information",()=>{
  const changes=search("收生異動"),stopped=search("停收");
  assert.equal(changes.length,27);
  assert.equal(stopped.length,16);
  assert.equal(stopped.filter(r=>r.institution==="香港大學附屬學院").length,12);
  assert.equal(search("HKCC 停收").length,4);
  assert.equal(search("已更名").length,8);
  assert.equal(search("已合併").length,3);
  for (const r of changes){
    assert.ok(!current.includes(r));
    assert.equal(r.schedule.kind,"changed");
    if (r.intake.type!=="closed" || r.title==="醫護與健保行政高級文憑"){
      const newer=current.find(n=>n.institution===r.institution&&n.title===r.intake.successor);
      assert.ok(newer?.formerTitles.includes(r.title));
      assert.ok(search(r.title).includes(newer),r.title);
      assert.match(interviewPanel(r,rows),/查看現行課程/);
    }
  }
  for(const code of ["8C110-BC","8C125-EE","8C125-ASE","8C125-ME"]) {
    assert.equal(find(code).schedule.kind,"unknown");
    assert.match(find(code).schedule.note,/過往學年/);
  }
});

test("application routes, eligibility and assessment formats stay separate",()=>{
  for(const code of ["JS3648","JS8507"]) {
    const r=find(code);
    assert.ok(matchesInterview(r,"invited") && matchesInterview(r,"group"));
  }
  for(const code of ["HDNGF1","HDNMF1"]){
    assert.equal(find(code).schedule.kind,"none");
    assert.doesNotMatch(find(code).review?.note??"",/面試仍待/);
  }
  const vtc=current.filter(r=>r.institution==="職業訓練局（VTC）");
  assert.equal(vtc.length,112);
  assert.equal(vtc.filter(r=>r.schedule.kind==="unknown").length,107);
  assert.deepEqual(vtc.filter(r=>matchesInterview(r,"physical")).map(r=>r.code),["HT114105","HT114114","HT114120"]);
  for(const r of vtc.filter(r=>matchesInterview(r,"physical"))) assert.equal(r.schedule.kind,"assessment");
  assert.equal(find("8C123").schedule.kind,"invited");
  assert.ok(matchesInterview(find("8C123"),"written"));
  assert.match(find("8C113-ADV").interviewLabel,/首志願/);
  assert.deepEqual(search("首志願須面試").map(r=>r.code).sort(),["8C113-ADV","8C113-EI","8C113-MID","8C113-VC"]);
  assert.equal(search("須面試").length,37);
  assert.equal(find("JS1801").schedule.kind,"invited");
  assert.ok(matchesInterview(find("JS1801"),"test"));
  assert.ok(!matchesInterview(find("IT114105"),"none"));
  assert.equal(current.filter(r=>r.institution==="港專學院"&&r.schedule.kind==="required").length,12);
});

test("calendar represents only sourced days, inclusive end dates and HK day boundaries",()=>{
  assert.equal(hongKongDay(new Date("2027-02-28T16:00:00Z")),"2027-03-01");
  const events=timeline(rows,"2026-12-26");
  assert.equal(events.length,120);
  assert.equal(new Set(events.map(e=>e.row.index)).size,52);
  assert.deepEqual(events.map(e=>e.event.date),events.map(e=>e.event.date).sort());
  assert.deepEqual(timeline(rows,"2028-01-01"),[]);
  assert.equal(events.find(e=>e.row.code==="8C123").event.date,"2027-01-03");
  assert.equal(events.find(e=>e.row.code==="CE114303").event.date,"2027-02-28");
  assert.equal(reminder(find("AS114218"),0,new Date("2027-02-28T16:00:00Z")),undefined);
  assert.equal(reminder(find("JS2940"),0,now),undefined);
  const ids=new Set();
  for(const {row,event,position} of events) {
    const data=reminder(row,position,now);
    const unfolded=data.replaceAll("\r\n ","");
    for (const line of data.split("\r\n")) assert.ok(Buffer.byteLength(line)<=75);
    assert.match(unfolded,/STATUS:TENTATIVE/);
    assert.match(unfolded,/TRIGGER:-P1D/);
    assert.ok(unfolded.includes(row.schedule.sources[0][1].replace(/[,;]/g,"\\$&")));
    assert.ok(unfolded.includes(event.label));
    assert.doesNotMatch(data,/undefined|\?shared=|&lesson=/);
    assert.equal(new Date(event.date).toISOString().slice(0,10),event.date);
    assert.ok(!event.end||event.end>=event.date);
    const next=new Date(+new Date(event.end ?? event.date)+86400000).toISOString().slice(0,10);
    assert.ok(data.includes("DTEND;VALUE=DATE:"+next.replaceAll("-","")));
    ids.add(unfolded.match(/UID:(.+)/)[1]);
  }
  assert.equal(ids.size,events.length);
});

test("course-specific suggestions lead to valid exercises without implying an official invitation",()=>{
  for(const row of current) {
    const panel=interviewPanel(row,rows);
    assert.doesNotMatch(panel,/undefined|\[object Object\]/);
    const action=panel.match(/data-practise-this="(\d+)" data-topic="([^"]+)"/);
    if(!action) continue;
    assert.equal(Number(action[1]),row.index);
    const lesson=prepareLesson({course:row.index,topic:action[2],round:0,set:"base-0",lang:"yue",seconds:0});
    assert.equal(lesson.short.topic,action[2]);
    assert.match(panel,/模擬練習/);
  }
});
