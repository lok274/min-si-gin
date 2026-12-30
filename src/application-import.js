import {escapeHTML as esc} from "./interview-view.js";
import {addChoices} from "./application-plan.js";
import {maxPlans} from "./plan-records.js";

export function importButtons(hasTab){
  return `<div class="plan-row">
    ${hasTab?'<button type="button" class="outline small" data-from-study="tab">從本分頁的中五收藏加入</button>':""}
    <button type="button" class="outline small" data-from-study="device">${hasTab?"讀取本機中五收藏":"從中五收藏加入"}</button>
  </div><div data-study-import></div>`;
}

// Previews are transient. Closing the list or switching tabs discards the
// selection without writing to the S5 worksheet or to the application list.
export function previewChoices(root,ctx,trigger,complete){
  if(ctx.store.shared||!ctx.applying)return;
  const panel=root.querySelector("[data-study-import]");
  const close=()=>{panel.replaceChildren();trigger.focus();};
  let choices;
  try{
    choices=ctx.studyChoices(trigger.dataset.fromStudy);
  }catch(error){
    panel.innerHTML=`<p role="alert" class="plan-note">${esc(error.message)}</p>`;
    return;
  }
  if(!choices.length){
    panel.innerHTML='<p role="status" class="plan-note">這份中五計劃沒有收藏課程。</p>';
    return;
  }
  panel.innerHTML=`<section class="plan-card">
    <h3 tabindex="-1">選擇要加入的中五收藏</h3>
    <p>只複製課程，原有進度和日期會保留。請核對收生學年。</p>
    ${choices.map(({row:r,label})=>`<label class="apply-option">
      <input type="checkbox" value="${r.index}" ${ctx.isSaved(r.index)?"disabled":""}>
      <span>${label?`<b>${label} · </b>`:""}${esc([r.code,r.title,r.institution,r.year||"學年待核實"].filter(Boolean).join(" · "))}
      ${ctx.isSaved(r.index)?"（已在清單）":""}</span></label>`).join("")}
    <p role="status" data-apply-selection></p>
    <div class="plan-row"><button class="cta small" data-add-choices disabled>加入已選課程</button>
      <button class="back small" data-cancel-choices>取消</button></div>
  </section>`;
  const submit=panel.querySelector("[data-add-choices]"),status=panel.querySelector("[role=status]");
  const selected=()=>[...panel.querySelectorAll("input:checked:not(:disabled)")].map(el=>Number(el.value));
  function update(){
    const count=selected().length,space=maxPlans-ctx.store.records.size;
    submit.disabled=!count||count>space;
    status.textContent=count>space?`清單最多 ${maxPlans} 項，還可加入 ${space} 項。`:`已選 ${count} 項`;
  }
  update();
  panel.onchange=update;
  panel.querySelector("[data-cancel-choices]").onclick=close;
  submit.onclick=()=>{
    const result=addChoices(ctx.store,choices,selected());
    complete(result.added);
  };
  panel.querySelector("h3").focus();
}
