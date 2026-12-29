import {reviewWarning} from "./interview-view.js";
import {hasNotice,needsAttention} from "./updates-summary.js";
import {hongKongDay} from "./interview-calendar.js";
import {validDay} from "./plan-records.js";
import {exactFirst,parseCatalogueQuery,matchesQuery} from "./catalogue-search.js";

export const updateTypes={
  recent:"近期整理",notice:"已核實面試修訂",interview:"面試資料補充",admission:"收生資料核對",
  intake:"停收、合併或更名",conflict:"官方資料有差異",due:"到期要再查",unknown:"面試待核實",
  years:"比較學年",all:"全部現行課程及異動"
};

export const resetFilters=(type="recent",only="all")=>({query:"",type,only,school:"",year:"",index:null,page:0});

// Nested visits can show a single course without replacing the original search.
// Keep the imported report out of navigation history so that removing it is final.
export function updateFilters(items,{visit,state,index,role}){
  if(!visit.updates){
    if(role==="saved")visit.updates=resetFilters("all","alerts");
    else if(index!=null&&items.some(i=>i.row.index===index))visit.updates={...resetFilters("all"),index};
    else visit.updates=state.updates?{...state.updates}:resetFilters();
  }
  const s=visit.updates;
  if(s.type==="scan"&&!state.updateScan){s.type="recent";s.page=0;}
  return s;
}

export function buildUpdates(rows,today=hongKongDay()){
  // Only use explicit catalogue series with two dated cohorts. Similar names,
  // an unknown year or two records with the same series and year cannot establish a pair.
  const series=new Map();
  for(const row of rows){
    if(!row.series||!row.year||row.intake)continue;
    if(!series.has(row.series))series.set(row.series,[]);
    series.get(row.series).push(row);
  }
  return rows.filter(r=>!r.archived).map(row=>{
    const {schedule:s}=row;
    const dated=series.get(row.series)||[];
    const previous=dated.length===2?dated.find(r=>r.archived&&r.year<row.year):undefined;
    const notice=hasNotice(row);
    const warning=reviewWarning(row,today);
    const flags={
      notice,interview:Boolean(s.revision),admission:Boolean(row.review),
      intake:Boolean(row.intake),conflict:s.kind==="conflict",due:Boolean(warning),
      unknown:s.kind==="unknown",years:Boolean(previous),all:true
    };
    flags.recent=Boolean(notice||flags.interview||flags.admission||flags.intake||flags.conflict||row.formerTitles?.length);
    const day=[s.checkedOn,row.review?.reviewed].filter(validDay).sort().at(-1)||"";
    const priority=notice?0:flags.conflict?1:flags.intake?2:flags.admission?3:flags.interview?4:5;
    return {row,flags,day,priority,previous,warning,alert:needsAttention(row,today)};
  }).sort((a,b)=>b.day.localeCompare(a.day)||a.priority-b.priority||a.row.index-b.row.index);
}

function scopeUpdates(items,s,records,q){
  const rank=exactFirst(q);
  const matches=items.filter(({row,alert})=>{
    if(s.index!=null)return row.index===s.index;
    if(s.only==="saved"&&!records.has(row.index))return false;
    if(s.only==="alerts"&&!(records.has(row.index)&&alert))return false;
    if(s.school&&s.school!==row.institution)return false;
    if(s.year&&s.year!==(row.year||"unknown"))return false;
    return !s.query.trim()||matchesQuery(row,q);
  });
  return rank?matches.sort((a,b)=>rank(a.row,b.row)):matches;
}

const inType=(item,s)=>s.index!=null||(s.type==="scan"?s.scan?.marked.has(item.row.index):item.flags[s.type]);
export function filterUpdates(items,s,records){
  return scopeUpdates(items,s,records,parseCatalogueQuery(s.query)).filter(item=>inType(item,s));
}

export function searchUpdates(items,s,records,q=parseCatalogueQuery(s.query)){
  const scoped=scopeUpdates(items,s,records,q);
  const results=scoped.filter(item=>inType(item,s));
  // The category alone may hide a course (most codes are not recent updates).
  // Never silently widen the search or drop a student's filters.
  const otherCount=!results.length&&s.query.trim()&&s.type!=="all"&&s.index==null?
    scoped.filter(item=>item.flags.all).length:0;
  return {results,otherCount};
}

export const scanSize=3*1024*1024;
const courseKey=r=>JSON.stringify([r.institution,r.code||"",r.title,r.year??null,r.route]);
const states=["initial","changed","unchanged","failed","skipped"];
// Treat a report as an untrusted operator aid. Never import URLs, applicant data,
// excerpts, facts or dates of events from it. Map exact course identities and
// known sources only. A failed URL and a changed URL may coexist on one course.
export function readScan(text,rows,today=hongKongDay()){
  const reject=()=>{throw Error("請選擇與本版名錄相符、已完成的雙週檢查 latest.json。");};
  if(typeof text!=="string"||text.length>scanSize)reject();
  const d=JSON.parse(text);
  if(d?.version!==1||!validDay(d.checkedOn)||d.checkedOn>today||
    !Array.isArray(d.sources)||!Array.isArray(d.courses)||!d.sources.length||!d.courses.length||
    d.courses.length>rows.length||d.sources.length>3000)reject();
  const byKey=new Map(rows.filter(r=>!r.intake&&!r.archived&&
    (r.schedule.monitor||["unknown","conflict"].includes(r.schedule.kind))).map(r=>[courseKey(r),r]));
  const byURL=new Map();
  for(const s of d.sources){
    if(typeof s?.url!=="string"||!states.includes(s.status)||byURL.has(s.url))reject();
    byURL.set(s.url,s.status);
  }
  const count={};
  for(const status of states){
    count[status]=d.sources.filter(s=>s.status===status).length;
    if(count[status]!==d.summary?.[status])reject();
  }
  if(count.skipped||count.failed===byURL.size||byURL.size!==d.summary.sources||d.courses.length!==d.summary.courses)reject();
  const seen=new Set(),seenURL=new Set(),marked=new Map();
  for(const course of d.courses){
    const row=course&&byKey.get(courseKey(course));
    if(!row||seen.has(row.index)||!Array.isArray(course.urls))reject();
    seen.add(row.index);
    const expected=new Set(row.schedule.sources.map(([,url])=>{const u=new URL(url);u.hash="";return u.href;}));
    if(course.urls.length!==expected.size||new Set(course.urls).size!==expected.size)reject();
    const labels=[];
    for(const url of course.urls){
      if(!expected.has(url)||!byURL.has(url))reject();
      seenURL.add(url);
      const status=byURL.get(url);
      if(status!=="unchanged"&&!labels.includes(status))labels.push(status);
    }
    if(labels.length)marked.set(row.index,labels);
  }
  if(seenURL.size!==byURL.size||seen.size!==byKey.size)reject();
  return {day:d.checkedOn,count,marked,total:byURL.size,courses:seen.size};
}
