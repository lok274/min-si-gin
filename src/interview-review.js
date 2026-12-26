import { applyNotice } from "./interview-notices.js";
import { enrichInterview } from "./interview-evidence.js";
import { interviewStatus } from "./programmes.js";
import { pendingIntake } from "./intake-changes.js";
import { jupasDetails } from "./interview-jupas.js";
import { diplomaDetails } from "./interview-diploma.js";
import { directDetails } from "./interview-direct.js";
import { collegeDetails } from "./interview-colleges.js";

export const checkedOn = "2026-12-26";
export const kinds = {
  required:"須面試", invited:"按甄選邀請面試", possible:"或有面試或測試",
  exception:"個別情況安排面試", none:"名錄列明無面試，僅供模擬練習", unknown:"面試安排待核實",
  conflict:"官方資料有差異", assessment:"另設評核"
};
export const formats = {
  group:"設小組面試", portfolio:"作品集", written:"筆試", test:"其他測試", audition:"試演或試音", physical:"體能測試"
};

function uniqueSources(sources) {
  return sources.filter(([,url],i) => sources.findIndex(([,other]) => url===other)===i);
}

// Admission status and assessment formats are independent. A group interview
// can be selective. A fitness test alone never implies an interview.
export function interviewReview(row, original) {
  if (row.intake) {
    const {url,label,note}=row.intake;
    return {kind:"changed",label,note,tags:[],dates:[],checkedOn,sources:[["院校課程異動公告",url]]};
  }
  const jupas = row.route.includes("JUPAS");
  const raw = row.archived ? null : pendingIntake(row) ??
    (jupas ? jupasDetails(row) : diplomaDetails(row) ?? directDetails(row) ?? collegeDetails(row));
  const supplement = enrichInterview(row, raw);
  const fallback = interviewStatus(row.interview || original);
  const kind = supplement?.conflict ? "conflict" : supplement?.kind ??
    Object.keys(kinds).find(k => kinds[k] === fallback) ?? "unknown";
  const tags = [...new Set(supplement?.tags ?? [])];
  const primary = row.sources.filter(([,url])=>url.includes("www.jupas.edu.hk/tc/programme/"));
  const sources = uniqueSources([
    ...primary,...(supplement?.sources ?? []),...(row.review?.sources ?? [])
  ]);
  if (!sources.length) sources.push(row.sources[0]);
  const note = supplement?.note || (kind==="none" ? "聯招課程頁列明毋須面試。練習內容不代表正式收生要求。" : kind==="unknown"
    ? "未查到本課程的確實面試要求，請向院校核實。沒有公布安排不代表毋須面試。"
    : original);
  const label = row.code?.startsWith("8C113-") && kind==="required" ? "首志願須面試" : kinds[kind];
  return applyNotice(row,{kind,label,tags,dates:supplement?.dates ?? [],note,sources,
    checkedOn:row.archived ? null : checkedOn,info:supplement?.info??[],
    revision:supplement?.revision,monitor:Boolean(supplement?.monitor)},kinds,formats);
}

export function scheduleCaption(schedule) {
  return [schedule.label,...schedule.tags.map(tag=>formats[tag])].join(" · ");
}
