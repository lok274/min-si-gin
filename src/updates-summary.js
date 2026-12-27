import notices from "../data/interview-updates.json" with {type:"json"};
import {reviewWarning} from "./interview-view.js";
import {hongKongDay} from "./interview-calendar.js";

// Match the identity and revision already checked by applyNotice, including year and route.
// A source fetch, a check date or a keyword alone is not a verified change.
const noticeKey=({institution,code,title,year,route},s)=>JSON.stringify([
  institution,code||"",title,year,route,s.checkedOn,s.kind,s.revision
]);
const published=new Set(notices.map(n=>noticeKey(n,n)));
export const hasNotice=row=>Boolean(!row.archived&&!row.intake&&row.schedule.monitor&&
  published.has(noticeKey(row,row.schedule)));

export function needsAttention(row,day=hongKongDay()) {
  return !row.archived && !row.intake && Boolean(hasNotice(row)||row.schedule.revision||
    row.schedule.kind==="conflict"||row.formerTitles?.length||row.review||reviewWarning(row,day));
}
export function savedAlerts(rows,store,day=hongKongDay()) {
  if(!store.records.size)return 0;
  return rows.filter(r=>store.records.has(r.index)&&needsAttention(r,day)).length;
}
