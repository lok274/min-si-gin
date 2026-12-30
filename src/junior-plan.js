import {readSchool,autoAssign,planKeys} from "./school-grid.js";
import {subjects} from "./dse.js";

export const subjectNames={...subjects,apl:"應用學習",lang:"其他語言"};
export const extensionNames={M1:"M1 微積分與統計",M2:"M2 代數與微積分"};
export const planNames=["首選","後備"];
export const blockNames={"":"未查選科欄",1:"第 1 欄",2:"第 2 欄",3:"第 3 欄",4:"第 4 欄",5:"第 5 欄",6:"第 6 欄",other:"獨立安排",closed:"未有開辦"};
export const newPlan=()=>({ids:[],ext:"",blocks:{}});
export const newJunior=()=>({step:"intro",grade:3,school:null,offered:false,plans:[newPlan(),newPlan()],checks:[],
  search:"",area:"",group:"",courseQuery:"",target:"JS1801"});

// An activity search must not hide unrelated electives when switching to the
// full list. Keep both sets of filters in memory, never in the school link.
export function choiceStep(s,step){
  if(s.step===step)return;
  if(s.step==="activity"||s.step==="pick"){
    s.filters??={};
    s.filters[s.step]={search:s.search,area:s.area,group:s.group};
  }
  if(step==="activity"||step==="pick"){
    Object.assign(s,s.filters?.[step]??{search:"",area:"",group:""});
  }
  s.step=step;
}

const technology=id=>id==="food"||id==="living";
export function toggleSubject(plan,id){
  if(!Object.hasOwn(subjectNames,id))throw Error("無效的選修科");
  const i=plan.ids.indexOf(id);
  if(i!==-1){
    plan.ids.splice(i,1);
    delete plan.blocks[id];
    return "已移除"+subjectNames[id]+"。";
  }
  if(technology(id)&&plan.ids.some(technology))return "科技與生活只算一科。請先移除原有分支，再揀另一個。";
  if(plan.ids.length>=3)return "這個練習每個組合最多放三科。請先取消一科，或放入另一個組合。";
  plan.ids.push(id);
  return "已加入"+subjectNames[id]+"。";
}
export function switchExtension(plan,id){
  if(id!==""&&!Object.hasOwn(extensionNames,id))throw Error("無效的延伸單元");
  if(plan.ext!==id)delete plan.blocks[plan.ext];
  plan.ext=id;
}
export function setBlock(plan,id,value){
  if(!id||!(plan.ids.includes(id)||id===plan.ext)||!Object.hasOwn(blockNames,value))
    throw Error("請重新選擇科目及選科欄");
  if(value)plan.blocks[id]=String(value);
  else delete plan.blocks[id];
}
export function schoolWarnings(plan,school=null){
  const ids=plan.ext?[...plan.ids,plan.ext]:plan.ids;
  if(!ids.length)return [];
  const name=id=>subjectNames[id]??id;
  const result=[];
  const slots=new Map();
  for(const id of ids){
    const block=plan.blocks[id];
    if(block==="closed")result.push(name(id)+"在這個方案標為未開辦，請另選科目或問老師有沒有其他安排。");
    if(!block||block==="closed"||block==="other")continue;
    if(!slots.has(block))slots.set(block,[]);
    slots.get(block).push(name(id));
  }
  for(const [block,items] of slots)if(items.length>1)
    result.push(items.join("、")+"同在"+blockNames[block]+"。每欄只可揀一科的話，請改欄或換科。");
  if(school&&(plan.ids.length<school.min||plan.ids.length>school.max))result.push("校本選修數目須為 "+(school.min===school.max?school.min:school.min+" 至 "+school.max)+" 科。");
  if(!school&&plan.ids.length<2)result.push("還可以探索其他選修科，實際選科數目按學校安排。");
  if(ids.some(id=>!plan.blocks[id]))result.push("仍有科目未核對選科欄，請參考學校的選科表。");
  return result;
}
export function comparePlans([first,second]){
  const keys=p=>[...p.ids,...(p.ext?[p.ext]:[])];
  const a=keys(first),b=keys(second);
  if(!a.length||!b.length)return null;
  return {common:a.filter(k=>b.includes(k)),onlyFirst:a.filter(k=>!b.includes(k)),onlySecond:b.filter(k=>!a.includes(k))};
}
function invalid(){throw Error("選科組合格式不符，請重新匯入有效的備份。");}
function checkRecord(value,allowed){
  if(!value||typeof value!=="object"||Array.isArray(value)||Object.keys(value).some(k=>!allowed.includes(k)))invalid();
}
function readSelection(data,school){
  checkRecord(data,["ids","ext","blocks"]);
  if(!Array.isArray(data.ids)||data.ids.length>3||new Set(data.ids).size!==data.ids.length||
     data.ids.some(id=>typeof id!=="string"||!Object.hasOwn(subjectNames,id))||
     data.ids.filter(technology).length>1||!["","M1","M2"].includes(data.ext))invalid();
  const plan={ids:data.ids.slice(),ext:data.ext,blocks:{}};
  checkRecord(data.blocks,planKeys(plan));
  for(const [id,value] of Object.entries(data.blocks)){
    if(typeof value!=="string"||!value||!Object.hasOwn(blockNames,value))invalid();
    if(school&&!(school.slots[id]||["closed"]).includes(value))invalid();
    setBlock(plan,id,value);
  }
  if(school&&planKeys(plan).some(id=>!plan.blocks[id]))autoAssign(plan,school);
  return plan;
}
function checkedJunior(data){
  checkRecord(data,["school","grade","plans","checks","target"]);
  if(![1,2,3].includes(data.grade)||!Array.isArray(data.plans)||data.plans.length!==2||
     !Array.isArray(data.checks)||data.checks.length>4||new Set(data.checks).size!==data.checks.length||
     !data.checks.every(i=>[0,1,2,3].includes(i))||
     typeof data.target!=="string"||(data.target!==""&&!/^JS[A-Z0-9]{4}$/.test(data.target)))invalid();
  const school=data.school===null?null:readSchool(data.school);
  return {school,grade:data.grade,plans:data.plans.map(p=>readSelection(p,school)),
    checks:data.checks.slice(),target:data.target};
}

// Persist only the deliberate selection, never queries, transient charts or QR drafts.
export function exportJunior(state){
  if(!state)return null;
  const {school,grade,plans,checks,target}=state;
  return checkedJunior({school:school??null,grade,plans,checks,target});
}
export function importJunior(data){
  return data===null?newJunior():{...newJunior(),...checkedJunior(data),step:"compare"};
}

// Only suggest a single change that leaves all other choices in place.
export function freeBlocks(plan,id,school){
  if(!school)return [];
  const taken=planKeys(plan).filter(key=>key!==id).map(key=>plan.blocks[key]);
  return (school.slots[id]||[]).filter(n=>n!==plan.blocks[id]&&(n==="other"||!taken.includes(n)));
}

export function replacements(plan,id,school){
  if(!plan.ids.includes(id))return [];
  const kept=plan.ids.filter(key=>key!==id);
  return Object.keys(subjectNames).filter(key=>!plan.ids.includes(key)&&
    !(technology(key)&&kept.some(technology))&&
    (!school||freeBlocks({...plan,ids:kept},key,school).length));
}
