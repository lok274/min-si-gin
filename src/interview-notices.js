// Only reviewed course notices are bundled. Network snapshots are never imported.
import notices from "../data/interview-updates.json" with {type:"json"};
import {validDay} from "./plan-records.js";

const key=r=>JSON.stringify([r.institution,r.code||"",r.title,r.year,r.route]);
const approved=new Map(notices.map(n=>[key(n),n]));
const text=s=>typeof s==="string"&&s.trim().length>0&&s.length<=600;
const event=e=>validDay(e?.date)&&text(e.label)&&(e.end===undefined||validDay(e.end)&&e.end>=e.date);

export function applyNotice(row,schedule,kinds,formats,notice=approved.get(key(row))){
  if(!notice)return schedule;
  const {checkedOn,source,kind,tags,dates,note,revision}=notice;
  if(!row.year||row.archived||row.intake||key(row)!==key(notice)||
     !validDay(checkedOn)||checkedOn<schedule.checkedOn||
     !schedule.sources.some(([,url])=>new URL(url).href===source)||
     !Object.hasOwn(kinds,kind)||!text(note)||!text(revision)||
     !Array.isArray(tags)||!tags.every(t=>Object.hasOwn(formats,t))||
     !Array.isArray(dates)||!dates.every(event)||
     kind==="none"&&(notice.explicitExemption!==true||dates.length||tags.length))
    throw Error("Invalid interview notice for "+row.title);
  // The original links stay in the watch list even after a positive match.
  const sources=[...schedule.sources].sort((a,b)=>Number(new URL(b[1]).href===source)-Number(new URL(a[1]).href===source));
  return {...schedule,kind,label:kinds[kind],tags,dates,note,revision,checkedOn,sources,monitor:true};
}
