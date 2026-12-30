import {lessonUrl, prepareLesson, readLesson, topics} from "./short-practice.js";
import {baseTopic} from "./interview-turns.js";
import {answerLimit} from "./answer-timer.js";
import {interviewerStyles} from "./interviewer-style.js";
import {createInterviewSession} from "./interview-session.js";
import {catalogueRows} from "./course-library.js";
import {hongKongDay} from "./interview-calendar.js";
import {identity, validDay, daysUntil} from "./plan-records.js";
import {escapeHTML as esc} from "./interview-view.js";

export const maxPractice=40, maxStars=24;
export const abilities=[
  ["表達","我用一兩句話講清楚重點。","intro","先講結論，再用一句說話解釋。"],
  ["組織","我有次序地交代原因、做法和結果。","scenario","按情況、行動、結果三步講解。"],
  ["舉例","我講到一個具體例子或觀察。","experience","揀一件親身經歷，補充一個看得到的細節。"],
  ["反思","我有解釋學到甚麼或下次想改哪一步。","study-plan","先講曾遇過的困難，再交代下次如何檢查成效。"]
];
export const preparation=[
  "確認正式通知、面試時間、語言及形式",
  "按通知準備身分證明、文件與作品",
  "試穿合適服飾，收拾隨身物品",
  "查好路線及預留交通時間，或試用視像連結、鏡頭和收音",
  "準備自我介紹、報讀動機和兩個個人例子",
  "練習常見問題、追問與一條想請教老師的問題"
];
const phases=[
  ["closing","核對通知、文件與交通。到場前先放鬆，毋須趕做練習。"],
  ["intro","試講一分鐘自我介紹。確認時間和路線，預早休息。"],
  ["closing","準備一條關於課程的提問，試答一次再回聽。"],
  ["collaboration","先回應同學的意見，再提出一個具體行動。"],
  ["scenario","講出困難、可行做法和檢查方法。"],
  ["experience","整理一次經歷，重點講自己的行動及反思。"],
  ["motive","查閱課程內容，找一項想學的技能並講明原因。"],
  ["evidence","揀一項材料，用一句話交代它如何支持你的看法。"]
];
export function upcomingTasks(date,today=hongKongDay()){
  const n=daysUntil(date,today);
  if(n===null||n<0)return [];
  return Array.from({length:Math.min(n+1,7)},(_,i)=>{
    const day=new Date(Date.parse(today)+i*86400000).toISOString().slice(0,10);
    const left=n-i;
    const [topic,task]=phases[left===0?0:1+(left-1)%7];
    return {day,left,topic,task};
  });
}

export const newProgress=()=>({history:[],stars:[],target:"",date:"",checked:[],days:[]});
const reject=()=>{throw new Error("面試進度資料有誤或題庫已變，請核對備份版本。");};
function shape(value,keys) {
  if(!value || typeof value!=="object" || Array.isArray(value) ||
     Object.keys(value).length!==keys.length || !keys.every(k=>Object.hasOwn(value,k)))reject();
}
function distinct(list,n,test) {
  if(!Array.isArray(list)||list.length>n||new Set(list).size!==list.length||![...list].every(test))reject();
  return [...list];
}

