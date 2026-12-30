import {guideButton} from "./student-tasks.js";
import { catalogueRows } from "./course-library.js";
import { cohortLabel } from "./programmes.js";
import { languages } from "./practice-plan.js";
import { timerLimits } from "./answer-timer.js";
import { topics, quickTopics, sets, yearChoices, prepareLesson, lessonUrl } from "./short-practice.js";
import { twoChecks } from "./retry-session.js";
import {chainSetting} from "./interview-turns.js";

const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const letter = index => "ABCDE"[index];
const timeLabel = seconds => seconds ? "每題 "+seconds+" 秒" : "自行計時";
const observation = ["一個具體例子","下一次可改善的一點"];
const roles = ["同儕互評","教師觀察"];
export function quickButton(index) {
  return `<button class="back small" type="button" data-quick="${index}">5 分鐘短練</button>`;
}
export function teacherButton(index) {
  return `<button class="back small" type="button" data-teacher="${index}">教師同題</button>`;
}

function picker(key,label,choices,initial) {
  return `<label>${label}<select class="select" name="${key}">${choices.map(([id,text])=>
    `<option value="${esc(id)}" ${id===initial?"selected":""}>${esc(text)}</option>`).join("")}</select></label>`;
}
function courseCaption(row) {
  return [row.institution,row.code,row.title,cohortLabel(row),row.interviewLabel,row.intake ? "只供歷史課程練習" : ""].filter(Boolean).map(esc).join(" · ");
}
function summary({short:{topic,settings}}) {
  const {round,set,lang,seconds} = settings;
  return [topics[topic],["collaboration","evidence"].includes(topic)?"材料 "+(round+1):"題本 "+letter(sets.indexOf(set)),languages[lang],timeLabel(seconds)].join(" · ");
}

export function openPracticeSetup(index,teacher,{dialog,openDialog,start,renderMaterial,renderActivity,grade,back="",sample="",topic=""}) {
  const years = yearChoices(index);
  const senior=grade===6&&!teacher;
  const choices = teacher||senior ? Object.keys(topics) : quickTopics;
  const goBack=back||'<button class="back small" data-action="close">返回選課</button>';
  const launchButton=`<button class="cta" data-launch>${teacher?"產生同題連結及 QR 碼":"開始短練 →"}</button>`;
  const actions=`<div class="actions">${teacher?goBack+launchButton:launchButton+goBack}</div>`;
  const form = `<section class="lesson-setup">
    ${teacher?"":`<div class="study-step quick-start">
      ${sample?`<p class="hint">${esc(sample)}</p>`:""}
      <strong id="lesson-summary" role="status"></strong>
      ${senior?chainSetting(true):""}
      ${actions}
      <button type="button" class="path-text" data-change-lesson>更改練習設定 ↓</button>
      ${guideButton("practice")}
    </div>`}
    <p class="hint">${teacher?"先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。":senior?"文字可觸發不同追問。錄音只供回聽，按情境追問。":"不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。"}</p>
    <form id="lesson-form" class="lesson-grid">
      ${picker("course","課程與學年",years.map(r=>[r.index,cohortLabel(r)+" · "+r.title]),index)}
      ${picker("topic","練習主題",choices.map(key=>[key,topics[key]]),teacher?"evidence":choices.includes(topic)?topic:([null,"intro","intro","motive","intro","motive","evidence"][grade]??"intro"))}
      ${picker("lang","作答語言",Object.entries(languages).filter(([k])=>k!=="mixed"),"yue")}
      ${picker("round","材料版本",[0,1,2].map(n=>[n,"第 "+(n+1)+" 組"]),0)}
      ${picker("set","題目版本",sets.map((id,i)=>[id,"題本 "+letter(i)]),sets[0])}
      ${picker("seconds","作答時間",[0,...timerLimits].map(s=>[s,timeLabel(s)]),teacher?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    ${teacher?actions:""}
    <div id="lesson-share"></div></section>`;
  openDialog(teacher?"教師同題練習":"5 分鐘短練",form,true);
  const fields=dialog.querySelector("#lesson-form");
  const share=dialog.querySelector("#lesson-share");
  const brief=dialog.querySelector("#lesson-brief");
  const launch=dialog.querySelector("[data-launch]");
  const chain=dialog.querySelector("[data-chain]");
  let lesson;
  function refresh() {
    share.replaceChildren();
    const values = Object.fromEntries(new FormData(fields));
    const usesRound=["collaboration","evidence"].includes(values.topic);
    fields.elements.round.parentElement.hidden=!usesRound;
    fields.elements.set.parentElement.hidden=usesRound;
    lesson=prepareLesson({...values,round:usesRound?Number(values.round):0,set:usesRound?sets[0]:values.set,
      seconds:Number(values.seconds),course:Number(values.course)});
    launch.disabled=!lesson;
    if (!lesson) {brief.textContent="請重新選擇有效的練習設定。";return;}
    dialog.querySelector("#lesson-course").innerHTML=courseCaption(catalogueRows[lesson.course]);
    if(!teacher){
      const row=catalogueRows[lesson.course];
      if(chain?.checked)lesson.chained=true;
      dialog.querySelector("#lesson-summary").textContent=[row.code,row.title].filter(Boolean).join(" · ")+(lesson.chained?" ｜ 最多三題 · ":" ｜ 兩題 · ")+summary(lesson);
    }
    const {topic,language,prompt}=lesson.short;
    const item=lesson.groupTask ?? lesson.draw[topic].questions[topic];
    const resource=item.material ? renderMaterial(item.material,language) :
      item.activity ? renderActivity(item.activity,language,false,lesson) : "";
    brief.innerHTML=`<details class="lesson-preview" ${teacher?"open":""}><summary>預覽題目${resource?"和材料":""}</summary>
      <p lang="${language}">${esc(prompt)}</p>${resource}</details>`;
  }
  if(!teacher){
    dialog.querySelector("[data-change-lesson]").onclick=()=>fields.elements.topic.focus();
    const again=document.createElement("button");
    again.type="button";
    again.className="outline recovery";
    again.textContent="按目前設定開始";
    again.onclick=()=>launch.click();
    brief.after(again);
  }
  fields.addEventListener("change",refresh);
  chain?.addEventListener("change",refresh);
  fields.addEventListener("submit",event=>event.preventDefault());
  refresh();
  launch.addEventListener("click",()=>{
    if(!lesson) return;
    if(!teacher) return start(lesson);
    displayShare(share,lesson);
  });
}

