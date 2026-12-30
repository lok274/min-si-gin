import { jupasRule } from "./dse-rules.js";

export const grades = ["5**","5*","5","4","3","2","1","U"];
export const subjects = {
  bio:"生物", chem:"化學", phy:"物理", ict:"資訊及通訊科技", econ:"經濟",
  bafs:"企業、會計與財務概論", geog:"地理", chist:"中國歷史", history:"歷史",
  clit:"中國文學", elit:"英語文學", design:"設計與應用科技", art:"視覺藝術",
  music:"音樂", ethics:"倫理與宗教", health:"健康管理與社會關懷", pe:"體育",
  living:"科技與生活（時裝）", food:"科技與生活（食品）", tourism:"旅遊與款待"
};
const names = {zh:"中文",en:"英文",math:"數學必修",csd:"公民科",M1:"M1",M2:"M2", ...subjects};
export const labels = {pass:"符合已核對的科目要求", fail:"未達已列科目要求", review:"待核實"};
export {names as markNames};
export function listedMarks(input){
  if(!input)return [];
  return [["zh",input.zh],["en",input.en],["math",input.math],["csd",input.csd],
    ...input.electives,[input.ext,input.extGrade]].filter(([id,value])=>id&&value)
      .map(([id,value])=>[id,value==="pass"?"達標":value==="fail"?"未達標":value]);
}
const grade = value => grades.includes(value) ? 7-grades.indexOf(value) : null;
const validSubject = name => Object.hasOwn(subjects,name);
const hkcc = "理大香港專上學院（HKCC）";
const year = "2027/28";
const poly = "香港理工大學";

export function readGrades(input) {
  const marks = {zh:grade(input.zh), en:grade(input.en), math:grade(input.math),
    csd:input.csd==="pass" ? 2 : input.csd==="fail" ? 0 : null};
  const errors=[];
  const invalidFields=[];
  const options=[];
  const invalid=(message,...fields)=>{errors.push(message);invalidFields.push(...fields);};
  for (const key of ["zh","en","math"])if(input[key]&&!grades.includes(input[key]))invalid("請使用有效的 DSE 等級。",key);
  if(input.csd&&!["pass","fail"].includes(input.csd))invalid("請核對公民科等級。","csd");
  for (const [i,[key,value]] of (input.electives ?? []).entries()) {
    if (!key && !value) continue;
    if (!validSubject(key) || grade(value)===null) {
      invalid("每個選修欄都要同時揀科目及等級，未有預計成績可留空整欄。",...(!validSubject(key)?["subject-"+(i+1)]:[]),...(grade(value)===null?["grade-"+(i+1)]:[]));
      continue;
    }
    if (options.includes(key) || (["food","living"].includes(key) && options.some(k=>["food","living"].includes(k)))) { invalid("同一選修科只可填一次。","subject-"+(i+1)); continue; }
    options.push(key);
    marks[key]=grade(value);
  }
  if (input.ext || input.extGrade) {
    if (!["M1","M2"].includes(input.ext) || grade(input.extGrade)===null)
      invalid("數學延伸請同時揀單元及等級，未有預計成績可留空兩欄。",...(!["M1","M2"].includes(input.ext)?["ext"]:[]),...(grade(input.extGrade)===null?["ext-grade"]:[]));
    else { options.push(input.ext); marks[input.ext]=grade(input.extGrade); }
  }
  if (!errors.length && Object.values(marks).every(n=>n===null)) invalid("請先輸入至少一科預計成績。","zh");
  return {marks,options,complete:input.complete===true,errors:[...new Set(errors)],invalidFields:[...new Set(invalidFields)]};
}

// One sitting, Category A only. Partial evidence can rule out one route,
// but an omitted/unsupported condition must never produce a positive match.
function coreLevels(row) {
  const out={};
  for (const [raw,value] of row.requirements) {
    const n=Number(value.match(/第\s*([1-5])\s*級/)?.[1]);
    for(const key of raw.split("、")) {
      if (/^公民與社會發展科?$/.test(key) && value==="達標") out.csd=2;
      if (!n) continue;
      if (/^中(國語)?文$/.test(key)) out.zh=n;
      if (/^英(國語)?文$/.test(key)) out.en=n;
      if (/^數學(必修部分)?$/.test(key)) out.math=n;
    }
  }
  return out;
}
const extension = key=>key==="M1" || key==="M2";
function subdegree(row) {
  if (row.institution===hkcc && !row.year && row.history && row.requirements.length) {
    return {zh:row.code==="8C110-CLL"?3:2,en:row.code==="8C110-EPC"?3:2,
      math:row.code==="8C112-SDS"?"core":null,csd:true,ext:true,
      note:"按 HKCC 現行入學頁試算。名錄學年未列明，須另核實當屆招生。"+
        (/^8C111|^8C123/.test(row.code)?"另須能讀中文及用粵語溝通。":"")};
  }
  if (row.year!==year || !row.requirements.length) return;
  if (row.institution==="職業訓練局（VTC）" && row.level==="高級文憑")
    return {csd:true,ext:true,math:row.requirements.some(([s])=>s==="數學*")?"either":null};
  if (row.review?.requirements && row.level==="高級文憑")
    return {csd:true,ext:["港專學院","聖方濟各大學"].includes(row.institution),
      math:row.requirements.some(([s])=>s.includes("數學必修"))?"core":null};
  if (row.code==="JS8507" && row.institution==="香港教育大學")
    return {csd:false,ext:true,note:"先按中、英及另外三科試算，如須以公民科湊足五科，請向院校確認。"};
}

