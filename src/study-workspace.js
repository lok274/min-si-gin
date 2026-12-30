import {escapeHTML} from "./interview-view.js";
import {guideFocus} from "./student-help.js";
import {guideButton} from "./student-tasks.js";
import {maxPlans} from "./plan-records.js";
import {renderDse} from "./dse-view.js";
import {studyTabs,newStudyPlan} from "./study-plan.js";
import {newSearch,renderSearch} from "./study-search.js";
import {compareCourses,renderCourse,routes,yearReminder} from "./study-courses.js";
import {renderStudyPlan} from "./study-worksheet.js";
import "./dse.css";
import "./study-workspace.css";

const modes={dse:"DSE 配對",routes:"升學途徑",plan:"我的計劃"};

export function renderStudy(root,ctx){
  const {rows,tab,state,shared,visit}=ctx;
  const byIndex=new Map(rows.map(row=>[row.index,row]));
  const pair=state.pair??=[];
  state.plan??=newStudyPlan();
  state.mode??="dse";
  const find=q=>root.querySelector(q);
  const dialog=root.closest("dialog");
  const planning=tab==="dse";
  const tabs=Object.entries(studyTabs).map(([id,label])=>
    `<button type="button" data-study-tab="${id}" ${id===tab?'aria-current="page"':""}>${label}</button>`).join("");
  root.innerHTML=`<nav class="study-tabs" aria-label="中五">${tabs}</nav>
    <div class="study-panel">
      <div data-study-base>
        <nav class="study-modes" aria-label="升學規劃">${Object.entries(modes).map(([key,label])=>
          !planning&&key!=="plan"?"":`<button type="button" class="path-text" data-study-mode="${key}">${label}${key==="plan"?'<span data-study-total></span>':""}</button>`).join("")}</nav>
        <div data-study-body></div>
      </div>
      <div data-study-course-panel hidden></div>
      ${shared?'<button type="button" class="outline small" data-study-end>清除並交機</button>':""}
    </div>`;
  const base=find("[data-study-base]"),detail=find("[data-study-course-panel]"),body=find("[data-study-body]");
  const isSaved=i=>state.plan.saved.includes(i);
  let refreshDse,back;
  function sync(){
    find("[data-study-total]").textContent=state.plan.saved.length?`（${state.plan.saved.length}）`:"";
    const tray=find("[data-study-pair]");
    if(tray&&tray.dataset.pair!==pair.join()){
      tray.dataset.pair=pair.join();
      tray.innerHTML=compareCourses(pair.map(i=>byIndex.get(i)),state);
    }
    for(const button of root.querySelectorAll("[data-study-save],[data-dse-save]")){
      const {studySave,dseSave}=button.dataset;
      button.textContent=isSaved(Number(studySave??dseSave))?"查看計劃":"＋ 收藏";
    }
    for(const button of root.querySelectorAll("[data-study-compare]")){
      const chosen=pair.includes(Number(button.dataset.studyCompare));
      button.setAttribute("aria-pressed",String(chosen));
      button.textContent=chosen?"取消比較":pair.length===2?"更換比較課程":"加入比較";
    }
    const link=detail.querySelector("[data-study-pair-link]");
    if(link)link.hidden=!pair.length;
  }
  function saveCourse(i){
    if(!byIndex.has(i)||isSaved(i))return;
    if(state.plan.saved.length>=maxPlans)return alert(`最多收藏 ${maxPlans} 個課程。請先在「我的計劃」移除部分收藏。`);
    state.plan.saved.push(i);
    sync();
    dialog.querySelector("[data-plan-feedback]").textContent=`已收藏到「我的計劃」，共 ${state.plan.saved.length} 個課程。`;
  }
  function showCourse(i,fees=false,button=document.activeElement){
    if(!byIndex.has(i))return;
    back={button,scroll:dialog.scrollTop,compare:button?.dataset.compareOpen};
    state.returnLabel=planning?modes[state.mode]:studyTabs.match;
    visit.detail=i;
    base.hidden=true;
    detail.hidden=false;
    renderCourse(detail,byIndex.get(i),state,fees);
    sync();
    if(fees)guideFocus(find("[data-study-fees]"));
    else {
      dialog.scrollTop=0;
      detail.querySelector("h4").focus({preventScroll:true});
    }
  }
  function closeCourse(){
    delete visit.detail;
    base.hidden=false;
    detail.hidden=true;
    detail.replaceChildren();
    dialog.scrollTop=back.scroll;
    const original=back.compare!==undefined?find(`[data-compare-open="${back.compare}"]`):back.button;
    (original?.isConnected&&base.contains(original)?original:find("[data-study-tab][aria-current]")).focus({preventScroll:true});
  }
  function changeMode(mode,index=null){
    if(!Object.hasOwn(modes,mode))return;
    state.mode=mode;
    if(index!==null){
      state.target=index;
      state.retarget=true;
    }
    if(!planning)return ctx.open("dse");
    delete visit.detail;
    detail.hidden=true;
    detail.replaceChildren();
    base.hidden=false;
    dialog.scrollTop=0;
    find(`[data-study-mode="${mode}"]`).focus({preventScroll:true});
    draw();
  }
  function showPair(){
    if(!planning){
      if(!detail.hidden)closeCourse();
      const tray=find("[data-study-pair]");
      const both=tray.querySelector("details");
      if(both)both.open=true;
      const heading=tray.querySelector("summary,h4");
      return guideFocus(heading||find("#study-query"));
    }
    state.openPair=true;
    return ctx.open("match");
  }
  function draw(){
    refreshDse=null;
    for(const button of root.querySelectorAll("[data-study-mode]")){
      if(planning&&button.dataset.studyMode===state.mode)button.setAttribute("aria-current","page");
      else button.removeAttribute("aria-current");
    }
    body.replaceChildren();
    body.onclick=null;
    const context={state,rows,byIndex,sync,shared};
    if(!planning){
      renderSearch(body,context);
      if(state.openPair){
        delete state.openPair;
        showPair();
      }
    }else if(state.mode==="routes")body.innerHTML=routes(rows);
    else if(state.mode==="plan")renderStudyPlan(body,context);
    else {
      body.innerHTML=`<div class="study-intro"><h3>用預計成績配對課程</h3>${guideButton("dse")}</div>
        <p>先填一科，再按「配對課程」。</p><p class="hint">${yearReminder}</p>
        <div data-study-marks></div>`;
      const retarget=state.retarget;
      delete state.retarget;
      refreshDse=renderDse(find("[data-study-marks]"),{state,rows,visit,escapeHTML,grade:5,studyPair:pair,
        index:state.target??null,resume:!retarget,isSaved,saveCourse,openPlan:()=>changeMode("plan"),
        openCourse:(i,button)=>showCourse(i,false,button),openPath:(i,button)=>showCourse(i,true,button),
        resetDse(){delete state.target;delete state.goals;draw();guideFocus(find("#dse-zh"));}});
      if(retarget&&state.dse.checked)guideFocus(find("#dse-heading"));
    }
    sync();
  }
  // On short screens a browser may reveal just the first line of a
  // text area on Tab. Keep the whole field and its label in view.
  root.addEventListener("focusin",event=>{
    if(event.target.matches("[data-study-field]"))event.target.closest("label").scrollIntoView({block:"nearest",behavior:"instant"});
  });
  root.addEventListener("click",event=>{
    const button=event.target.closest("button");
    if(!button)return;
    const d=button.dataset;
    if(d.dseSave===undefined)dialog.querySelector("[data-plan-feedback]").textContent="";
    if(d.studyEnd!==undefined)return ctx.handover();
    if(d.studyTab){
      if(d.studyTab!==tab)return ctx.open(d.studyTab);
      if(!detail.hidden)closeCourse();
      dialog.scrollTop=0;
      return button.focus({preventScroll:true});
    }
    if(d.studyMode)return changeMode(d.studyMode);
    if(d.studyFind!==undefined)return planning?ctx.open("match"):guideFocus(find("#study-query"));
    if(d.studyLevel){
      state.search={...newSearch(),level:d.studyLevel};
      return ctx.open("match");
    }
    if(d.studyBack!==undefined)return closeCourse();
    if(d.studyPairLink!==undefined)return showPair();
    if(d.studyCompareGoals!==undefined){
      const goals=[state.plan.first,state.plan.backup];
      if(goals.includes(null))return;
      if(pair.some(i=>!goals.includes(i))&&!confirm("用首選和後備取代正在比較的課程？收藏會保留。"))return;
      pair.splice(0,pair.length,...goals);
      return showPair();
    }
    if(d.studyView!==undefined)return showCourse(Number(d.studyView),false,button);
    if(d.studyCheck!==undefined)return changeMode("dse",Number(d.studyCheck));
    if(d.studySave!==undefined){
      const i=Number(d.studySave);
      return isSaved(i)?changeMode("plan"):saveCourse(i);
    }
    if(d.studyCompare!==undefined||d.studyRemove!==undefined){
      const i=Number(d.studyCompare??d.studyRemove);
      if(pair.includes(i))pair.splice(pair.indexOf(i),1);
      else if(pair.length<2)pair.push(i);
      else return showPair();
      sync();
      refreshDse?.();
      if(pair.length===2||d.studyRemove!==undefined)return showPair();
      button.scrollIntoView({block:"nearest",behavior:"instant"});
    }
  });
  draw();
  if(ctx.resume&&byIndex.has(visit.detail))showCourse(visit.detail);
}
