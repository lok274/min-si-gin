import {emptyRecord,encodePlans} from "./plan-records.js";

export const applyTabs={list:"申請清單",find:"找課程",dse:"DSE 配對",updates:"院校更新"};
export const applyViews={...applyTabs,catalogue:"面試實戰",progress:"練習紀錄與倒數"};
export const channels={jupas:"大學聯招（JUPAS）",direct:"非聯招／直接申請",unknown:"途徑待核實"};

// A source register (e.g. iPASS) does not identify an application platform.
// Funding and course codes are not enough to infer an admissions channel.
const directRoutes=new Set(["院校網上入學申請系統（OAA）","VTC 中六入學申請平台","院校直接申請／職訓局",
  "院校直接申請","SSSDP 副學位 · 向院校直接申請"]);
export function applicationChannel({route=""}){
  if(route==="大學聯招（JUPAS）")return "jupas";
  if(directRoutes.has(route))return "direct";
  return "unknown";
}
export function applicationRoute(row){
  return applicationChannel(row)==="unknown"?channels.unknown:row.route;
}

// The preview has course IDs and preference labels only. Copying never moves
// marks, free text, deadlines or a self-assigned application status from S5.
export function shortlist(plan,rows){
  const byIndex=new Map(rows.map(row=>[row.index,row]));
  return plan.saved.map(i=>({row:byIndex.get(i),label:plan.first===i?"首選":plan.backup===i?"後備":""}));
}
export function addChoices(store,choices,selected){
  if(store.shared)return false;
  const valid=new Set(selected);
  const records=new Map(choices.filter(({row})=>valid.has(row.index)).map(({row})=>[row.index,emptyRecord(row)]));
  if(!records.size||records.size!==valid.size)throw Error("請先選擇課程。");
  // Use the existing all-or-nothing backup merge with stable identities.
  return store.merge(encodePlans(records));
}
