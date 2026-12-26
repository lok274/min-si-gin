import {createPlan,maxPlans,planKey} from "./plan-records.js";
import {catalogueRows} from "./course-library.js";
import {escapeHTML} from "./interview-view.js";
import "./planner.css";

const tabs={junior:"初中選科",list:"我的清單",dse:"DSE 配對",match:"課程探索",role:"職業探索",path:"升學路線"};
const icons={
  junior:"M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z M12 6v14",
  list:"M6 3h12v18l-6-4-6 4z M9 7h6",
  dse:"M4 4h16v16H4z M8 8h8 M8 13h1m3 0h1m3 0h1M8 17h1m3 0h1m3 0h1",
  match:"M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
  role:"M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4",
  path:"M4 5h12a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h11M16 16l3 3-3 3"
};
const load={
  junior:()=>import("./junior-view.js").then(m=>m.renderJunior),
  list:()=>import("./plan-list.js").then(m=>m.renderList),
  dse:()=>Promise.all([import("./dse-view.js"),import("./dse.css")]).then(([m])=>m.renderDse),
  match:()=>import("./subject-guide.js").then(m=>m.renderMatch),
  path:()=>import("./education-path.js").then(m=>m.renderPath),
  role:()=>import("./occupation-view.js").then(m=>m.renderOccupation)
};
const rows=catalogueRows.filter(r=>!r.intake&&!r.archived);
const eligible=new Set(rows.map(r=>r.index));
const icon=k=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`;
export function planner({dialog,shared,openDialog,openCourse,search,start,handover}){
  let state={},store=createPlan(rows,{shared:shared()}),origin=null;
  const chips=(active="")=>Object.entries(tabs).map(([key,title])=>
    `<button type="button" data-planner="${key}" ${active===key?'aria-current="page"':""}>${icon(key)}<span>${title}</span>${key==="list"?`<b data-count-plan>${store.records.size}</b>`:""}</button>`).join("");
  const entry=()=>`<nav class="planner-nav planner-home" aria-label="升學規劃">${chips()}</nav>`;
  const label=i=>store.records.has(i)?"查看清單":"＋ 加入清單";
  function tools(index){
    if(!eligible.has(index))return "";
    return `<div class="plan-row plan-commands">
      <button class="outline small" data-bookmark="${index}">${label(index)}</button>
      <button class="back small" data-planner="dse" data-index="${index}">DSE 配對</button>
      <button class="back small" data-planner="path" data-index="${index}">升學路線</button>
    </div>`;
  }
  function refresh(){
    document.querySelectorAll("[data-count-plan]").forEach(b=>b.textContent=store.records.size);
    document.querySelectorAll("[data-bookmark]").forEach(b=>b.textContent=label(Number(b.dataset.bookmark)));
  }
  function save(i){
    if(!store.save(i)){
      alert("清單最多可收藏 "+maxPlans+" 個預設名錄選項，請先核對清單。");return false;
    }
    refresh();
    const status=dialog.querySelector("[data-plan-feedback]");
    if(status)status.textContent=store.warning||"已加入清單 · "+catalogueRows[i].title+(store.remember?"（已記於本機）":"（只限本分頁）");
    return true;
  }
  function reset(){
    state={};origin=null;store=createPlan(rows,{shared:shared()});refresh();
  }
  async function show(tab,index=null,role=""){
    if(!Object.hasOwn(tabs,tab))return;
    origin={tab,index,role};
    openDialog(tab==="junior"?"初中選科":"升學規劃",`<div class="planner">
      <nav class="planner-nav" aria-label="升學規劃工具">${chips(tab)}</nav>
      <p class="plan-feedback" role="status" data-plan-feedback></p>
      <section aria-label="${tabs[tab]}" data-planning="${tab}"><p role="status">正在載入${tabs[tab]}…</p></section></div>`,true);
    const root=dialog.querySelector("[data-planning]");
    const ctx={handover,rows,state,escapeHTML,index,role,store,openCourse,refresh,saveCourse:save,isSaved:i=>store.records.has(i),
      exploreAreas(areas){
        state.match={areas:[...areas],skills:[],styles:[],job:"",year:"",level:"",limit:6,show:true};
        return show("match");
      },
      openPlan:i=>show("list",i),openPath:i=>show("path",i),openMatch:title=>show("match",null,title),
      openRole:(i,title)=>show("role",i,title),openDse:i=>show("dse",i),search,
      async practiceRole(i,position){
        try{
          const {careerLesson}=await import("./career-directory.js");
          if(!root.isConnected||!dialog.open)return;
          const lesson=careerLesson(i,position);
          if(lesson)start(lesson);
        }catch{if(root.isConnected)root.querySelector("[role=status]")?.replaceChildren("練習未能載入，請重試。");}
      }};
    try {
      const render=await load[tab]();
      if(root.isConnected&&dialog.open)render(root,ctx);
    }catch(err){
      if(root.isConnected)root.innerHTML=`<p role="alert">未能載入本頁。請檢查連線，再選一次「${tabs[tab]}」。</p>`;
      console.error(err);
    }
  }
  function action(data){
    if(data.planBack!==undefined&&origin)return show(origin.tab,origin.index,origin.role);
    if(data.bookmark!==undefined){
      const i=Number(data.bookmark);
      if(!store.records.has(i)&&!save(i))return;
      return show("list",i);
    }
    if(data.planner)show(data.planner,data.index===undefined?null:Number(data.index),data.occupationTitle??"");
  }
  function back(){
    return origin?`<button class="path-text" data-plan-back>← 返回${tabs[origin.tab]}</button>`:"";
  }
  dialog.addEventListener("close",()=>{if(!dialog.open)origin=null;});
  window.addEventListener("storage",event=>{
    if(shared()||event.key!==null&&event.key!==planKey)return;
    if(store.remember){
      store.reload();refresh();
      if(dialog.open&&dialog.querySelector('[data-planning="list"]'))show("list");
    }
  });
  return {entry,tools,action,reset,back,
    clear(){
      // Only the explicit device-wide reset can remove a private copy in manual shared mode.
      try {window.localStorage.removeItem(planKey);reset();return true;}
      catch {state={};origin=null;store=createPlan(rows,{shared:shared(),storage:()=>{throw Error("unavailable");}});refresh();return false;}
    }
  };
}
