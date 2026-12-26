import {hongKongDay} from "./interview-calendar.js";

export const planKey="min-si-gin.study-plan.v1";
export const stages=["考慮中","準備申請","已遞交","已獲面試邀請","已完成面試","已獲取錄","已結束"];
export const tasks=["核對入學及指定科目要求","確認報名限期及繳費方式","備妥證明、作品或其他指定文件","練習報讀動機及個人例子","核對通知、時間及交通"];
export const maxPlans=50;
export const identity=r=>JSON.stringify([r.institution,r.code||"",r.title,r.year||""]);
export function validDay(value) {
  if (typeof value!=="string" || !/^20\d\d-\d\d-\d\d$/.test(value)) return false;
  const date=new Date(value+"T00:00:00Z");
  return !isNaN(date) && date.toISOString().startsWith(value);
}
export function daysUntil(value,today=hongKongDay()) {
  if(!validDay(value)||!validDay(today)) return null;
  return (Date.parse(value)-Date.parse(today))/86400000;
}
export function countdown(day,today) {
  const n=daysUntil(day,today);
  if(n===null)return "尚未設定";
  if(n===0)return "今日";
  return n<0 ? "已過 "+(-n)+" 日" : "尚餘 "+n+" 日";
}
export function nextEvent(row,today=hongKongDay()) {
  return row.schedule.dates.filter(e=>(e.end??e.date)>=today).sort((a,b)=>a.date.localeCompare(b.date))[0];
}
export function emptyRecord(row){
  return {id:identity(row),stage:0,date:"",deadline:"",done:[]};
}
export function encodePlans(records) {
  return JSON.stringify({format:"min-si-gin.plan",version:1,items:[...records.values()].map(({id,stage,date,deadline,done})=>({id,stage,date,deadline,done}))},null,2);
}
const validIndex=(array,i)=>Number.isInteger(i)&&i>=0&&i<array.length;
export function decodePlans(text,rows) {
  if(typeof text!=="string"||text.length>160000) throw Error("檔案過大或格式錯誤");
  const input=JSON.parse(text);
  if(input?.format!=="min-si-gin.plan"||input.version!==1||!Array.isArray(input.items)||input.items.length>maxPlans)
    throw Error("清單版本不符");
  const known=new Map(rows.map(r=>[identity(r),r.index]));
  const out=new Map(), seen=new Set();
  for(const obj of input.items){
    const {id,stage,date,deadline,done}=obj;
    if(typeof id!=="string"||id.length>2000||seen.has(id)||!validIndex(stages,stage)||
      ![date,deadline].every(d=>d===""||validDay(d))||!Array.isArray(done)||new Set(done).size!==done.length||
      done.some(i=>!validIndex(tasks,i))) throw Error("格式或內容不符");
    seen.add(id);
    if(known.has(id))out.set(known.get(id),{id,stage,date,deadline,done});
  }
  return {records:out,missing:seen.size-out.size};
}

// Access device storage only inside the non-shared branch, including on fallback.
export function createPlan(rows,{shared=false,storage=()=>window.localStorage}={}) {
  const index=new Map(rows.map(r=>[r.index,r]));
  let records=new Map(),warning="",remember=false,baseline;
  function reload(){
    if(shared)return;
    try{
      const raw=storage().getItem(planKey);
      const parsed=raw===null?{records:new Map(),missing:0}:decodePlans(raw,rows);
      records=parsed.records;
      baseline=raw;
      remember=raw!==null;
      warning=parsed.missing ? "名錄已更新，有 "+parsed.missing+" 項舊課程無法對應。請重新核對後再儲存。" : "";
      if(parsed.missing) remember=false;
    }catch{
      remember=false;
      warning="本機清單無法讀取。現只保留在這個分頁，原有資料未覆寫。";
    }
  }
  reload();
  function persist(){
    if(shared||!remember)return;
    try{
      if(storage().getItem(planKey)!==baseline){
        remember=false;warning="另一個分頁已更改清單，目前改動只留在這個分頁。請備份或重載後核對。";return;
      }
      const next=encodePlans(records);
      storage().setItem(planKey,next);
      baseline=next;warning="";
    }catch{remember=false;warning="本機儲存失敗，改動只留在這個分頁。";}
  }
  return {
    shared,get records(){return records;},get warning(){return warning;},get remember(){return remember;},
    reload,
    setRemember(on,replace=false){
      if(shared)return false;
      try{
        const latest=storage().getItem(planKey);
        if(!replace && latest!==baseline){
          warning="另一分頁的清單與這裡不同，未有取代。請先備份再重新載入。";
          remember=false; return false;
        }
        if(on){baseline=latest;remember=true;persist();return remember;}
        storage().removeItem(planKey);
        baseline=null;remember=false;warning="";
        return true;
      }catch{remember=false;warning="未能更新本機儲存，請檢查瀏覽器的網站資料。";return false;}
    },
    save(i){
      if(records.has(i))return true;
      if(records.size>=maxPlans||!index.has(i))return false;
      records.set(i,emptyRecord(index.get(i)));persist();return true;
    },
    remove(i){if(records.delete(i))persist();},
    update(i,fields){
      const prev=records.get(i);
      if(!prev)return false;
      const parsed=decodePlans(encodePlans(new Map([[i,{...prev,...fields,id:prev.id}]])),[index.get(i)]);
      records.set(i,parsed.records.get(i));persist();return true;
    },
    merge(incoming){
      if(shared)return false;
      const {records:items,missing}=decodePlans(incoming,rows);
      // Never overwrite an existing application's dates or checklist.
      const next=new Map([...items,...records]);
      if(next.size>maxPlans)throw Error("合併後超出上限");
      const added=next.size-records.size;
      records=next;persist();
      return {added,missing,duplicates:items.size-added};
    },
    clear(){ records.clear(); if(remember)return this.setRemember(false);return true; }
  };
}
