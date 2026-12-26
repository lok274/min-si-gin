import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { occupationIndex, profileFor } from "../src/career-directory.js";
import { planKey, maxPlans, stages, tasks, createPlan, identity, emptyRecord,
  encodePlans, decodePlans, validDay, daysUntil, countdown, nextEvent } from "../src/plan-records.js";
import { funding, estimateCost, related, entryStage } from "../src/education-path.js";
import { fields, strengths, preferences, suggest } from "../src/subject-guide.js";

const rows = catalogueRows.filter(r => !r.archived && !r.intake);
const byCode = code => rows.find(r => r.code === code);
const nursing = byCode("JS3648"), teaching = byCode("JS8507");
const a = nursing.index, b = teaching.index;
const snapshot = items => JSON.stringify({format:"min-si-gin.plan", version:1, items});

function device() {
  const values = new Map([["unrelated-key","keep"]]);
  const storage = () => ({
    getItem: key => values.get(key) ?? null,
    setItem: (key,value) => values.set(key,value),
    removeItem: key => values.delete(key)
  });
  return {values, open: () => createPlan(rows,{storage})};
}

test("the 974 eligible applications have stable, unique identities across catalogue reordering", () => {
  assert.equal(rows.length,974);
  assert.equal(new Set(rows.map(identity)).size,974);
  const entry = emptyRecord(nursing);
  const newIndex = 2000;
  const moved = {...nursing,index:newIndex};
  const result = decodePlans(snapshot([entry]),[moved]);
  assert.equal(result.missing,0);
  assert.deepEqual([...result.records],[[newIndex,entry]]);
  for (const key of ["institution","code","title","year"]) {
    const replacement = {...nursing,[key]:"changed"};
    assert.equal(decodePlans(snapshot([entry]),[replacement]).missing,1,key);
  }
  const plan = device().open();
  for (const retired of catalogueRows.filter(r => r.archived || r.intake)) {
    assert.equal(plan.save(retired.index),false);
  }
  assert.equal(plan.save(-1),false);
  assert.equal(plan.records.size,0);
});

test("save and merge enforce the 50-item limit atomically, allowing duplicates without replacing them", () => {
  const plan = device().open();
  assert.equal(maxPlans,50);
  for(const row of rows.slice(0,50))assert.equal(plan.save(row.index),true);
  const extra = rows[50];
  assert.equal(plan.save(extra.index),false);
  assert.equal(plan.save(a),true);
  assert.equal(plan.records.size,50);
  assert.deepEqual(plan.merge(snapshot([emptyRecord(nursing)])),{added:0,duplicates:1,missing:0});
  const before = encodePlans(plan.records);
  assert.throws(()=>plan.merge(snapshot([emptyRecord(extra)])));
  assert.throws(()=>decodePlans(snapshot(rows.slice(0,51).map(emptyRecord)),rows));
  assert.equal(encodePlans(plan.records),before);
  plan.remove(a);
  assert.equal(plan.save(extra.index),true);
  assert.equal(plan.records.size,50);
});

test("dates, countdowns and inclusive event windows use calendar days across leap years", () => {
  assert.ok(validDay("2028-02-29"));
  for(const bad of ["2027-02-29","2027-02-30","2027-04-31","2027-13-01","2027-00-02",
    "2027-01-00","2027-1-1","2027-01-01T00:00:00Z","1999-12-31","2100-01-01",null,1,{}]) {
    assert.equal(validDay(bad),false);
    assert.equal(daysUntil(bad,"2027-01-01"),null);
  }
  assert.equal(daysUntil("2028-03-01","2028-02-28"),2);
  assert.equal(daysUntil("2027-03-01","2027-02-28"),1);
  assert.equal(daysUntil("2027-02-28",""),null);
  assert.equal(countdown("2027-01-01","2026-12-31"),"尚餘 1 日");
  assert.equal(countdown("2027-01-01","2027-01-01"),"今日");
  assert.equal(countdown("2027-01-01","2027-01-03"),"已過 2 日");
  assert.equal(countdown("","2027-01-01"),"尚未設定");
  const dates = [{date:"2027-02-16"},{date:"2027-02-08",end:"2027-02-12"},{date:"2027-02-04"}];
  const record = {schedule:{dates}};
  assert.equal(nextEvent(record,"2027-02-12"),dates[1]);
  assert.equal(nextEvent(record,"2027-02-13"),dates[0]);
  assert.equal(nextEvent(record,"2027-02-17"),undefined);
  assert.equal(dates[0].date,"2027-02-16");
});

