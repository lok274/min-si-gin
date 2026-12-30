import {escapeHTML as esc} from "./interview-view.js";
import {printWorksheet} from "./classroom.js";
import {countdown,validDay} from "./plan-records.js";
import {grades,readGrades,listedMarks,markNames} from "./dse.js";
import {guideFocus} from "./student-help.js";
import {courseLine,courseButton,goalButton,matchSummary} from "./study-courses.js";
import {hasStudyPlan,noteLimit,removeChoice,setGoal,studyDevice} from "./study-plan.js";

const goals={first:"首選",backup:"後備"};
const fields={
  reason:["選擇原因及疑問","例如 我喜歡照顧別人，想知道兩個課程各有多少實習時間。"],
  action:["下一步行動","例如 星期五前到院校網站核對指定選修科，再請老師一起看看。"]
};
// A target is for the student's own planning. It never enters the admission
// check, a printed page or device storage. A subject removed from the
// forecast must not appear as a different elective after a change of order.
function markGoals(state){
  const input=state.dse?.input;
  if(!input||readGrades(input).errors.length)return "";
  const marks=listedMarks(input);
  if(!marks.length)return "";
  const goals=state.goals??={};
  return `<details class="plan-card study-goals">
    <summary>對照預計成績與目標</summary>
    <p class="hint">只在本分頁顯示。配對課程時只用預計成績。</p>
    <div class="plan-grid">${marks.map(([id,estimate])=>{
      const choices=id==="csd"?["達標","未達標"]:grades;
      return `<label class="plan-field">${markNames[id]}　預計 ${estimate} → 目標
        <select data-study-mark="${id}" autocomplete="off"><option value="">未填</option>
        ${choices.map(value=>`<option ${goals[id]===value?"selected":""}>${value}</option>`).join("")}</select>
      </label>`;
    }).join("")}</div>
  </details>`;
}
function printPlan(p,byIndex){
  const sheet=document.createElement("article");
  sheet.className="lesson-print study-sheet";
  const line=(label,value)=>`<section><h2>${label}</h2><p>${esc(value.trim()||"　")}</p></section>`;
  const name=i=>courseLine(byIndex.get(i));
  const other=p.saved.filter(i=>i!==p.first&&i!==p.backup);
  sheet.innerHTML=`<h1>面試見　中五升學計劃</h1>
    ${Object.entries(goals).map(([key,label])=>line(label,p[key]===null?"":name(p[key]))).join("")}
    ${Object.entries(fields).map(([key,[label]])=>line(label,p[key])).join("")}
    <p>回顧日期　${esc(p.day||"＿＿＿＿＿＿")}　　${p.done?"已完成行動":"□ 已完成行動"}</p>
    <p>請核對入學學年的課程內容、指定科目、學費和申請日期。</p>
    ${other.length?`<h2>其他收藏</h2><ol>${other.map(i=>`<li>${esc(name(i))}</li>`).join("")}</ol>`:""}`;
  printWorksheet(sheet);
}

