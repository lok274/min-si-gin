import {escapeHTML as esc} from "./interview-view.js";
import {printWorksheet} from "./classroom.js";
import {validDay,countdown} from "./plan-records.js";
import {guideFocus} from "./student-help.js";
import {timeQuestion} from "./occupation-hours.js";
import {occupationField} from "./occupation-fields.js";
import {fieldActivity} from "./route-guide.js";
import {careerDevice,newCareerPlan,values,limits,hasPlan} from "./career-plan.js";

const fields={
  direction:["想探索的方向（可留空）","例如 設計遊戲、照顧動物"],
  strengths:["我的興趣和強項","例如 我喜歡畫畫，擅長用圖解釋事情。"],
  example:["哪次經歷讓我有這個發現？","例如 我畫了運動會場地圖，同學很快便找到集合點。"],
  action:["我會做甚麼？","例如 星期五前找一位設計師，問他怎樣處理修改意見。"],
  reflection:["試過後，我有甚麼發現？","哪一步最投入？哪一點跟想像不同？"],
  next:["我想繼續或改試甚麼？","寫下一件可以跟進的事。"]
};

function printPlan(plan){
  const sheet=document.createElement("article");
  sheet.className="lesson-print career-sheet";
  const line=(label,value)=>`<section><h2>${esc(label)}</h2><p>${esc(value.trim()||"　")}</p></section>`;
  const item=id=>line(fields[id][0],plan[id]);
  sheet.innerHTML=`<h1>面試見　中四生涯規劃</h1>
    ${item("direction")}${item("strengths")}${item("example")}
    ${line("我重視的工作條件",plan.values.join("、"))}
    ${item("action")}
    <p>回顧日期　${esc(plan.day||"＿＿＿＿＿＿")}　　${plan.done?"已完成行動":"□ 已完成行動"}</p>
    ${item("reflection")}${item("next")}`;
  printWorksheet(sheet);
}