// Persist only the existing versioned, checksummed exercise ID and bounded switches.
// Never serialise answers, recordings, text of follow-ups or teacher observations.
function toRef(lesson,style,kind){
  const id=new URL(lessonUrl(lesson,"https://example.invalid/")).searchParams.get("lesson");
  return [id,style,kind].join("~");
}
export function questionRef(state,topic,role=-1){
  if(!Object.hasOwn(topics,topic)||state.short && state.short.topic!==topic)return null;
  const style=state.style||"standard";
  const settings={course:state.course,topic,lang:state.lang,round:state.round,
    set:state.draw?.[topic]?.id,seconds:style==="timed"?answerLimit(state):0};
  const lesson=prepareLesson(settings);
  if(!lesson || !Object.hasOwn(interviewerStyles,style))return null;
  if(state.short?.career){
    if(![0,1,2].includes(role))return null;
    return toRef(lesson,style,"job"+role);
  }
  const solo=topic==="collaboration"&&!state.groupTask&&!lesson.draw[topic].questions[topic].activity;
  return toRef(lesson,style,(solo?"solo":"main")+(state.chained?"-chain":""));
}
export function fromRef(ref){
  if(typeof ref!=="string"||ref.length>130)reject();
  const parts=ref.split("~");
  const [id,style,mode]=parts;
  if(parts.length!==3||!Object.hasOwn(interviewerStyles,style))reject();
  const chained=mode==="main-chain"||mode==="solo-chain";
  const kind=chained?mode.slice(0,-6):mode;
  const lesson=readLesson(new URLSearchParams({shared:"1",lesson:id}));
  if(!lesson || (style==="timed")!==(lesson.style==="timed"))reject();
  const {topic,settings}=lesson.short;
  let position=-1;
  if(kind==="solo"){
    if(topic!=="collaboration"||lesson.draw[topic].questions[topic].activity)reject();
    lesson.groupTask=null;
  }else if(/^job[012]$/.test(kind)){
    if(topic!=="motive"||style!=="standard"||settings.round!==0||settings.set!=="base-0"||settings.lang==="mixed")reject();
    position=Number(kind[3]);
  }else if(kind!=="main")reject();
  lesson.style=style;
  if(chained)lesson.chained=true;
  lesson.short.prompt=createInterviewSession(lesson).currentPrompt(topic);
  return {lesson,position};
}
export function validateProgress(value){
  shape(value,Object.keys(newProgress()));
  const {history,stars,target,date,checked,days}=value;
  if(!Array.isArray(history)||history.length>maxPractice||
     !(target===""||typeof target==="string"&&target.length<=2000&&catalogueRows.some(r=>identity(r)===target))||
     !(date===""||validDay(date)))reject();
  const refs=new Map();
  function known(ref){
    if(!refs.has(ref))refs.set(ref,fromRef(ref).lesson);
    return refs.get(ref);
  }
  return {
    history:[...history].map(item=>{
      shape(item,["day","ref","short","count","total","ratings"]);
      const {day,ref,short,count,total,ratings}=item;
      const lesson=known(ref);
      if(!validDay(day)||typeof short!=="boolean"||!Number.isInteger(count)||count<1||count>total||
         !Number.isInteger(total)||!(short?total===2||lesson.chained&&total===3:
            total>=14&&total<=(lesson.chained?19:15))||!Array.isArray(ratings)||ratings.length!==abilities.length||
         ![...ratings].every(n=>[0,1,2].includes(n))||!short&&ref.includes("~job")||!lesson)reject();
      return {day,ref,short,count,total,ratings:[...ratings]};
    }),
    stars:distinct(stars,maxStars,ref=>Boolean(known(ref))),target,date,
    checked:distinct(checked,preparation.length,i=>Number.isInteger(i)&&i>=0&&i<preparation.length),
    days:distinct(days,90,d=>validDay(d)&&validDay(date)&&d<=date)
  };
}

// Unrated attempts provide no evidence either way. Compare the last two
// explicit assessments for each skill, not different attempts in aggregate.
export function trends(history){
  return abilities.map(([title,,topic,tip],i)=>{
    const ratings=history.map(h=>h.ratings[i]).filter(Boolean);
    const [latest,previous]=ratings;
    const label=!latest?"未自評":latest===1?"想加強":"已做到";
    const movement=!previous?"":latest===previous?"維持":latest===2?"由想加強到已做到":"今次想再練";
    return {title,topic,tip,label,movement,latest,ratings};
  });
}
export function progressSummary(value){
  const p=validateProgress(value??newProgress());
  const rated=trends(p.history).filter(a=>a.latest);
  return [
    `已記錄 ${p.history.length} 次練習，收藏 ${p.stars.length} 題，完成 ${p.checked.length} / ${preparation.length} 項面試準備。`,
    rated.length?"最近自評　"+rated.map(a=>a.title+" "+a.label+(a.movement?"（"+a.movement+"）":"")).join("、"):"未加入能力自評。"
  ].join("\n");
}

