import {subjects} from "./dse.js";

export const subjectNames={...subjects,apl:"應用學習",lang:"其他語言"};
export const extensionNames={M1:"M1 微積分與統計",M2:"M2 代數與微積分"};
export const planNames=["首選","後備"];
export const blockNames={"":"未查選科欄",1:"第 1 欄",2:"第 2 欄",3:"第 3 欄",4:"第 4 欄",5:"第 5 欄",6:"第 6 欄",other:"獨立安排",closed:"未有開辦"};
export const newPlan=()=>({ids:[],ext:"",blocks:{}});
export const newJunior=()=>({step:"intro",grade:3,plans:[newPlan(),newPlan()],checks:[],
  search:"",area:"",group:"",courseQuery:"",target:"JS1801"});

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
export function schoolWarnings(plan){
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
    result.push(items.join("、")+"同在"+blockNames[block]+"。如果每欄只可揀一科，請查另一個時段或改選。");
  if(plan.ids.length<2)result.push("還可以探索其他選修科，實際選科數目按學校安排。");
  if(ids.some(id=>!plan.blocks[id]))result.push("仍有科目未核對選科欄，請參考學校的選科表。");
  return result;
}
export function comparePlans([first,second]){
  const keys=p=>[...p.ids,...(p.ext?[p.ext]:[])];
  const a=keys(first),b=keys(second);
  if(!a.length||!b.length)return null;
  return {common:a.filter(k=>b.includes(k)),onlyFirst:a.filter(k=>!b.includes(k)),onlySecond:b.filter(k=>!a.includes(k))};
}