export function renderStudyPlan(root,ctx){
  const {rows,byIndex,state,shared}=ctx;
  const device=studyDevice(rows,shared);
  const find=q=>root.querySelector(q);
  const feedback=message=>{find("[data-study-feedback]").textContent=message;};
  function draw(){
    const p=state.plan;
    const field=id=>`<label class="plan-field">${fields[id][0]}
      <textarea rows="2" maxlength="${noteLimit}" data-study-field="${id}" autocomplete="off" placeholder="${esc(fields[id][1])}">${esc(p[id])}</textarea></label>`;
    root.innerHTML=`<div class="plan-list study-worksheet">
      <section class="plan-card">
        <h3 tabindex="-1">我的升學目標</h3>
        <div data-study-targets></div>
        <div class="plan-row"><button class="cta small" data-study-compare-goals hidden>比較首選和後備</button>
          <button class="outline small" data-study-find>找更多課程</button>
          ${shared?"":'<button type="button" class="path-text" data-study-copy="load">載入已儲存計劃</button>'}</div>
      </section>
      <section>
        <h3 data-study-saved-title tabindex="-1">我的收藏</h3>
        <div class="plan-list" data-study-saved></div>
      </section>
      ${markGoals(state)}
      <section class="plan-card">
        ${field("reason")}${field("action")}
        <div class="plan-row">
          <label class="plan-field">回顧日期<input type="date" min="2000-01-01" max="2099-12-31" data-study-day value="${esc(p.day)}" autocomplete="off"></label>
          <span data-study-countdown></span>
          <label class="plan-chip"><input type="checkbox" data-study-done>已完成行動</label>
        </div>
      </section>
      <section class="plan-card">
        <h3>保留計劃</h3>
        <p>${shared?"共用模式只保留本分頁內容，交機前可先列印。":"只儲存收藏、目標及行動。成績、等級目標、搜尋和比較不會儲存。更改後請再次儲存。"}</p>
        <div class="plan-row">
          ${shared?"":'<button class="cta small" data-study-copy="save">儲存到這部裝置</button>'}
          <button class="outline small" data-study-copy="print">列印或另存 PDF</button>
          ${shared?"":'<button class="back small" data-study-copy="remove">刪除已儲存計劃</button>'}
        </div>
        <p data-study-feedback role="status" tabindex="-1"></p>
      </section>
    </div>`;
    drawChoices();
    for(const select of root.querySelectorAll("[data-study-mark]")){
      select.onchange=()=>{state.goals[select.dataset.studyMark]=select.value;};
    }
    const day=find("[data-study-day]"),done=find("[data-study-done]");
    function update(){
      done.disabled=!p.action.trim();
      done.checked=p.done;
      find("[data-study-countdown]").textContent=validDay(p.day)?countdown(p.day):"";
      feedback("");
    }
    for(const el of root.querySelectorAll("textarea"))el.oninput=()=>{
      if(el.dataset.studyField==="action")p.done=false;
      p[el.dataset.studyField]=el.value;
      update();
    };
    day.oninput=()=>{p.day=day.value;update();};
    done.onchange=()=>{p.done=done.checked;update();};
    update();
  }

  function drawChoices(){
    const p=state.plan;
    const entries=Object.entries(goals);
    find("[data-study-compare-goals]").hidden=p.first===null||p.backup===null;
    find("[data-study-targets]").innerHTML=entries.map(([key,label])=>
      `<p><b>${label}</b>　${p[key]===null?"未選擇":esc(courseLine(byIndex.get(p[key])))}</p>`).join("");
    find("[data-study-saved]").innerHTML=p.saved.map(i=>{
      const row=byIndex.get(i);
      return `<article class="plan-card" data-study-choice="${i}"><h4>${esc(courseLine(row))}</h4>
        ${matchSummary(row,state)}
        <div class="plan-row">
          ${entries.map(([key,label])=>`<button class="outline small" data-study-goal="${key}" aria-pressed="${p[key]===i}">${p[key]===i?"取消":"設為"}${label}</button>`).join("")}
          ${courseButton(row)}${goalButton(row)}<button class="back small plan-remove" data-study-forget>移除收藏</button>
        </div></article>`;
    }).join("")||'<p class="plan-note">在「課程探索」或 DSE 配對結果按「＋ 收藏」，再選首選和後備。</p>';
    feedback("");
    ctx.sync();
  }

  root.onclick=event=>{
    const button=event.target.closest("button");
    if(!button)return;
    const {studyGoal:key,studyForget,studyCopy}=button.dataset;
    const p=state.plan;
    const i=Number(button.closest("[data-study-choice]")?.dataset.studyChoice);
    if(key){
      const other=key==="first"?"backup":"first";
      if(p[key]!==null&&p[key]!==i&&!confirm(p[other]===i?"交換首選和後備？":"更改"+goals[key]+"？原有課程會保留在收藏。"))return;
      setGoal(p,key,i);
      drawChoices();
      return guideFocus(find(`[data-study-choice="${i}"] [data-study-goal="${key}"]`));
    }
    if(studyForget!==undefined){
      if((p.first===i||p.backup===i)&&!confirm("移除這個收藏？對應的升學目標也會清除。"))return;
      removeChoice(p,i);
      drawChoices();
      return guideFocus(find("[data-study-saved-title]"));
    }
    if(!studyCopy)return;
    const day=find("[data-study-day]");
    if(["print","save"].includes(studyCopy)&&!day.reportValidity())return;
    if(studyCopy==="print")return printPlan(p,byIndex);
    if(shared)return;
    try{
      if(studyCopy==="load"){
        const copy=device.load();
        if(!confirm("載入這部裝置的中五升學計劃？"+(hasStudyPlan(p)?"現時的收藏、目標及行動會被取代。":"")))return;
        state.plan=copy;
        draw();
        return guideFocus(find("h3"));
      }
      if(studyCopy==="save"){
        if(!hasStudyPlan(p))return feedback("請先收藏課程或寫下計劃。");
        if(device.save(p,confirm))feedback("已儲存在這個瀏覽器。更改後請再次儲存。");
      }
      if(studyCopy==="remove"&&device.remove(confirm))feedback("已刪除本機副本。本分頁的計劃仍然保留。");
    }catch(error){
      feedback(error.message);
      guideFocus(find("[data-study-feedback]"));
    }
  };
  draw();
}