test("backup round trips keep only application fields and preserve existing progress on merge", () => {
  const plan = device().open();
  plan.save(a);
  const fields = {stage:3,deadline:"2027-01-20",date:"2027-02-14",done:[0,2]};
  assert.ok(plan.update(a,{...fields,grade:"5**",answer:"private",id:"ignored"}));
  assert.equal(plan.update(b,fields),false);
  const raw = encodePlans(plan.records);
  const expected = {...emptyRecord(nursing),...fields};
  assert.deepEqual(JSON.parse(raw).items,[expected]);
  assert.deepEqual(decodePlans(raw,rows).records.get(a),expected);
  const old = {...emptyRecord(nursing),id:"withdrawn"};
  const imported = [{...emptyRecord(nursing),stage:1},{...emptyRecord(teaching),done:[1]},old];
  assert.deepEqual(plan.merge(snapshot(imported)),{added:1,duplicates:1,missing:1});
  assert.deepEqual(plan.records.get(a),expected);
  assert.deepEqual(plan.records.get(b).done,[1]);
  const restored = device().open();
  restored.merge(encodePlans(plan.records));
  assert.deepEqual(restored.records,plan.records);
});

test("invalid imports, oversized files and malformed edits cannot partly update a plan", () => {
  const plan = device().open();
  plan.save(a);
  const initial = encodePlans(plan.records), item = emptyRecord(teaching);
  const edits = [{date:"2027-02-29"},{deadline:"yesterday"},{stage:stages.length},{stage:-1},{stage:0.5},
    {stage:"1"},{done:[0,0]},{done:[tasks.length]},{done:["0"]},{done:null}];
  for(const edit of edits) assert.throws(()=>plan.update(a,edit));
  const files = ["not json","null",JSON.stringify({format:"other",version:1,items:[]}),
    JSON.stringify({format:"min-si-gin.plan",version:2,items:[]}),snapshot([item,item]),
    snapshot([null])," ".repeat(160001)+snapshot([]),
    ...[...edits,{id:1},{id:"x".repeat(2001)}].map(change=>snapshot([emptyRecord(nursing),{...item,...change}]))];
  for(const text of files) {
    assert.throws(()=>plan.merge(text));
    assert.equal(encodePlans(plan.records),initial);
  }
});

test("shared mode keeps an in-memory list without any device access, opt-in or import", () => {
  let accesses=0;
  const plan=createPlan(rows,{shared:true,storage:()=>{accesses++;throw Error("unexpected storage access");}});
  assert.equal(plan.remember,false);
  assert.ok(plan.save(a));
  assert.ok(plan.update(a,{stage:2,done:[0]}));
  assert.equal(plan.setRemember(true),false);
  assert.equal(plan.merge(snapshot([emptyRecord(teaching)])),false);
  plan.reload();
  assert.equal(plan.records.size,1);
  assert.ok(plan.clear());
  assert.equal(plan.records.size,0);
  assert.equal(accesses,0);
});

test("device storage requires opt-in and opt-out preserves tab state and unrelated data", () => {
  const d = device(), first=d.open();
  first.save(a);
  assert.equal(d.values.has(planKey),false);
  assert.equal(d.open().records.size,0);
  assert.ok(first.setRemember(true));
  first.update(a,{stage:3,date:"2027-07-01"});
  const second=d.open();
  assert.equal(second.remember,true);
  assert.equal(second.records.get(a).date,"2027-07-01");
  assert.ok(second.setRemember(false));
  assert.equal(second.records.size,1);
  assert.equal(d.open().records.size,0);
  assert.ok(second.setRemember(true));
  assert.ok(second.clear());
  assert.deepEqual([...d.values],[["unrelated-key","keep"]]);
});

