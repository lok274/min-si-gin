import {layoutChoices} from "./reading-tools.js";
import {continuation} from "./learning-progress.js";
import "./learning-progress.css";
import {guideButton} from "./student-tasks.js";
import {newProgress} from "./progress-data.js";
import {audiences,entryGuide,fairLabel,focusNames,homeMode,homeTools,interestsOnly,missionLabel,suggestAreas,toolOrder} from "./study-entry.js";
import {newJunior,choiceStep} from "./junior-plan.js";
import {savedAlerts} from "./updates-summary.js";
import {portfolioKey,newProfile} from "./portfolio-base.js";
import {studyPlanKey,studyTabs,studyDevice} from "./study-plan.js";
import {applyTabs,applyViews,shortlist} from "./application-plan.js";
import {careerPlanKey,careerTabs} from "./career-plan.js";
import {createPlan,maxPlans,planKey} from "./plan-records.js";
import {catalogueRows} from "./course-library.js";
import {escapeHTML} from "./interview-view.js";
import "./planner.css";

const tabs={junior:"初中選科",match:"課程探索",role:"職業探索",dse:"DSE 配對",path:"升學路線",list:"我的清單",progress:"面試訓練",updates:"院校更新",portfolio:"生涯檔案"};
const icons={
  portfolio:"M4 4h5l2 3h9v13H4z M8 11h8 M8 15h5",
  progress:"M3 4v16h18 M7 15l4-5 3 2 6-8 M15 4h5v5",
  updates:"M4 17h16l-2-3V9a6 6 0 0 0-12 0v5z M10 20h4 M12 3V1",
  junior:"M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z M12 6v14",
  list:"M6 3h12v18l-6-4-6 4z M9 7h6",
  dse:"M4 4h16v16H4z M8 8h8 M8 13h1m3 0h1m3 0h1M8 17h1m3 0h1m3 0h1",
  match:"M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
  role:"M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4",
  path:"M4 5h12a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h11M16 16l3 3-3 3"
};
const load={
  find:()=>import("./application-search.js").then(m=>m.renderApplicationSearch),
  progress:()=>import("./progress.js").then(m=>m.renderProgress),
  portfolio:()=>import("./portfolio-view.js").then(m=>m.renderPortfolio),
  updates:()=>import("./updates.js").then(m=>m.renderUpdates),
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
// Keep a stable course/action pair, not DOM nodes or submitted form values.
const cardKeys={junior:"data-j-subject",updates:"data-update-index",list:"data-application",find:"data-apply-course",match:"data-guide-result",path:"data-route-index",dse:"data-dse-index"};
function trackCard(root,visit,tab){
  const key=cardKeys[tab];
  const dialog=root.closest("dialog");
  const menu=dialog.querySelector(".tool-switch");
  function rememberSections(){
    visit.sections=Array.from(root.querySelectorAll("details"),(node,index)=>{
      if(!node.open||node.matches(".plan-check"))return null;
      const id=key&&node.closest(`[${key}]`)?.getAttribute(key);
      return {index,key,id,label:node.querySelector("summary")?.textContent};
    }).filter(Boolean);
  }
  menu?.querySelector("summary").addEventListener("click",()=>{
    if(menu.open)return;
    visit.scroll=dialog.scrollTop;
    rememberSections();
    visit.focus="menu";
  });
  root.addEventListener("click",event=>{
    const button=event.target.closest("button");
    const card=key&&button?.closest(`[${key}]`);
    const action=button?.getAttributeNames().find(k=>k.startsWith("data-"));
    delete visit.focus;
    if(button)rememberSections();
    visit.scroll=dialog.scrollTop;
    if(!action)return;
    const attr=(element,key)=>`[${key}="${CSS.escape(element.getAttribute(key))}"]`;
    const selector=(card?attr(card,key)+" ":"")+"button"+attr(button,action);
    if(root.querySelectorAll(selector).length===1){
      visit.focus=selector;
      visit.y=button.getBoundingClientRect().top-dialog.getBoundingClientRect().top;
    }
  },true);
  // Escape and the native close button do not go through a card's click handler.
  return ()=>{
    rememberSections();
    delete visit.focus;
    if(dialog.open)visit.scroll=dialog.scrollTop;
  };
}
function restoreLocation(root,visit){
  const dialog=root.closest("dialog");
  const menu=visit.focus==="menu";
  const target=menu?dialog.querySelector(".tool-switch summary"):visit.focus&&root.querySelector(visit.focus);
  delete visit.focus;
  if(visit.sections?.length){
    const sections=root.querySelectorAll("details");
    for(const {index,key,id,label} of visit.sections){
      const node=sections[index];
      if(id!==undefined&&node?.closest(`[${key}]`)?.getAttribute(key)!==id)continue;
      if(node&&label&&node.querySelector("summary")?.textContent===label)node.open=true;
    }
    delete visit.sections;
  }
  if(!menu&&target){
    for(let section=target.closest("details");section;section=section.parentElement?.closest("details"))section.open=true;
  }
  if(visit.scroll!==undefined)dialog.scrollTop=visit.scroll;
  (target||root).focus({preventScroll:true});
  if(menu&&target){
    // WebKit can pan to a sticky summary after focus, despite preventScroll.
    // Restore after the focus paint unless the student has already continued.
    const saved=dialog.scrollTop;
    const pending=new AbortController();
    for(const type of ["pointerdown","keydown","wheel","touchmove"]){
      dialog.addEventListener(type,()=>pending.abort(),{once:true,passive:true,signal:pending.signal});
    }
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(!pending.signal.aborted&&document.activeElement===target&&!target.parentElement.open)dialog.scrollTop=saved;
      pending.abort();
    }));
    return;
  }
  if(!target)return;
  const bounds=dialog.getBoundingClientRect();
  dialog.scrollTop+=target.getBoundingClientRect().top-bounds.top-visit.y;
  const box=target.getBoundingClientRect();
  const top=Math.max(dialog.querySelector(".dialog-head").getBoundingClientRect().bottom,
    root.querySelector(".jr-steps,.career-tabs,.study-tabs")?.getBoundingClientRect().bottom??0);
  if(box.top<top||box.bottom>bounds.bottom)target.scrollIntoView({block:"center",behavior:"instant"});
}