export function recordPractice(progress,state,entries,ratings,previous,role=-1,day=hongKongDay()){
  const done=entries.filter(e=>["choice","type","mic"].includes(e.mode));
  if(!done.length)return null;
  const topic=baseTopic(done[0].key);
  const ref=questionRef(state,topic,role);
  if(!ref)return null;
  const item={day:previous?.day||day,ref,short:Boolean(state.short),count:done.length,total:entries.length,ratings:[...ratings]};
  const i=progress.history.indexOf(previous);
  if(i>=0)progress.history[i]=item;
  else {
    progress.history.unshift(item);
    if(progress.history.length>maxPractice)progress.history.length=maxPractice;
  }
  return item;
}
const linked=new WeakMap();
function previousRun(state,progress) {
  const item=linked.get(state.answers);
  return progress.history.includes(item)?item:null;
}
const starText=marked=>marked?"✓ 已收藏":"＋ 收藏";
export function progressReport(state,entries,progress){
  const previous=previousRun(state,progress);
  const count=entries.filter(e=>["choice","type","mic"].includes(e.mode)).length;
  const buttons=entries.filter(e=>Object.hasOwn(topics,e.key)).map(({key})=>{
    const ref=questionRef(state,key);
    const marked=ref&&progress.stars.includes(ref);
    return `<button type="button" class="outline small" data-progress-report="${key}" aria-pressed="${Boolean(marked)}">${topics[key]} · ${starText(marked)}</button>`;
  }).join("");
  return `<section class="panel pg-report">
    <h2>保留今次練習</h2>
    <p class="hint">選填。只記錄練習日期、題目編號、作答數目與以下自評。原答、錄音及同伴筆記不會加入紀錄。共用裝置交機時清除。</p>
    ${count?`<div class="pg-reflections">${abilities.map(([name,prompt],i)=>`<label><b>${name}</b> ${esc(prompt)}
      <select data-progress-rating="${i}">${["未自評","想加強","已做到"].map((s,j)=>`<option value="${j}" ${j===(previous?.ratings[i]||0)?"selected":""}>${s}</option>`).join("")}</select></label>`).join("")}</div>
      <button class="cta small" type="button" data-progress-report="save">${previous?"更新今次自評":"加入練習紀錄"}</button>`:
      `<p>今次沒有提交作答，仍可收藏主題稍後練習。</p>`}
    <button type="button" class="back small" data-planner="progress">查看練習進度 →</button>
    <details><summary>收藏主題，稍後重練</summary>
      <p class="hint">只收藏主題的首輪題目。重練時會跟隨新回答再追問。</p>
      <div class="pg-favs">${buttons}</div></details>
    <p role="status" class="pg-response"></p>
  </section>`;
}

// Explicit action only. The WeakMap ties repeated renders to this attempt's
// original answer map without retaining any part of an abandoned interview.
export async function onProgressReport(button,state,entries,progress){
  const panel=button.closest(".pg-report");
  if(!panel||!panel.isConnected)return;
  const status=panel.querySelector(".pg-response");
  const key=button.dataset.progressReport;
  let role=-1;
  try{
    if(state.short?.career){
      const {profileFor}=await import("./career-directory.js");
      if(!panel.isConnected)return;
      role=profileFor(state.course)?.roles.indexOf(state.short.career)??-1;
      if(role<0)throw Error();
    }
    if(key==="save"){
      const previous=previousRun(state,progress);
      const ratings=Array.from(panel.querySelectorAll("[data-progress-rating]"),el=>Number(el.value));
      const item=recordPractice(progress,state,entries,ratings,previous,role);
      if(!item)throw Error();
      linked.set(state.answers,item);
      button.textContent="更新今次自評";
      status.textContent=(previous?"已更新今次自評。":"已加入今次練習。")+(state.grade===6?
        `本分頁最多保留最近 ${maxPractice} 次，重新載入即清除。`:
        `最多保留最近 ${maxPractice} 次，請到生涯檔案選擇是否儲存。`);
      return;
    }
    const ref=questionRef(state,key,role);
    if(!ref)throw Error();
    const index=progress.stars.indexOf(ref);
    // "Collect" is idempotent if another panel already added this item.
    const mark=button.getAttribute("aria-pressed")!=="true";
    if(!mark&&index>=0)progress.stars.splice(index,1);
    if(mark&&index<0){
      if(progress.stars.length>=maxStars){
        status.textContent=`最多收藏 ${maxStars} 題，請先移除部分題目。`;return;
      }
      progress.stars.unshift(ref);
    }
    button.setAttribute("aria-pressed",String(mark));
    button.textContent=topics[key]+" · "+starText(mark);
    status.textContent=mark?"已加入收藏題目，可在練習進度重練。":"已取消收藏。";
  }catch{status.textContent="未能對應題庫，請重新進入此練習。";}
}