test("unavailable, damaged and outdated storage remains untouched until deliberate replacement", () => {
  const denied=createPlan(rows,{storage:()=>{throw Error("access denied");}});
  assert.ok(denied.save(a));
  assert.equal(denied.setRemember(true),false);
  assert.ok(denied.warning && !denied.remember);
  const d=device();
  for(const original of ["bad JSON",snapshot([{...emptyRecord(nursing),id:"retired"}])]) {
    d.values.set(planKey,original);
    const plan=d.open();
    assert.ok(plan.warning && !plan.remember);
    assert.ok(plan.save(b));
    assert.equal(d.values.get(planKey),original);
  }
});

test("a stale tab cannot silently replace or clear changes made by another tab", () => {
  const d=device(), aTab=d.open(), bTab=d.open();
  aTab.save(a);
  assert.ok(aTab.setRemember(true));
  const original=d.values.get(planKey);
  bTab.save(b);
  assert.equal(bTab.setRemember(true),false);
  assert.ok(bTab.warning);
  bTab.clear();
  assert.equal(d.values.get(planKey),original);
  bTab.reload();
  assert.ok(bTab.remember && bTab.records.has(a));
  aTab.update(a,{date:"2027-01-03"});
  assert.equal(bTab.setRemember(false),false);
  assert.equal(d.open().records.get(a).date,"2027-01-03");
  bTab.reload();
  aTab.update(a,{stage:3});
  bTab.update(a,{stage:2});
  assert.equal(bTab.records.get(a).stage,2);
  assert.ok(bTab.warning && !bTab.remember);
  assert.equal(d.open().records.get(a).stage,3);
});

test("programme-specific fees distinguish annual charges from subsidies and past-year illustrations", () => {
  assert.equal(funding(nursing).amount,49500);
  assert.equal(funding(teaching).amount,17800);
  assert.match(funding(teaching).note,/75,000/);
  assert.equal(funding({...nursing,year:"2026/27"}).amount,undefined);
  const space=rows.find(r=>r.institution==="香港大學附屬學院"&&r.title==="護理學副學士");
  assert.equal(funding(space).amount,92000);
  assert.equal(funding({...space,institution:"另一所學院"}).amount,undefined);
  const vtc=funding(byCode("IT114105"));
  assert.equal(vtc.amount,undefined);
  assert.match(vtc.note,/2026\/27.*往年/);
  for(const [level,subsidy] of [["學士",/46,780.*81,450/],["高級文憑",/23,390.*40,730/]]){
    const row=rows.find(r=>r.level===level && r.year==="2027/28" && r.fundingInfo.type==="sssdp");
    const fee=funding(row);
    assert.equal(fee.amount,undefined);
    assert.match(fee.note,subsidy);
    assert.match(fee.note,/資助額/);
  }
  for (const row of rows) {
    const {note,amount,source}=funding(row);
    assert.ok(note && source[0] && new URL(source[1]).protocol==="https:",row.title);
    if (amount!==undefined)assert.ok(Number.isInteger(amount) && amount>0);
  }
});

test("whole-programme estimates accept half-years and reject malformed, fractional or out-of-bounds inputs", () => {
  assert.equal(estimateCost("5",funding(nursing).amount),247500);
  assert.equal(estimateCost("2","17800"),35600);
  assert.equal(estimateCost("0.5","68000"),34000);
  assert.equal(estimateCost("4.5",49500),222750);
  assert.equal(estimateCost("12","0"),0);
  for(const invalid of ["",0,-1,0.1,1.25,"4+1",12.5,13,"3e0",NaN,null])
    assert.equal(estimateCost(invalid,68000),null);
  for(const invalid of ["",-1,"68000.50","68,000","1e4",10000000,NaN,undefined])
    assert.equal(estimateCost(2,invalid),null);
});

