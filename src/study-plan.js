import {identity,maxPlans,validDay} from "./plan-records.js";
import {worksheetDevice} from "./worksheet-storage.js";

export const studyTabs={dse:"升學規劃",match:"課程探索"};
export const studyPlanKey="min-si-gin.s5-study.v1";
export const newStudyPlan=()=>({saved:[],first:null,backup:null,reason:"",action:"",day:"",done:false});
export const hasStudyPlan=p=>!!(p.saved.length||p.reason.trim()||p.action.trim()||p.day);
export const noteLimit=300;

// Row zero is a valid course. Never assign a target just because it was saved.
export function setGoal(plan,key,index){
  if(!["first","backup"].includes(key)||!plan.saved.includes(index))return;
  const other=key==="first"?"backup":"first";
  if(plan[other]===index)plan[other]=plan[key];
  plan[key]=plan[key]===index?null:index;
}
export function removeChoice(plan,index){
  plan.saved=plan.saved.filter(i=>i!==index);
  for(const key of ["first","backup"])if(plan[key]===index)plan[key]=null;
}

// Only the selected courses and written plan enter a private copy. Stable
// course identities include the intake year, even when a code is reused.
export function studyDevice(rows,shared,storage){
  const ids=new Map(rows.map(row=>[row.index,identity(row)]));
  const indices=new Map(rows.map(row=>[identity(row),row.index]));
  const fail=()=>{throw Error("未能讀取中五升學計劃。現有內容已保留。");};
  function decode(raw){
    if(typeof raw!=="string"||raw.length>120000)fail();
    let p;
    try{p=JSON.parse(raw);}catch{fail();}
    if(!p||typeof p!=="object"||Object.keys(p).length!==Object.keys(newStudyPlan()).length||
        !Array.isArray(p.saved)||p.saved.length>maxPlans||new Set(p.saved).size!==p.saved.length||
        ![p.first,p.backup].every(id=>id===null||p.saved.includes(id))||
        (p.first!==null&&p.first===p.backup))fail();
    for(const text of [p.reason,p.action]){
      if(typeof text!=="string"||text.length>noteLimit||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(text))fail();
    }
    if(typeof p.done!=="boolean"||(p.done&&!p.action.trim())||(p.day!==""&&!validDay(p.day)))fail();
    if(p.saved.some(id=>!indices.has(id)))throw Error("部分課程或學年已更改，無法完整載入。請重新核對，現有內容已保留。");
    return {...p,saved:p.saved.map(id=>indices.get(id)),first:indices.get(p.first)??null,backup:indices.get(p.backup)??null};
  }
  function encode({saved,first,backup,reason,action,day,done}){
    const raw=JSON.stringify({saved:saved.map(index=>ids.get(index)),
      first:first===null?null:ids.get(first),backup:backup===null?null:ids.get(backup),reason,action,day,done});
    decode(raw);
    return raw;
  }
  return worksheetDevice({shared,key:studyPlanKey,name:"中五升學計劃",storage,encode,decode});
}