// A requirement is an array of slots. Every slot needs a distinct elective.
// For example JS5240 needs a science/ICT subject AND another eligible subject.
function canFill(slots,keys,marks,levels) {
  if (!slots.length) return true;
  const [first,...rest]=slots;
  return keys.some(key=>marks[key]>=levels[0] && (first==="*" || first.split(" ").includes(extension(key)?"M":key)) &&
    canFill(rest,keys.filter(other=>other!==key),marks,levels.slice(1)));
}
function slotLabel(slot) {
  return slot==="*" ? "任一認可選修" : slot.split(" ").map(k=>k==="M"?"M1／M2":names[k]).join("／");
}

export function evaluateDse(row,profile) {
  const {marks,options,complete,errors}=profile;
  const problems=[], pending=[], conditions=[], missing=[];
  function incomplete(text){ missing.push(text); pending.push(text); }
  const finish=()=>({
    row, status:problems.length ? "fail" : pending.length ? "review" : "pass",
    problems,pending,conditions,missing,score:errors.length ? null : estimateScore(row,profile)
  });
  function requireLevel(key,n) {
    const text=names[key]+(key==="csd"?"達標":" ≥ "+n);
    conditions.push(text);
    if (marks[key]==null) incomplete("未填"+names[key]);
    else if (marks[key]<n) problems.push(text+"（預計"+(key==="csd"?"未達標":grades[7-marks[key]])+"）");
  }
  if (errors.length) pending.push(...errors);
  else if (row.archived || row.intake) pending.push("歷年或收生異動記錄不作本屆配對。");
  else if (row.year && row.year!==year) pending.push("只見 "+row.year+" 名錄，須核對本屆入學要求。");
  if (pending.length) return finish();
  const sub=subdegree(row);
  if (sub) {
    requireLevel("zh",sub.zh ?? 2);
    requireLevel("en",sub.en ?? 2);
    if (sub.math==="core") requireLevel("math",2);
    if (sub.math==="either") {
      conditions.push("數學必修或 M1／M2 ≥ 2");
      if (Math.max(marks.math,marks.M1??0,marks.M2??0)<2) {
        const requirement="數學必修或 M1／M2 須達第 2 級。";
        if(marks.math===null || (!complete && !options.some(extension)))incomplete(requirement);
        else problems.push(requirement);
      }
    }
    const qualifies=key=>marks[key]>=2;
    const pool=["math",...options.filter(k=>sub.ext || !extension(k)),...(sub.csd?["csd"]:[])];
    const count=pool.filter(qualifies).length;
    conditions.push("另三科各 ≥ 2"+(sub.csd?"，公民科達標可計一科":"")+(sub.ext?"，M1／M2 可計一科":""));
    if (count<3) {
      const unsure=!complete || pool.some(k=>marks[k]===null) || (!sub.csd && marks.csd!==0) ||
        (!sub.ext && options.some(k=>extension(k) && qualifies(k)));
      const gap="中英文以外，尚差 "+(3-count)+" 科達第 2 級的認可科目。";
      if(!complete || pool.some(k=>marks[k]===null))incomplete(gap);
      else (unsure ? pending : problems).push(gap);
    }
    if (sub.note) conditions.push(sub.note);
    if (row.institution===hkcc && row.code?.startsWith("8C113")) conditions.push("首志願另須面試。");
    return finish();
  }
  if (row.year!==year || !row.requirements.length) {
    pending.push("未有本屆完整 DSE 要求，請先查核報讀途徑及指定科目。");
    return finish();
  }
  const core=coreLevels(row);
  const rule=jupasRule(row,marks);
  if (row.institution==="香港大學" && rule) core.csd=2;
  if (row.code==="JS4468" && rule) {
    if (marks.math===4) pending.push("數學第 4 級且其他科目成績良好可獲個別考慮，請聯絡中大。");
    else core.math=5;
  }
  if (row.code==="JS6365" && rule) pending.push("指定科和一般入學選修要求的組合須另向港大核實。");
  if (row.code==="JS4824" && rule) pending.push("中大與清華雙學位設附加要求，請查閱學系網頁。");
  if (row.code==="JS4502" && rule) {
    const six=["zh","en","math",...options].map(k=>marks[k]).filter(n=>n!=null).sort((a,b)=>b-a).slice(0,6);
    conditions.push("另須六科總分高於 40，至少四科 5**（5** 計 7、5* 計 6）");
    if (six.length<6 || six.reduce((a,b)=>a+b,0)<=40 || six.filter(n=>n===7).length<4)
      (complete && six.length>=6 ? problems : pending).push("尚未達到六科附加要求。");
    if (options.some(extension)) pending.push("請確認延伸單元是否可計入六科。");
  }
  if (row.code==="JS4238" && rule) {
    core.math=3;
    conditions.push("數學必修未達 5 時另須 M1／M2 ≥ 5");
    if (marks.math>=3 && marks.math<5 && Math.max(marks.M1??0,marks.M2??0)<5)
      (complete || options.some(extension) ? problems : pending).push("數學必修為 3 或 4，另需 M1／M2 達第 5 級。");
  }
  for (const [key,level] of Object.entries(core)) requireLevel(key,level);
  if (!rule || !core.zh || !core.en || !core.math || !core.csd) {
    pending.push("尚未核實完整科目組合，請核對院校要求。");
    return finish();
  }
  const {slots,min,allowM}=rule;
  const levels=Array.isArray(min)?min:slots.map(()=>min);
  const includesExt=slots.some(k=>k.split(" ").includes("M"));
  conditions.push(slots.map((slot,i)=>slotLabel(slot)+" ≥ "+levels[i]).join(" ＋ ")+(allowM && slots.includes("*") && !includesExt?"（M1／M2 可計一科）":""));
  const qualified=options.filter(k=>marks[k]>=Math.min(...levels) && (allowM || !extension(k)));
  if (!canFill(slots,qualified,marks,levels)) {
    const uncertain=!complete || (!allowM && options.some(k=>extension(k) && marks[k]>=Math.min(...levels)));
    const required=slots.filter(s=>s!=="*");
    const gap=(required.length?"請核對指定選修 "+required.map(slotLabel).join(" ＋ ")+"。":"")+
      "尚未有 "+slots.length+" 科不同選修符合組合及等級要求。";
    if(!complete)incomplete(gap);
    else (uncertain ? pending : problems).push(gap);
  }
  return finish();
}

