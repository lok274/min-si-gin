import {worksheetDevice} from "./worksheet-storage.js";
import {validDay} from "./plan-records.js";

export const careerTabs={role:"職業探索",portfolio:"生涯規劃"};
export const careerPlanKey="min-si-gin.s4-career.v1";
export const values=["幫助別人","發揮創意","動手製作","與人合作","獨立工作","時間穩定","收入穩定","持續學習"];
export const limits={direction:90,strengths:200,example:300,action:300,reflection:300,next:200};
export const newCareerPlan=()=>({direction:"",strengths:"",example:"",values:[],action:"",day:"",done:false,reflection:"",next:""});
export const hasPlan=p=>p.values.length>0||p.day!==""||p.done||Object.keys(limits).some(key=>p[key].trim());

export function transferTask(plan,direction,action,ask){
  const change=plan.direction.trim()&&plan.direction!==direction;
  const replace=action&&plan.action.trim()&&plan.action!==action;
  if((change||replace)&&!ask((action?"將方向改為「"+direction+"」並套用這項任務？":"將探索方向改為「"+direction+"」？原有行動會保留。")+
    (replace?"這會取代目前的行動。":"")))return false;
  plan.direction=direction;
  if(action&&plan.action!==action){
    plan.action=action;
    plan.done=false;
  }
  return true;
}

// The comparison, searches and other years' records never enter the plan.
// Check the shape before displaying a copy saved on this device.
export function readCareerPlan(raw){
  const fail=()=>{throw Error("未能讀取已儲存的計劃。現有內容已保留。");};
  if(typeof raw!=="string"||raw.length>12000)fail();
  let p;
  try{p=JSON.parse(raw);}catch{fail();}
  const clean=newCareerPlan();
  if(!p||typeof p!=="object"||Object.keys(p).length!==Object.keys(clean).length)fail();
  for(const [key,length] of Object.entries(limits)){
    if(typeof p[key]!=="string"||p[key].length>length||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(p[key]))fail();
    clean[key]=p[key];
  }
  if(!Array.isArray(p.values)||p.values.length>3||new Set(p.values).size!==p.values.length||
    p.values.some(value=>!values.includes(value))||typeof p.done!=="boolean"||
    (p.done&&!p.action.trim())||(p.day!==""&&!validDay(p.day)))fail();
  return {...clean,values:p.values,day:p.day,done:p.done};
}

export function careerDevice(shared,storage){
  return worksheetDevice({shared,storage,key:careerPlanKey,name:"中四計劃",
    encode:plan=>JSON.stringify(readCareerPlan(JSON.stringify(plan))),decode:readCareerPlan});
}