async function displayShare(share,lesson) {
  const link=lessonUrl(lesson,location.href);
  const local=["127.0.0.1","localhost","[::1]"].includes(location.hostname);
  share.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${summary(lesson)}</p>
    <div class="share-grid">
      <div class="qr-frame" aria-live="polite">製作 QR 碼中…</div>
      <div><p class="hint">掃碼會鎖定共用模式。連結只包含公開題目設定，不含姓名、答案、錄音或評語。</p>
      ${local?'<p class="local-warning">本機預覽連結只可在這部電腦使用。跨裝置掃碼請在已部署此版本的網站產生連結。</p>':""}
      <label for="lesson-link">同題連結</label>
      <input id="lesson-link" readonly value="${esc(link)}">
      <div class="row-buttons">
        <button class="cta small" data-copy-link>複製連結</button>
        <a class="outline small" href="${esc(link)}" rel="noopener noreferrer" target="_blank">試開學生版 ↗</a>
      </div><p role="status" class="hint" id="copy-status"></p></div>
    </div>
    <div class="row-buttons"><button class="outline small" data-print-blank="1">列印教師觀察表</button>
      <button class="outline small" data-print-blank="0">列印同儕互評表</button></div>
    </section>`;
  const input=share.querySelector("input");
  const slot=share.querySelector(".qr-frame");
  const status=share.querySelector("#copy-status");
  share.querySelector("[data-copy-link]").onclick=async()=>{
    try { await navigator.clipboard.writeText(link); status.textContent="已複製同題連結。"; }
    catch { input.select(); status.textContent="請手動複製已選取的連結。"; }
  };
  for (const button of share.querySelectorAll("[data-print-blank]"))
    button.onclick=()=>printObservation(lesson,Number(button.dataset.printBlank));
  share.querySelector("h3").focus({preventScroll:true});
  share.scrollIntoView({block:"start"});
  try {
    const {qrSvg}=await import("./classroom-qr.js");
    slot.innerHTML=qrSvg(link);
    if (slot.isConnected) share.scrollIntoView({block:"start"});
  } catch {slot.textContent="未能製作 QR 碼，請使用同題連結。";}
}

export function classroomWelcome(lesson) {
  return `<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${courseCaption(catalogueRows[lesson.course])}</p>
    <div class="panel"><h2>${summary(lesson)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`;
}

export function observationForm(notes) {
  return `<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${roles.map((name,i)=>`<button class="segment" data-role="${i}" aria-pressed="${notes.role===i}">${name}</button>`).join("")}</div>
    ${observation.map((label,i)=>`<label>${label}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${i}" placeholder="${i?"例如，下一次先說選擇，再說原因。":"例如，能引用材料內的數字解釋取捨。"}">${esc(notes.values[notes.role][i])}</textarea></label>`).join("")}
    <button class="outline small" data-action="print-feedback">列印${roles[notes.role]}表</button></section>`;
}

export function printObservation(lesson,role,values=["",""]) {
  const sheet=document.createElement("article");
  sheet.className="lesson-print";
  sheet.innerHTML=`<h1>面試見　${roles[role]}表</h1>
    <p>${courseCaption(catalogueRows[lesson.course])}</p>
    <h2>${summary(lesson)}</h2>
    <p lang="${lesson.short.language}">${esc(lesson.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${twoChecks(lesson.short.topic).map(x=>esc(x)).join("　／　")}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${observation.map((label,i)=>`<h3>${i+1}　${label}</h3><div>${esc(values[i].replace(/\s+/g," "))}</div>`).join("")}`;
  printWorksheet(sheet);
}

export function printWorksheet(sheet) {
  document.body.append(sheet);
  document.body.classList.add("printing-lesson");
  try {window.print();} finally {
    sheet.remove();
    document.body.classList.remove("printing-lesson");
  }
}