test("alternative starting routes exclude year-three entry and keep the requested qualification and area", () => {
  const topup=rows.find(r=>r.institution==="港專學院" && r.title==="平面設計（榮譽）文學士");
  assert.equal(entryStage(topup),"三年級銜接");
  const design=rows.find(r=>r.index!==topup.index && r.area===topup.area);
  const alternatives=related(catalogueRows,design,"學士");
  assert.ok(alternatives.length>0);
  assert.ok(!alternatives.includes(topup));
  for (const focus of [design,nursing,teaching,byCode("IT114105")]) {
    for(const level of ["學士","副學士","高級文憑"]) {
      const candidates=related(catalogueRows,focus,level);
      let otherSubject=false;
      for(const r of candidates) {
        assert.notEqual(r.index,focus.index);
        assert.ok(!r.intake && !r.archived);
        assert.equal(r.area,focus.area);
        assert.equal(r.level,level);
        if(r.subject!==focus.subject)otherSubject=true;
        else assert.ok(!otherSubject,"Matching subjects should appear first");
      }
    }
  }
});

test("the subject guide covers every eligible row without ranking an empty profile", () => {
  assert.deepEqual(suggest(catalogueRows),[]);
  assert.deepEqual(suggest(catalogueRows,{year:"2027/28",level:"學士",job:"  "}),[]);
  const all=suggest(catalogueRows,{areas:Object.keys(fields)});
  assert.deepEqual(new Set(all.map(hit=>hit.row.index)),new Set(rows.map(row=>row.index)));
  assert.equal(all.length,rows.length);
  for (const {row,reasons,weight} of all) {
    const [field,skills,styles,activity]=fields[row.area];
    assert.ok(activity && reasons[0].includes(field));
    assert.equal(weight,5);
    assert.ok(skills.every(i=>strengths[i]));
    assert.ok(styles.every(i=>preferences[i]));
  }
  const older=suggest(catalogueRows,{areas:Object.keys(fields),year:"unknown"});
  assert.ok(older.length>0 && older.every(({row})=>!row.year));
});

test("strengths and work preferences give explainable rankings with hard job, level and year filters", () => {
  const args={job:"護士",year:"2027/28",level:"學士",areas:[nursing.area],skills:[0],styles:[0]};
  const results=suggest(catalogueRows,args);
  const match=results.find(hit=>hit.row===nursing);
  assert.equal(match.weight,8+5+2+1);
  assert.equal(match.reasons.length,4);
  assert.ok(match.reasons.some(reason=>reason.includes(strengths[0])));
  assert.ok(match.reasons.some(reason=>reason.includes(preferences[0])));
  for (const {row,role} of results) {
    assert.equal(row.level,"學士");
    assert.equal(row.year,"2027/28");
    assert.match(role.title,/護士/);
    assert.ok(profileFor(row.index).roles.includes(role));
  }
  assert.deepEqual(suggest(rows,{...args,job:"不存在的職稱"}),[]);
  const technical=suggest(rows,{skills:[1],styles:[2]});
  assert.ok(technical.length>1);
  assert.ok(technical.every(({weight},i)=>weight>0 && (!i || technical[i-1].weight>=weight)));
});

test("all occupation shortcuts return the intended roles, including English aliases and exact titles", () => {
  assert.ok(suggest(rows,{job:"RN"}).every(hit=>hit.role.title.includes("註冊護士")));
  assert.ok(suggest(rows,{job:"RN"}).length>0);
  assert.ok(suggest(rows,{job:"社工"}).some(hit=>hit.role.title==="註冊社會工作者"));
  for(const {title,count} of occupationIndex(rows)){
    const matches=suggest(rows,{job:title});
    assert.equal(matches.length,count,title);
    assert.ok(matches.every(hit=>hit.role.title===title),title);
  }
});
