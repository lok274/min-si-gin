import {subjects} from "./dse.js";

// Wire order is fixed for v1. No pupil or school identifiers in the share link.
export const slotIds=["bio","chem","phy","ict","econ","bafs","geog","chist","history",
  "clit","elit","design","art","music","ethics","health","pe","living","food","tourism","apl","lang","M1","M2"];
export const slots=["1","2","3","4","5","6","other"];
const ordinary=slotIds.filter(id=>Object.hasOwn(subjects,id));
export const exampleSchool=()=>({version:1,min:2,max:3,slots:{
  bio:["3"],chem:["2"],phy:["1"],econ:["1"],geog:["2"],history:["3"],
  chist:["1"],ict:["2"],art:["3"],bafs:["1"],tourism:["2"],pe:["3"],
  M1:["other"],M2:["1","2"]
}});
const validRecord=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
function invalid(){throw Error("請使用本網站匯出的校本選科表，並核對科數及欄次。");}
export function readSchool(data){
  if(!validRecord(data)||Object.keys(data).length!==4||data.version!==1||
    ![1,2,3].includes(data.min)||![1,2,3].includes(data.max)||data.min>data.max||
    !validRecord(data.slots))invalid();
  const result={version:1,min:data.min,max:data.max,slots:{}};
  for(const [id,values] of Object.entries(data.slots)){
    if(!slotIds.includes(id)||!Array.isArray(values)||!values.length||values.length>slots.length||
      values.some(v=>!slots.includes(v))||new Set(values).size!==values.length)invalid();
    result.slots[id]=slots.filter(v=>values.includes(v));
  }
  if(!Object.keys(result.slots).some(k=>!["M1","M2"].includes(k)))invalid();
  if(!combinations(result).next().value)throw Error("按這些欄次排不到最低選科數目，請核對開科、欄次及科數。");
  return result;
}

export function schoolLink(school,locationHref){
  const table=readSchool(school);
  const token=slotIds.map(id=>slots.reduce((mask,slot,i)=>table.slots[id]?.includes(slot)?mask|(1<<i):mask,0)
    .toString(36).padStart(2,"0")).join("");
  const u=new URL(locationHref);
  if(!["http:","https:"].includes(u.protocol))invalid();
  u.search="?shared=1";
  u.hash=`school=1${table.min}${table.max}${token}`;
  return u.href;
}
export function schoolFromHash(hash){
  if(!/^#school=1[123]{2}[0-9a-z]{48}$/.test(hash)||hash.length!==59)invalid();
  const data={version:1,min:Number(hash[9]),max:Number(hash[10]),slots:{}};
  slotIds.forEach((id,i)=>{
    const mask=parseInt(hash.slice(11+i*2,13+i*2),36);
    if(mask>=128)invalid();
    if(mask)data.slots[id]=slots.filter((_,i)=>mask&(1<<i));
  });
  return readSchool(data);
}
export const planKeys=p=>p.ext?[...p.ids,p.ext]:p.ids.slice();

// At most four subjects. Try a short list first, backtrack when a later choice
// needs the same column. An independent lesson does not reserve a column.
export function arrange(plan,school){
  const keys=planKeys(plan).sort((a,b)=>(school.slots[a]?.length||0)-(school.slots[b]?.length||0));
  const blocks={},used=new Set();
  const visit=i=>{
    if(i===keys.length)return true;
    const id=keys[i];
    const candidates=(school.slots[id]||[]).slice();
    if(candidates.includes(plan.blocks[id]))candidates.unshift(...candidates.splice(candidates.indexOf(plan.blocks[id]),1));
    for(const slot of candidates){
      if(used.has(slot))continue;
      blocks[id]=slot;
      if(slot!=="other")used.add(slot);
      if(visit(i+1))return true;
      used.delete(slot);
      delete blocks[id];
    }
    return false;
  };
  return visit(0)?blocks:null;
}
export function autoAssign(plan,school){
  if(!school)return;
  const matched=arrange(plan,school);
  if(matched){plan.blocks=matched;return;}
  // Keep warnings concrete when the whole set cannot fit, still arrange the
  // subjects that are offered rather than silently dropping any.
  const offered=planKeys(plan).filter(id=>school.slots[id]);
  const partial=arrange({ids:offered,ext:"",blocks:plan.blocks},school)||{};
  plan.blocks=Object.fromEntries(planKeys(plan).map(id=>[id,partial[id]||school.slots[id]?.[0]||"closed"]));
}
export function feasibility(plan,school){
  const keys=planKeys(plan),taken=new Set(),issues=[];
  const min=school?.min??2,max=school?.max??3;
  if(!keys.length)return {status:"empty",message:"尚未選科"};
  if(school&&(plan.ids.length<min||plan.ids.length>max))
    issues.push("選修數目須為 "+(min===max?min:min+" 至 "+max)+" 科");
  let incomplete=false;
  for(const id of keys){
    const slot=plan.blocks[id];
    if(slot==="closed"||(school&&!school.slots[id]))issues.push("有未開辦科目");
    else if(!slot)incomplete=true;
    else if(school&&!school.slots[id].includes(slot))issues.push("不符開科欄次");
    else if(slot!=="other"){
      if(taken.has(slot))issues.push("有科目撞欄");
      taken.add(slot);
    }
  }
  if(issues.length)return {status:"blocked",message:"目前未能安排 · "+[...new Set(issues)].join("、")};
  if(incomplete||(!school&&plan.ids.length<min))return {status:"pending",message:"科數或欄次待核對"};
  return {status:"fit",message:"按已填欄次可排，學額待校方確認"};
}

export function* combinations(school,include=[]){
  const ids=[...ordinary,...["apl","lang"].filter(id=>include.includes(id)||school)]
    .filter(id=>!school||school.slots[id]);
  const extensions=["",...["M1","M2"].filter(id=>!school||school.slots[id])];
  function* select(chosen,start){
    if(chosen.length>=(school?.min??2)){
      for(const ext of extensions){
        const plan={ids:chosen.slice(),ext,blocks:{}};
        if(school){
          const blocks=arrange(plan,school);
          if(!blocks)continue;
          plan.blocks=blocks;
        }
        yield plan;
      }
    }
    if(chosen.length===(school?.max??3))return;
    for(let i=start;i<ids.length;i++){
      if(ids[i]==="food"&&chosen.includes("living"))continue;
      yield* select([...chosen,ids[i]],i+1);
    }
  }
  yield* select([],0);
}