const polyPoints=[0,1,2,3,4,5.5,7,8.5];
const polyHistory={JS3648:222.8,JS3569:204.3};
function weight(code,key) {
  if (["zh","en","math"].includes(key)) return 10;
  if (code==="JS3648") return key==="bio"?10:7;
  if (["design","ict","art"].includes(key)) return 10;
  return ["bafs","econ","history","music","living","food","tourism"].includes(key)?7:5;
}
export function estimateScore(row,{marks,options}) {
  if(row.archived || row.intake) return null;
  const weighted=row.year===year && row.institution===poly && Object.hasOwn(polyHistory,row.code);
  const college=row.institution===hkcc && !row.year && row.history?.year==="2026/27";
  if (!weighted && !college) return null;
  const average=weighted?polyHistory[row.code]:Number(row.history.score);
  const method=weighted ? "理大加權最高五科，不計公民科" : "HKCC 中英文加另三科，以數字等級試算";
  // U fails minimum levels but cannot fill a numeric grade slot in a comparison.
  const items=["zh","en","math",...options].filter(k=>marks[k]>0).map(k=>{
    const points=weighted?polyPoints[marks[k]]:marks[k];
    const factor=weighted?weight(row.code,k):1;
    return {key:k,name:names[k],points,factor,score:points*factor};
  });
  const best=(a,b)=>b.score-a.score;
  const five=weighted?items.sort(best).slice(0,5):
    items.filter(i=>["zh","en"].includes(i.key)).concat(items.filter(i=>!["zh","en"].includes(i.key)).sort(best).slice(0,3));
  const missingCore=(weighted?["zh","en","math"]:["zh","en"]).filter(k=>!(marks[k]>0)).map(k=>names[k]);
  const insufficient=five.length<5 || missingCore.length>0;
  const total=insufficient?null:five.reduce((s,p)=>s+p.score,0);
  const sources=weighted ? [
    ["理大計分換算","https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-admission-selection"],
    ...["2027","2026"].map(y=>[y+" 年權重","https://www.polyu.edu.hk/saso/docdrive/jupas/"+y+"_"+row.code+"_SW.pdf"])
  ] : [];
  return {average,total,method,missingCore,items:insufficient?[]:five,sources,historyYear:weighted?"2026/27":row.history.year,weighted};
}

export function alternatives(row,results,limit=3) {
  const related=results.filter(x=>x.status==="pass" && x.row.index!==row.index && x.row.area===row.area);
  const relevance=r=>Number(r.subject===row.subject)*4+Number(r.level===row.level)*2+Number(r.year===year);
  return related.sort((a,b)=>relevance(b.row)-relevance(a.row)||a.row.index-b.row.index).slice(0,limit);
}
