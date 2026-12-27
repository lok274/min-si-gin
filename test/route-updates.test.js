import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows as rows} from "../src/course-library.js";
import {directoryFor,occupationDetails} from "../src/occupation.js";
import {careerRoute} from "../src/route-guide.js";
import {buildUpdates,filterUpdates,readScan} from "../src/updates-catalogue.js";
import {savedAlerts,hasNotice} from "../src/updates-summary.js";
import {watchList} from "../scripts/check-interview-sources.mjs";
import {subjects} from "../src/dse.js";

const today="2026-12-26";
const all=buildUpdates(rows,today);
const directory=directoryFor(rows);
const filtered=(type,extra={},records=new Map())=>filterUpdates(all,{type,query:"",...extra},records);

test("occupational pathways cover every live role, relevant course and concrete lower-form activity",()=>{
  const activities=new Set(),fields=new Set();
  let pairs=0,withReference=0;
  for(const [title,courses] of directory.roles)for(const course of courses){
    pairs++;
    const route=careerRoute(directory,course,title);
    fields.add(occupationDetails(course,title).field.name);
    activities.add(route.activity);
    assert.ok(route.activity.length>14);
    assert.equal(new Set(route.choices).size,2);
    assert.ok(route.choices.every(s=>Object.values(subjects).includes(s)));
    assert.ok(route.related.length&&route.related.every(t=>t!==title&&directory.roles.has(t)));
    if(route.reference){
      withReference++;
      assert.ok(route.reference.url.endsWith("/"+course.code+"/"));
      assert.equal(course.year,"2027/28");
    }
  }
  assert.deepEqual([directory.roles.size,pairs,withReference,fields.size,activities.size],[266,2922,1293,42,42]);
  assert.equal(careerRoute(directory,rows[0],"不存在"),null);
  assert.equal(careerRoute(directory,rows.find(r=>r.archived),"物理治療師"),null);
});
test("the official selection rule belongs to the selected course, independent of a field's suggested subjects",()=>{
  const vet=directory.roles.get("獸醫").find(r=>r.code==="JS1801");
  assert.match(careerRoute(directory,vet,"獸醫").reference.requirement,/生物和化學/);
  const it=rows.find(r=>r.code==="IT114105");
  const title=[...directory.roles].find(([,list])=>list.includes(it))[0];
  assert.equal(careerRoute(directory,it,title).reference,null);
});
test("published notices, supplementary text, admission checks and intake changes remain distinct",()=>{
  assert.equal(filtered("all").length,1001);
  assert.equal(filtered("notice").length,13);
  assert.equal(filtered("interview").length,144);
  assert.equal(filtered("admission").length,39);
  assert.equal(filtered("intake").length,27);
  assert.equal(filtered("unknown").length,408);
  assert.equal(filtered("unknown",{year:"2027/28"}).length,120);
  assert.equal(filtered("conflict",{query:"JS1102"}).length,1);
  assert.equal(filtered("all",{query:"JS1102",year:"2026/27"}).length,0);
  const r=filtered("notice")[0].row;
  for(const k of ["year","institution","route","title","code"])assert.ok(!hasNotice({...r,[k]:"other"}));
  assert.ok(!hasNotice({...r,schedule:{...r.schedule,revision:"different"}}));
  assert.equal(filtered("all",{index:0})[0].row.index,0);
});
test("only trusted, explicitly dated two-cohort series may appear in year comparisons",()=>{
  const pairs=filtered("years");
  assert.equal(pairs.length,34);
  for(const {row,previous} of pairs){
    assert.equal(row.series,previous.series);
    assert.ok(!row.archived&&previous.archived);
    assert.equal(previous.year,"2026/27");
    assert.equal(row.year,"2027/28");
  }
  const {row,previous}=pairs[0];
  const compare=other=>buildUpdates([row,previous,other],today).filter(i=>i.previous);
  assert.equal(compare({...previous}).length,0);
  assert.equal(buildUpdates([row,{...previous,series:"x"}],today)[0].previous,undefined);
});
test("saved attention flags respect personal records, no double counting, date boundaries and expired notices",()=>{
  const row=all.find(i=>!i.alert&&!i.row.intake&&i.row.schedule.checkedOn===today&&!i.row.schedule.dates.length).row;
  const conflict=filtered("conflict")[0].row;
  const records=new Map([[row.index,{}],[conflict.index,{}]]);
  assert.equal(savedAlerts(rows,{records},"2027-01-08"),1);
  assert.equal(savedAlerts(rows,{records},"2027-01-09"),2);
  assert.deepEqual(filtered("all",{only:"alerts"},records).map(i=>i.row.index),[conflict.index]);
  assert.equal(savedAlerts(rows,{records:new Map()},today),0);
  const dated={...row,schedule:{...row.schedule,dates:[{date:"2026-12-20",end:today}]}};
  assert.equal(buildUpdates([dated],today)[0].flags.due,false);
  assert.equal(buildUpdates([dated],"2026-12-27")[0].flags.due,true);
});
test("local biweekly report accepts only matching catalogue destinations and keeps every confirmed notice intact",()=>{
  const courses=watchList();
  const sources=[...new Set(courses.flatMap(r=>r.urls))].map(url=>({url,status:"unchanged"}));
  const c=courses.find(c=>c.urls.length>=2);
  sources.find(s=>s.url===c.urls[0]).status="changed";
  sources.find(s=>s.url===c.urls[1]).status="failed";
  const summary={courses:courses.length,sources:sources.length,initial:0,skipped:0,changed:1,failed:1,unchanged:sources.length-2};
  const fixture={version:1,checkedOn:today,courses,summary,sources};
  c.note="<img src=x>";c.titleBackup=c.title;
  const read=()=>readScan(JSON.stringify(fixture),rows,today);
  const scan=read();
  assert.equal(scan.courses,424);
  assert.ok(!JSON.stringify(scan).includes("<img"));
  assert.deepEqual(scan.marked.get(c.index),["changed","failed"]);
  assert.ok(!rows[c.index].schedule.note.includes("<img"));
  fixture.checkedOn="2026-12-27";assert.throws(read);fixture.checkedOn=today;
  c.title="extra";assert.throws(read);c.title=c.titleBackup;
  c.urls[1]="https://example.org";assert.throws(read);
  assert.throws(()=>readScan(" ".repeat(4*1024*1024),rows,today));
});

import {hoursFor,timeQuestion} from "../src/occupation-hours.js";
import {occupationField} from "../src/occupation-fields.js";
test("working time references retain source title and every work area has a practical prompt",()=>{
  const active=directoryFor(rows.filter(r=>!r.archived&&!r.intake));
  let examples=0;
  for(const title of active.roles.keys()){
    assert.ok(timeQuestion(occupationField(title).name)?.endsWith("？"),title);
    const ref=hoursFor(title);
    if(!ref)continue;
    assert.match(ref.source,/^https:\/\/lifeplanning\.edb\.gov\.hk\/tc\/career\/career-information\/\d+\.html#nav-career-\d+$/);
    assert.ok(ref.title&&(ref.hours||ref.pattern));
    examples++;
  }
  assert.equal(examples,96);
  assert.equal(hoursFor("物理治療師").hours,"48");
  assert.equal(hoursFor("註冊護士（普通科）").title,"註冊護士");
});