export function planner({dialog,shared,openDialog,openCourse,openPractice,practiceTile,search,start,handover,pausedPractice,changeMode,initialGrade}){
  let state={},store=createPlan(rows,{shared:shared()}),origin=null;
  const initialAudience=Object.keys(audiences).find(key=>audiences[key].grade&&String(audiences[key].grade)===initialGrade)??"";
  // Each focused worksheet is private to its year. The full portfolio must
  // never read or persist another year's choices, marks or notes.
  let choiceState={},careerState={},studyState={};
  let audience=initialAudience,trail=[],captureVisit,visitsHidden=false;
  const grade=()=>audiences[audience]?.grade;
  const heading=()=>focusNames[homeMode(grade())];
  const focused=()=>Boolean(heading());
  const visits=new Map();
  // Game progress is private to this tab, separate from the portfolio and
  // junior tool (including its two-subject comparison and school timetable).
  const games=new Map();
  let trip;
  function forgetGames(){games.clear();trip=undefined;}
  function remember(entry){
    // The two S3 doors share choices but resume different screens. In
    // particular, a visit to the fair must not displace a timetable.
    if(entry.choice){
      const step=choiceState.junior.step;
      entry={...entry,visit:{...entry.visit,step}};
    }
    const key=entry.apply?"apply-"+entry.tab:entry.study?"study-"+entry.tab:entry.career?"career-"+entry.tab:entry.choice?(entry.visit.step==="activity"?"activity":"choice"):entry.tab;
    visits.delete(key);
    visits.set(key,entry);
  }
  function progressCard(){
    const choosing=grade()===3,career=grade()===4,study=grade()===5,applying=grade()===6;
    const items=[...visits.values()].reverse().filter(entry=>{
      if(applying||entry.apply)return applying&&entry.apply;
      if(study||entry.study)return study&&entry.study;
      if(career||entry.career)return career&&entry.career;
      return entry.visit.fair||(choosing?entry.choice:!focused()&&!entry.choice);
    });
    const context=study?studyState:career?careerState:choosing?choiceState:state;
    const card=continuation(visitsHidden?[]:items,context,store.records.size,applying?applyViews:study?studyTabs:career?careerTabs:tabs,focused()&&!applying?null:pausedPractice(),shared(),focused());
    return visitsHidden&&items.length?card+'<button type="button" class="path-text" data-toggle-visits aria-expanded="false">顯示進度</button>':card;
  }
  function refreshProgress(){
    const label=document.querySelector("[data-fair-label]");
    if(label)label.textContent=fairLabel(!visitsHidden&&games.get(grade()));
    const mission=document.querySelector("[data-mission-label]");
    if(mission)mission.textContent=missionLabel(!visitsHidden&&games.get(grade()));
    const panel=document.querySelector("[data-learning-progress]");
    if(!panel)return;
    const open=panel.querySelector("details[open]");
    panel.innerHTML=progressCard();
    const details=panel.querySelector("details");
    if(open&&details)details.open=true;
  }
  const keys=Object.keys(tabs);
  const chip=(key,menu=false)=>`<button type="button" ${menu===true?"data-switch-tool":""} data-planner="${key}">${icon(key)}<span>${tabs[key]}</span>${key==="list"?`<b data-count-plan>${store.records.size}</b>`:""}</button>`;
  const chips=active=>toolOrder(keys,audience).filter(key=>key!==active).map(key=>chip(key,true)).join("");
  const homeNav=()=>homeTools(audience,keys,chip,!visitsHidden&&games.get(grade()));
  const alertText=()=>{
    const n=savedAlerts(rows,store);
    return n?"收藏待看 "+n+" 項，前往院校更新 →":"";
  };
  const entry=()=>`<div class="entry-guide" data-planner-home><div data-learning-progress>${progressCard()}</div>${entryGuide(audience)}
    <nav class="planner-home" aria-label="${heading()??"升學規劃"}" aria-live="polite">${homeNav()}</nav>
    ${focused()?"":`<button class="path-text saved-alert" type="button" data-saved-alert>${alertText()}</button>`}</div>`;
  function selectAudience(id){
    if(id!==""&&!Object.hasOwn(audiences,id))return;
    const teacherChanged=(audience==="teacher")!==(id==="teacher");
    const before=homeMode(grade());
    audience=id;
    if(before!==homeMode(grade())){
      changeMode();
      return;
    }
    if(teacherChanged)for(const more of document.querySelectorAll(".tile-more"))more.open=id==="teacher";
    const note=document.querySelector("[data-teacher-note]");
    if(note&&id!=="teacher")note.hidden=true;
    for(const b of document.querySelectorAll("[data-audience]"))b.setAttribute("aria-pressed",String(b.dataset.audience===id));
    const nav=document.querySelector(".planner-home");
    if(nav)nav.innerHTML=homeNav();
    const directory=document.querySelector("details.course-section");
    if(directory){
      directory.open=!(grade()<=5);
      directory.querySelector("summary").hidden=!(grade()<=5);
    }
    const title=document.querySelector("[data-study-title]");
    if(title)title.textContent=audiences[id]?.label??"中一至中六";
  }
  function changeJuniorGrade(n){
    if(grade()>3 || audience==="teacher")return;
    selectAudience(Object.keys(audiences).find(id=>audiences[id].grade===n));
    const nav=dialog.querySelector(".planner-nav");
    if(nav)nav.innerHTML=chips("junior");
  }
  function enter(id){
    if(grade()===6)return id==="catalogue"?openPractice():show(id);
    if(grade()===4||grade()===5)return show(id);
    if(grade()===3){
      if(id!=="activity"&&id!=="junior")return;
      const current=choiceState.junior??=newJunior();
      choiceStep(current,id==="activity"?"activity":"pick");
      return show("junior");
    }
    if(id==="catalogue"||id==="teacher"){
      const search=document.querySelector("#catalog-search");
      if(!search)return;
      const courses=search.closest("details.course-section");
      if(courses)courses.open=true;
      search.focus({preventScroll:true});
      search.closest(".course-section")?.scrollIntoView({block:"start"});
      const text=document.querySelector("[data-teacher-note]");
      if(text)text.hidden=id!=="teacher";
      return;
    }
    if(id==="junior"||id==="school"){
      const current=state.junior??=newJunior();
      if(id==="school"){current.step="school";}
      else current.step=grade()<=3?"pick":"intro";
      return show("junior");
    }
    return show(id);
  }
  const label=i=>store.records.has(i)?"查看清單":"＋ 加入清單";
  function tools(index){
    if(!eligible.has(index))return "";
    return `<div class="plan-row plan-commands">
      <button class="outline small" data-bookmark="${index}">${label(index)}</button>
      <button class="back small" data-planner="dse" data-index="${index}">DSE 配對</button>
      ${grade()===6?`<button class="back small" data-planner="updates" data-index="${index}">院校更新</button>`:
        `<button class="back small" data-planner="path" data-index="${index}">升學路線</button>`}
    </div>`;
  }
  function refresh(){
    if(!store.records.has(state.practiceChoice))delete state.practiceChoice;
    document.querySelectorAll("[data-saved-alert]").forEach(b=>b.textContent=alertText());
    document.querySelectorAll("[data-count-plan]").forEach(b=>b.textContent=store.records.size);
    document.querySelectorAll("[data-bookmark]").forEach(b=>b.textContent=label(Number(b.dataset.bookmark)));
    const saved=document.querySelector("[data-apply-saved]");
    if(saved)saved.innerHTML=practiceChoices();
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
  function reset(storage,keepAudience=false){
    state={};choiceState={};careerState={};studyState={};origin=null;trail=[];captureVisit=null;visitsHidden=false;visits.clear();forgetGames();
    store=createPlan(rows,{shared:shared(),storage});
    selectAudience(keepAudience?audience:initialAudience);refresh();refreshProgress();
  }
  async function showFair(year,mode){
    if(grade()>=4||![1,2,3].includes(year))return;
    if(origin?.choice){captureVisit?.();remember(origin);}
    trail=[];captureVisit=null;origin=null;
    openDialog("校園嘉年華",'<section class="fair" aria-busy="true"><p role="status">正在準備攤位…</p></section>',true);
    const root=dialog.querySelector(".fair");
    const active=()=>dialog.open&&root.isConnected;
    try{
      const {renderFair,newTrip}=await import("./fair-view.js");
      if(!active())return;
      trip??=newTrip();
      root.removeAttribute("aria-busy");
      renderFair(root,{
        // A visit to another map location must not change the home audience.
        grade:year,mode,trip,exploring:focused(),shared:shared(),getGame:n=>games.get(n),
        openSubject:grade()===3?id=>{
          if(!active())return;
          choiceState.fromFair=id;
          return enter("junior");
        }:null,
        rememberGame(game){
          if(!active())return;
          // A walk may enter a different year without changing the homepage.
          games.set(game.grade,game);
          const entry={tab:"fair-"+game.grade,visit:{grade:game.grade,fair:game}};
          remember(entry);
          origin=entry;
        }
      });
    }catch(error){
      if(!active())return;
      root.removeAttribute("aria-busy");
      root.innerHTML='<p role="alert">嘉年華未能載入，請再試一次。</p><button class="outline" type="button">重新載入</button>';
      root.querySelector("button").onclick=()=>showFair(year,mode);
      root.querySelector("button").focus();
      console.error(error);
    }
  }
  async function show(tab,index=null,role="",previousVisit=null,task=null){
    const choosing=grade()===3,career=grade()===4,study=grade()===5,applying=grade()===6;
    if(applying&&(!Object.hasOwn(applyViews,tab)||tab==="catalogue"))return;
    if(study&&!Object.hasOwn(studyTabs,tab))return;
    if(career&&!Object.hasOwn(careerTabs,tab))return;
    if(interestsOnly(grade())||(choosing&&tab!=="junior")||(!applying&&!Object.hasOwn(tabs,tab)))return;
    const resume=previousVisit!==null;
    const visit=previousVisit??{grade:grade(),...(task?{fromTask:true,taskMode:task.mode}:{})};
    if(applying&&tab==="progress"&&role&&!resume)visit.training={tab:role};
    if(choosing&&resume)choiceStep(choiceState.junior,visit.step);
    captureVisit=null;
    if(!dialog.open)trail=[];
    if(!focused()&&!resume&&dialog.open&&origin&&origin.tab!==tab)trail=[...trail.slice(-8),origin];
    const entry=origin={tab,index,role,visit,choice:choosing,career,study,apply:applying};
    const title=applying?(tab==="progress"?"面試實戰":"升學申請"):heading()??tabs[tab];
    openDialog(title,`<div class="planner">
      ${focused()?"":`<div class="tool-bar">
        ${trail.length?`<button type="button" class="path-text previous-tool" data-prev-tool>← 返回${tabs[trail.at(-1).tab]}</button>`:""}
        ${["junior","match","role","dse"].includes(tab)?guideButton(tab):""}
        <details class="tool-switch"><summary>切換工具</summary>
          <nav class="planner-nav" aria-label="其他升學規劃工具">${chips(tab)}</nav>
        </details>
      </div>`}
      <p class="${study?"study-save-status":"plan-feedback"}" role="status" data-plan-feedback></p>
      <section aria-label="${title}" data-planning="${tab}" tabindex="-1" aria-busy="true"><p role="status">正在載入${title}…</p></section></div>`,true);
    const root=dialog.querySelector("[data-planning]");
    const header=dialog.querySelector(".dialog-head");
    header.classList.add("planner-head");
    if(!focused())header.append(dialog.querySelector(".tool-bar"));
    if(applying&&tab!=="progress"){
      header.insertAdjacentHTML("beforeend",`<nav class="apply-tabs" aria-label="升學申請">${Object.entries(applyTabs).map(([key,name])=>
        `<button type="button" data-apply-tab="${key}" ${key===tab?'aria-current="page"':""}>${name}</button>`).join("")}</nav>`);
      header.querySelector(".apply-tabs").onclick=async e=>{
        const target=e.target.closest("button")?.dataset.applyTab;
        if(!target)return;
        if(target!==tab||index!==null)await show(target);
        dialog.scrollTop=0;
        dialog.querySelector("[data-apply-tab][aria-current]")?.focus({preventScroll:true});
      };
    }
    // A large text setting must leave space for the focused control and the question.
    const layout=new ResizeObserver(()=>{
      if(!root.isConnected||!dialog.open){layout.disconnect();return;}
      if(header.querySelector(".tool-switch[open]"))return;
      const bar=header.offsetHeight;
      const steps=root.querySelector(".jr-steps,.career-tabs,.study-tabs")?.offsetHeight??0;
      const space=dialog.clientHeight;
      const fixed=bar<=space*0.4;
      header.classList.toggle("flow-head",!fixed);
      root.classList.toggle("flow-steps",!fixed||bar+steps>space*0.4);
      root.style.setProperty("--jr-sticky-top",bar+"px");
      const tabBar=(career||study)&&!root.classList.contains("flow-steps")?steps:0;
      dialog.style.scrollPaddingTop=((fixed?bar:0)+tabBar+8)+"px";
    });
    layout.observe(header);
    layout.observe(root);
    layout.observe(dialog);
    dialog.style.scrollPaddingTop=(header.offsetHeight+8)+"px";
    const ctx={handover,rows,state:choosing?choiceState:state,choosing,applying,isTeacher:audience==="teacher",visit,get grade(){return visit.grade;},
      hasStudyChoices:applying&&!shared()&&!!studyState.plan?.saved.length,
      studyChoices(source){
        if(!applying||shared())return [];
        const plan=source==="tab"?studyState.plan:studyDevice(rows,false).load();
        return shortlist(plan,rows);
      },
      fairGame:choosing&&!visitsHidden?games.get(3):null,
      rememberChoice(){if(choosing)remember(entry);},
      resetChoice(){if(choosing){visits.delete("choice");visits.delete("activity");}},
      exploreYear(n){
        if(n===3&&!grade()&&audience!=="teacher"){
          selectAudience("choose");
          return enter("junior");
        }
        if(!interestsOnly(n))return;
        dialog.close();
        selectAudience(n===1?"start":"explore");
      },
      changeJuniorGrade(n){delete visit.taskMode;changeJuniorGrade(n);visit.grade=grade();},escapeHTML,index,role:resume&&tab==="match"?"":role,store,openCourse,refresh,saveCourse:save,isSaved:i=>store.records.has(i),
      openProgress:()=>show("progress"),
      forgetTrail(restored=false){
        trail=[];dialog.querySelector("[data-prev-tool]")?.remove();
        if(!restored){visitsHidden=false;visits.clear();choiceState={};careerState={};studyState={};forgetGames();return;}
        for(const [key,value] of visits)if(!value.visit.fair&&!value.choice&&!value.career&&!value.study)visits.delete(key);
        if(!games.size)visitsHidden=false;
        // Imported plans can be continued, but old filters and comparison pairs
        // must not be applied to a replacement portfolio.
        for(const key of ["junior","match","dse","progress"]){
          if(!state[key])continue;
          // Old portfolios can include a junior year. Do not label a study shortcut as S1 or S2.
          const year=key==="junior"?state.junior.grade:grade();
          remember({tab:key,index:null,role:"",visit:{grade:interestsOnly(year)?undefined:year}});
        }
        remember(entry);
      },
      resume,replaceOrigin(i,title=""){if(root.isConnected)Object.assign(entry,{index:i,role:title});},startLesson:start,openPortfolio:()=>show("portfolio"),openUpdates:i=>show("updates",i),
      setJob(title){
        const profile=state.profile??=newProfile();
        if(profile.job&&profile.job!==title&&!confirm("以「"+title+"」取代生涯檔案的現有職業目標？"))return;
        profile.job=title;
        return show("portfolio");
      },
      openJunior(code){
        const s=state.junior??=newJunior();
        if(code)Object.assign(s,{target:code,courseQuery:"",step:"compare"});else s.step="intro";
        return show("junior");
      },
      exploreAreas(areas){
        state.match=suggestAreas(state.match,areas);
        return show("match");
      },
      openPlan:i=>show("list",i),openPath:i=>show("path",i),openMatch:title=>show("match",null,title),
      openRole:(i,title)=>show("role",i,title),openDse:i=>show("dse",i),search:applying?()=>show("find"):search,
      async practiceRole(i,position){
        try{
          const {careerLesson}=await import("./career-directory.js");
          if(!root.isConnected||!dialog.open)return;
          const lesson=careerLesson(i,position);
          if(lesson)start(lesson);
        }catch{if(root.isConnected)root.querySelector("[role=status]")?.replaceChildren("練習未能載入，請重試。");}
      }};
    const active=()=>root.isConnected&&dialog.open;
    async function mount(retrying=false){
      if(!active())return;
      root.setAttribute("aria-busy","true");
      if(retrying)root.innerHTML=`<p role="status">正在重新載入${title}…</p>`;
      try {
        const render=study?(await import("./study-workspace.js")).renderStudy:career?(await import("./career-workspace.js")).renderCareer:await load[tab]();
        if(!active())return;
        if(career||study){
          render(root,{tab,rows,visit,resume,state:study?studyState:careerState,shared:shared(),handover,
            open:async target=>{
              await show(target);
              if(!dialog.querySelector("[data-planning]")?.contains(document.activeElement)){
                dialog.querySelector("[data-career-tab][aria-current],[data-study-tab][aria-current]")?.focus({preventScroll:true});
              }
            }});
        }else render(root,ctx);
        remember(entry);
        captureVisit=trackCard(root,visit,tab);
        if(resume){
          layoutChoices(root);
          restoreLocation(root,visit);
        }
        else if(retrying)root.focus({preventScroll:true});
      }catch(err){
        if(!active())return;
        root.innerHTML=`<p role="alert">未能載入「${title}」。請檢查連線，再按「重新載入」。也可以先返回。</p><button type="button" class="outline small" data-retry-tool>重新載入</button>`;
        const button=root.querySelector("[data-retry-tool]");
        button.onclick=()=>mount(true);
        button.focus({preventScroll:true});
        console.error(err);
      }finally{
        if(active())root.removeAttribute("aria-busy");
      }
    }
    await mount();
  }
  const restore=entry=>show(entry.tab,entry.index,entry.role,entry.visit);
  function action(data){
    if(data.fairExplore!==undefined)return showFair(grade(),"map");
    if(data.fairMission!==undefined)return showFair(grade(),"mission");
    if(data.fairOpen)return showFair(grade(),data.fairOpen);
    if(data.resume){
      if(grade()>=4){
        const scope=homeMode(grade());
        const current=visits.get(scope+"-"+data.resume);
        if(current?.apply&&data.resume==="catalogue")return openPractice();
        if(current?.[scope])return restore(current);
        return;
      }
      if(data.resume==="catalogue"&&!focused())return enter("catalogue");
      const entry=visits.get(grade()===3&&data.resume==="junior"?"choice":data.resume);
      if(entry?.visit.fair)return showFair(entry.visit.grade,entry.visit.fair.inMission?"mission":"play");
      if(entry&&!entry.study&&!entry.career&&!!entry.choice===(grade()===3))return restore(entry);
      return;
    }
    if(data.toggleVisits!==undefined){
      // Hiding shortcuts must never discard a pair of subjects or courses.
      visitsHidden=!visitsHidden;
      refreshProgress();
      const target=document.querySelector(visitsHidden?"[data-toggle-visits]":"[data-learning-progress] [data-resume]");
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:"nearest",behavior:"instant"});
      return;
    }
    if(data.finishShared!==undefined&&shared())return handover();
    if(data.planBack!==undefined&&origin)return restore(origin);
    if(data.prevTool!==undefined&&trail.length)return restore(trail.pop());
    if(data.audience)return selectAudience(data.audience);
    if(data.entryAction)return enter(data.entryAction);
    if(data.savedAlert!==undefined)return show("updates",null,"saved");
    if(data.bookmark!==undefined){
      const i=Number(data.bookmark);
      if(!store.records.has(i)&&!save(i))return;
      return show("list",i);
    }
    if(data.switchTool!==undefined){
      const prior=trail.findLastIndex(entry=>entry.tab===data.planner);
      if(prior>=0)return restore(trail.splice(prior)[0]);
    }
    if(data.planner)show(data.planner,data.index===undefined?null:Number(data.index),data.trainingTab??data.occupationTitle??"");
  }
  function back(){
    return dialog.open&&origin?`<button class="path-text" data-plan-back>← 返回${(origin.apply?applyViews:tabs)[origin.tab]}</button>`:"";
  }
  function capture(){
    if(dialog.querySelector("[data-planning]"))captureVisit?.();
  }
  dialog.addEventListener("cancel",capture);
  dialog.addEventListener("click",e=>{
    if(e.target.closest('[data-action="close"]'))capture();
  },true);
  dialog.addEventListener("close",()=>{
    if(dialog.open)return;
    if(origin?.choice)remember(origin);
    if(origin)refreshProgress();
    origin=null;trail=[];captureVisit=null;
  });
  window.addEventListener("storage",event=>{
    if(shared()||event.key!==null&&event.key!==planKey)return;
    if(store.remember){
      store.reload();refresh();refreshProgress();
      if(dialog.open&&dialog.querySelector('[data-planning="list"],[data-planning="updates"]')&&origin)
        restore(origin);
    }
  });
  function practiceChoices(){
    if(!store.records.size)return "";
    const selected=state.practiceChoice;
    return `<label class="plan-field">從申請清單選課程<select data-apply-pick>
      <option value="">選擇已加入的課程（${store.records.size}）</option>
      ${[...store.records.keys()].map(i=>{
        const r=catalogueRows[i];
        return `<option value="${i}" ${i===selected?"selected":""}>${escapeHTML([r.code,r.title,r.institution,r.year||"學年待核實"].filter(Boolean).join(" · "))}</option>`;
      }).join("")}</select></label><div data-apply-target>${store.records.has(selected)?practiceTile(catalogueRows[selected]):""}</div>`;
  }
  return {entry,tools,action,reset,back,refreshProgress,practiceChoices,
    pickPractice(value){
      const target=document.querySelector("[data-apply-target]");
      if(grade()!==6||!target)return;
      const index=value===""?null:Number(value);
      state.practiceChoice=store.records.has(index)?index:null;
      target.innerHTML=state.practiceChoice===null?"":practiceTile(catalogueRows[index]);
    },
    catalogue(used){
      const apply=grade()===6,key=apply?"apply-catalogue":"catalogue";
      if(!used&&!visits.has(key))return;
      if(used&&[...visits.keys()].at(-1)===key&&visits.get(key).visit.grade===grade())return;
      const directory=document.querySelector(".course-section");
      const top=directory?.getBoundingClientRect().top;
      if(used)remember({tab:"catalogue",apply,visit:{grade:grade()}});
      else visits.delete(key);
      refreshProgress();
      // Adding the card above the current field must not move the search under
      // the virtual keyboard or push the first result off screen.
      if(directory&&directory.open){
        const delta=directory.getBoundingClientRect().top-top;
        if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:"instant"});
      }
    },
    task(route){
      if(grade()>=4)return enter(route.tab);
      if(grade()===3)return route.tab==="junior"?enter(route.mode===1?"activity":"junior"):undefined;
      if(route.tab==="catalogue")return enter(route.tab);
      // The activity or selection view is local to this visit. Keep the home audience.
      if(route.tab==="junior")(state.junior??=newJunior()).step="pick";
      return show(route.tab,null,"",null,route);
    },
    get heading(){return heading();}, get focused(){return focused();}, get grade(){return grade();}, get isTeacher(){return audience==="teacher";}, get label(){return audiences[audience]?.label??"中一至中六";},
    get progress(){return state.progress??=newProgress();},
    get hasTrip(){return Boolean(trip);},
    get hasWorksheet(){
      if(choiceState.junior||careerState.plan||studyState.plan)return true;
      if(grade()!==6&&![...visits.values()].some(entry=>entry.apply))return false;
      const marks=state.dse&&Object.values(state.dse.input).flat(2).some(Boolean);
      const training=state.progress&&Object.values(state.progress).some(value=>value.length);
      return Boolean(store.records.size&&!store.remember||marks||training);
    },
    clear(){
      // Only the explicit device-wide reset can remove a private copy in manual shared mode.
      try {
        window.localStorage.removeItem(planKey);
        window.localStorage.removeItem(portfolioKey);
        window.localStorage.removeItem(careerPlanKey);
        window.localStorage.removeItem(studyPlanKey);
        reset(undefined,focused());return true;
      }
      catch {reset(()=>{throw Error("unavailable");},focused());return false;}
    }
  };
}