export function renderCareerPlan(root,ctx){
  const {state,shared}=ctx;
  const device=careerDevice(shared);
  const find=q=>root.querySelector(q);
  const input=id=>find(`[data-career-field="${id}"]`);
  function field(id){
    const [label,hint]=fields[id];
    const props=`data-career-field="${id}" maxlength="${limits[id]}" autocomplete="off" placeholder="${esc(hint)}"`;
    const value=esc(state.plan[id]);
    return `<label class="plan-field">${label}
      ${id==="direction"?`<input type="text" ${props} value="${value}">`:
        `<textarea rows="2" ${props}>${value}</textarea>`}</label>`;
  }
  function feedback(text){
    find("[data-career-status]").textContent=text;
  }
  function suggestions(){
    const f=occupationField(state.plan.direction.trim());
    const actions=f?[
      ["試做任務",fieldActivity(f.name)],
      ["訪問從業員","請老師協助訪問一位從業員，問「"+timeQuestion(f.name)+"」記下最意外的答案。"]
    ]:[
      ["試做活動","參加一次校內活動，記下最投入的一個步驟和用到的強項。"],
      ["訪問從業員","請一位認識的在職人士分享一天的工作，記下最有興趣和最難的部分。"]
    ];
    actions.push(["比較招聘廣告","找兩份同類職位的招聘廣告，比較日常職責、能力要求和上班時間。"]);
    const panel=find("[data-career-ideas]");
    panel.innerHTML=actions.map(([label],i)=>`<button class="outline small" data-career-idea="${i}">${label}</button>`).join("");
    panel.onclick=e=>{
      const button=e.target.closest("[data-career-idea]");
      if(!button)return;
      const action=actions[Number(button.dataset.careerIdea)][1];
      const plan=state.plan;
      if(plan.action!==action){
        if(plan.action.trim()&&!confirm("以這個建議取代現有行動？其他內容會保留。"))return;
        input("action").value=plan.action=action;
        plan.done=false;
        syncAction();
        feedback("");
      }
      guideFocus(input("action"));
    };
  }
  function syncAction(){
    const done=find("[data-career-done]");
    done.disabled=!state.plan.action.trim();
    if(done.disabled)state.plan.done=false;
    done.checked=state.plan.done;
    find("[data-career-countdown]").textContent=state.plan.day&&validDay(state.plan.day)?countdown(state.plan.day):"";
  }
  function draw(){
    const plan=state.plan;
    root.innerHTML=`<div class="career-plan">
      <section class="plan-card career-direction">
        ${field("direction")}
        <button class="outline small" data-career-lookup>到職業探索看看 →</button>
      </section>
      <section class="plan-card">
        <h3>認識自己</h3>
        ${field("strengths")}${field("example")}
        <fieldset class="career-values"><legend>工作時，我重視甚麼？<small>最多選三項</small></legend>
          ${values.map(v=>`<label><input type="checkbox" value="${v}" ${plan.values.includes(v)?"checked":""}>${v}</label>`).join("")}
          <span role="status"></span>
        </fieldset>
      </section>
      <section class="plan-card career-action">
        <h3>下一步行動</h3>
        <div class="student-help" data-career-ideas aria-label="行動建議"></div>
        ${field("action")}
        <div class="plan-row">
          <label class="plan-field">回顧日期<input type="date" min="2000-01-01" max="2099-12-31" data-career-day value="${esc(plan.day)}"></label>
          <span data-career-countdown></span>
          <label class="career-done"><input type="checkbox" data-career-done>已完成行動</label>
        </div>
      </section>
      <section class="plan-card">
        <h3>回顧和調整</h3>
        ${field("reflection")}${field("next")}
      </section>
      <section class="plan-card career-files">
        <div class="student-help">
          ${shared?"":'<button class="cta small" data-career-save>儲存到這部裝置</button><button class="outline small" data-career-load>讀取已存計劃</button>'}
          <button class="${shared?"cta":"outline"} small" data-career-print>列印或另存 PDF</button>
        </div>
        <p role="status" data-career-status></p>
        <small>${shared?"重載或交機會清除這份計劃。":"只儲存這份計劃，不包括搜尋和比較。重載會清除未儲存的內容。"}</small>
        <div class="plan-row"><button class="back small" data-career-reset>清空本頁計劃</button>
        ${shared?"":'<button class="back small" data-career-delete>刪除已存計劃</button>'}</div>
      </section>
    </div>`;
    suggestions();
    syncAction();
  }
  // On short screens a browser may reveal just the caret when tabbing.
  // Keep the question and its answer together, including under the sticky bar.
  root.addEventListener("focusin",({target})=>{
    const row=target.closest(".plan-field");
    if(!row)return;
    requestAnimationFrame(()=>{
      if(document.activeElement===target)row.scrollIntoView({block:"nearest",behavior:"instant"});
    });
  });
  root.oninput=({target})=>{
    const id=target.dataset.careerField;
    if(!id)return;
    state.plan[id]=target.value;
    feedback("");
    if(id==="direction")suggestions();
    if(id==="action"){
      state.plan.done=false;
      syncAction();
    }
  };
  root.onchange=({target})=>{
    const plan=state.plan;
    if(target.matches(".career-values input")){
      const values=[...root.querySelectorAll(".career-values input:checked")].map(el=>el.value);
      const status=find(".career-values [role=status]");
      if(values.length>3){
        target.checked=false;
        status.textContent="已選三項。先取消一項，再選另一項。";
        return;
      }
      plan.values=values;
      status.textContent="";
    }
    if(target.matches("[data-career-day]"))plan.day=target.value;
    if(target.matches("[data-career-done]"))plan.done=target.checked;
    syncAction();
    feedback("");
  };
  root.onclick=e=>{
    const button=e.target.closest("button");
    if(!button)return;
    const d=button.dataset,plan=state.plan;
    if(d.careerLookup!==undefined){
      state.lookup=plan.direction.trim();
      return ctx.open("role");
    }
    if(d.careerReset!==undefined){
      if(!confirm("清空本頁的中四計劃？職業比較和已儲存的副本會保留。"))return;
      state.plan=newCareerPlan();
      draw();
      return guideFocus(input("direction"));
    }
    if(d.careerPrint!==undefined||d.careerSave!==undefined){
      if(!find("[data-career-day]").reportValidity())return;
    }
    if(d.careerPrint!==undefined)return printPlan(plan);
    if(shared)return;
    try{
      if(d.careerSave!==undefined){
        if(!hasPlan(plan))return feedback("先寫下一個想法或選一項工作條件。");
        if(device.save(plan,msg=>confirm(msg)))feedback("已儲存中四計劃。下次可在這裏按「讀取已存計劃」。");
      }
      if(d.careerLoad!==undefined){
        const restored=device.load();
        if(hasPlan(plan)&&!confirm("以已儲存的計劃取代本頁內容？"))return;
        state.plan=restored;
        draw();
        guideFocus(input("direction"));
        feedback("已讀取中四計劃。");
      }
      if(d.careerDelete!==undefined&&device.remove(msg=>confirm(msg)))feedback("已刪除本機副本。本頁內容仍然保留。");
    }catch(err){feedback(err.message);}
  };
  draw();
}
