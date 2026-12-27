import {readSchool,schoolLink,exampleSchool,slots,slotIds,autoAssign} from "./school-grid.js";
import {subjectNames,extensionNames,blockNames} from "./junior-plan.js";
import {escapeHTML as esc} from "./interview-view.js";

const countSelect=(name,title,n)=>`<label class="plan-field">${title}
  <select name="${name}">${[1,2,3].map(i=>`<option value="${i}" ${i===n?"selected":""}>${i} 科</option>`).join("")}</select></label>`;
const label=id=>extensionNames[id]||subjectNames[id];
const shortSlot=value=>value==="other"?"獨立":"X"+value;
const empty=()=>({version:1,min:2,max:3,slots:{}});
export function schoolLabels(school,id){
  return school.slots[id]?.map(shortSlot).join(" / ")||"未開辦";
}
export function schoolPanel(state){
  const {school}=state;
  const draft=state.gridDraft??school??empty();
  return `<h3>校本選科表</h3>
    <p>按學校本屆選科表勾選開辦欄次。可在多欄開班的科目可複選，系統只會安排其中一欄。不勾選代表未開辦。「獨立」不佔欄，如課後上課，仍須查清實際時間。</p>
    <div class="jr-school-actions plan-note">
      <div class="plan-row"><b>${school?"已套用選科表 · "+Object.keys(school.slots).length+" 個選項":"未套用 · 可先試填例子"}</b>
      ${school?'<button class="back small" data-grid-action="off">停用並清除欄次</button>':""}</div>
      <p>只會分享已套用的欄次及科數。未包括個人選科、成績或學校名稱。</p>
      <div class="plan-row"><button class="outline small" data-grid-action="import">匯入選科表</button>
      <input type="file" hidden accept="application/json,.json" data-grid-input>
      ${school?`<button class="outline small" data-grid-action="export">匯出 JSON</button>
        <button class="outline small" data-grid-action="share">分享連結及 QR 碼</button>`:""}</div>
      <div data-grid-share></div>
    </div>
    <div class="jr-grid-search">
      <label class="plan-field">快速找欄次
        <input type="search" data-grid-query maxlength="40" placeholder="例如 化學、ICT、M1"></label>
      <button class="back small" data-grid-all>顯示全部</button>
    </div>
    <form class="jr-grid-editor">
      <div class="plan-row">
        <button type="button" class="back small" data-grid-action="example">填入示例</button>
        <button type="button" class="back small" data-grid-action="clear">清空草稿</button>
        ${school?'<button type="button" class="back small" data-grid-action="restore">還原已套用選科表</button>':""}
      </div>
      <div class="plan-dates">${countSelect("min","最少選修",draft.min)}${countSelect("max","最多選修",draft.max)}</div>
      <p class="hint">M1、M2 另計，不佔上述科數，最多選一個。如會佔用選科時段，請在下方勾選相應欄次。</p>
      <div data-grid-notice role="status" tabindex="-1">${esc(state.gridNotice??(state.gridDraft?"草稿未套用。":""))}</div>
      <div class="plan-row"><button class="cta small" type="submit">套用並安排欄次</button>
        <button type="button" class="back small" data-j-step="compare">返回比較組合</button></div>
      <div class="jr-grid-cells">
        ${slotIds.map(id=>`<fieldset data-grid-id="${id}"><legend>${label(id)}</legend><div>
          ${slots.map(slot=>`<label><input type="checkbox" name="${id}" value="${slot}" aria-label="${label(id)} ${blockNames[slot]}" ${draft.slots[id]?.includes(slot)?"checked":""}>
            <span>${shortSlot(slot)}</span></label>`).join("")}</div></fieldset>`).join("")}
      </div>
      <div class="plan-row"><button class="cta small" type="submit">套用並安排欄次</button>
        <button type="button" class="back small" data-j-step="compare">返回比較組合</button></div>
    </form>`;
}
function readDraft(form){
  const data=new FormData(form),draft=empty();
  draft.min=Number(data.get("min"));draft.max=Number(data.get("max"));
  for(const id of slotIds)if(data.has(id))draft.slots[id]=data.getAll(id);
  return draft;
}
function download(school){
  const link=document.createElement("a");
  link.download="school-subjects.json";
  link.href=URL.createObjectURL(new Blob([JSON.stringify(readSchool(school),null,2)],{type:"application/json"}));
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
async function share(school,out){
  const url=schoolLink(school,location.href);
  out.innerHTML=`<label class="plan-field">共用入口 · 學生開啟後載入這份選科表
    <input type="text" readonly value="${esc(url)}"></label>
    <button class="outline small" data-grid-action="copy">複製連結</button><span role="status"></span>
    ${["127.0.0.1","localhost","[::1]"].includes(location.hostname)?"<p>本機預覽連結只可在這部機使用。在正式網站上建立連結才可跨裝置分享。</p>":""}
    <div class="jr-grid-qr">正在產生 QR 碼…</div>`;
  const frame=out.querySelector(".jr-grid-qr");
  try{
    const {qrSvg}=await import("./classroom-qr.js");
    frame.innerHTML=qrSvg(url);
    frame.querySelector("svg").setAttribute("aria-label","掃描開啟校本選科表");
  }catch{frame.textContent="未能產生 QR 碼，請使用上方連結。";}
}
export function bindSchool(root,s,draw,changeStep){
  const form=root.querySelector(".jr-grid-editor");
  const file=root.querySelector("[data-grid-input]");
  const notice=root.querySelector("[data-grid-notice]");
  const sharing=root.querySelector("[data-grid-share]");
  const search=root.querySelector("[data-grid-query]");
  function filter(){
    const query=search.value.trim().normalize("NFKC").toLowerCase();
    let count=0;
    for(const row of form.querySelectorAll("[data-grid-id]")){
      const id=row.dataset.gridId;
      row.hidden=!(label(id)+" "+id).toLowerCase().includes(query);
      if(!row.hidden)count++;
    }
    notice.textContent=query?(count?`只顯示 ${count} 個選項，其他欄次會保留。`:"未找到科目，請縮短關鍵字或顯示全部。"):(s.gridNotice||"");
  }
  search.oninput=filter;
  root.querySelector("[data-grid-all]").onclick=()=>{search.value="";filter();search.focus();};
  function message(value){notice.textContent=s.gridNotice=value;notice.focus();}
  function draft(data,value){
    s.gridDraft=data;s.gridNotice=value;draw();
    root.querySelector("[data-grid-notice]").focus();
  }
  form.addEventListener("input",()=>{
    s.gridDraft=readDraft(form);
    notice.textContent=s.gridNotice="草稿未套用，請按「套用並安排欄次」。";
  });
  form.onsubmit=e=>{
    e.preventDefault();
    try{
      const school=readSchool(readDraft(form));
      if(s.plans.some(p=>Object.keys(p.blocks).length)&&!confirm("套用後會重新安排兩個組合的欄次，已選科目會保留。繼續？"))return;
      s.school=school;s.offered=false;s.gridDraft=null;s.gridNotice="已套用選科表。";s.linkNotice="";
      s.plans.forEach(p=>autoAssign(p,school));
      changeStep("compare");
    }catch(error){message(error.message);}
  };
  file.onchange=async()=>{
    const selected=file.files?.[0];if(!selected)return;
    file.value="";
    try{
      if(selected.size>8192)throw Error();
      const data=readSchool(JSON.parse(await selected.text()));
      if(form.isConnected&&(!s.gridDraft||confirm("以匯入的選科表取代草稿？")))
        draft(data,"已讀取檔案。請核對科數及欄次，再按套用。");
    }catch{if(form.isConnected)message("未能讀取。請使用本網站匯出、8 KB 以內且有效的校本選科表 JSON。");}
  };
  root.querySelectorAll("[data-grid-action]").forEach(button=>button.onclick=()=>{
    const key=button.dataset.gridAction;
    if(key==="import")return file.click();
    if(key==="share")return share(s.school,sharing);
    if(key==="export")return download(s.school);
    if(key==="off"){
      if(!confirm("停用校本選科表及清除兩組欄次？保留所選科目。"))return;
      s.plans.forEach(p=>p.blocks={});
      s.school=null;s.offered=false;s.gridDraft=null;s.gridNotice="已停用，現在可逐科手動填欄。";s.linkNotice="";
      return draw();
    }
    if(s.gridDraft&&!confirm("取代未套用的草稿？"))return;
    if(key==="example")draft(exampleSchool(),"已填入虛構示例，請按校方資料修改後再套用。");
    if(key==="restore")draft(null,"已還原。");
    if(key==="clear")draft(empty(),"已清空草稿，請勾選開辦科目。");
  });
  sharing.onclick=async e=>{
    if(!e.target.closest("[data-grid-action=copy]"))return;
    const input=sharing.querySelector("input"),status=sharing.querySelector("[role=status]");
    try{await navigator.clipboard.writeText(input.value);status.textContent=" 已複製。";}
    catch{input.select();status.textContent=" 已選取，請手動複製。";}
  };
}
