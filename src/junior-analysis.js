import {referenceFor} from "./junior-reference.js";
import {feasibility,combinations,planKeys} from "./school-grid.js";

export const statusNames={covered:"涵蓋指定科",missing:"尚欠科目",open:"不指定科目",review:"需核對"};
const counts=()=>({covered:0,missing:0,open:0,review:0,short:0});
const selected=p=>p.ids.length||p.ext;
const excluded=p=>p.ids.some(id=>id==="apl"||id==="lang");
export function contrast(row,p){
  const result=referenceFor(row,p.ids,p.ext);
  if(!result)return null;
  // In an unresolved case, a course-specific recognition decision could still
  // change the result. Avoid silently treating unsupported choices as failures.
  if(excluded(p)&&!result.slotsFilled&&!result.conditional){
    return {...result,status:"review",
      explanation:"應用學習或其他語言是否獲認可，請向院校核實。只計可對照的科目時，"+result.explanation};
  }
  return result;
}

export function analyse(courses,plans){
  const totals=plans.map(counts),areas=new Map(),items=[];
  const active=plans.map(p=>Boolean(selected(p)));
  const changes={loss:0,gain:0};
  for(const row of courses){
    const info=plans.map(p=>contrast(row,p));
    if(!info[0]||!info[1])continue;
    if(!areas.has(row.area))areas.set(row.area,{area:row.area,n:0,totals:plans.map(counts)});
    const field=areas.get(row.area);field.n++;
    for(const [i,check] of info.entries()){
      if(!active[i])continue;
      for(const counter of [totals[i],field.totals[i]]){
        counter[check.status]++;
        if(check.status==="open"&&!check.slotsFilled)counter.short++;
      }
    }
    let change="";
    if(active.every(Boolean)){
      if(info[0].status==="covered"&&info[1].status==="missing")change="loss";
      if(info[0].status==="missing"&&info[1].status==="covered")change="gain";
      if(change)changes[change]++;
    }
    items.push({row,info,change});
  }
  return {totals,fields:[...areas.values()].sort((a,b)=>b.n-a.n),items,active,changes};
}

function edits(from,to){
  const remove=from.ids.filter(id=>!to.ids.includes(id));
  const add=to.ids.filter(id=>!from.ids.includes(id));
  const ext=from.ext!==to.ext;
  return {remove,add,ext,count:Math.max(remove.length,add.length)+Number(ext)};
}

// Scan all distinct 1–3 subject combinations permitted by the table, without
// enumerating alternate time assignments. Only run this on an explicit request.
export function alternativesFor(plan,school,row=null){
  const candidate=row?referenceFor(row):null;
  if(row&&(!candidate||candidate.conditional))return {review:true,choices:[]};
  const choices=[];
  for(const option of combinations(school,plan.ids)){
    const change=edits(plan,option);
    if(!row&&!change.count)continue;
    if(!school){
      for(const id of planKeys(option))if(plan.blocks[id])option.blocks[id]=plan.blocks[id];
      if(feasibility(option).status==="blocked")continue;
    }
    if(row){
      // Never introduce an unverified subject to fulfil an admissions slot.
      if(change.add.some(id=>id==="apl"||id==="lang"))continue;
      const info=contrast(row,option);
      if(!info.slotsFilled||info.status==="review")continue;
    }
    choices.push({plan:option,change});
  }
  // Prefer a subject swap over changing the number of subjects on equal cost,
  // and preserve a student's existing maths extension where possible.
  choices.sort((a,b)=>a.change.count-b.change.count||
    Math.abs(a.plan.ids.length-plan.ids.length)-Math.abs(b.plan.ids.length-plan.ids.length)||
    Number(a.change.ext)-Number(b.change.ext)||a.change.remove.length-b.change.remove.length);
  return {review:false,choices:choices.slice(0,3)};
}
