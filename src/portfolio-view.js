import {printWorksheet} from "./classroom.js";
import {escapeHTML as esc} from "./interview-view.js";
import {identity} from "./plan-records.js";
import {fields,preferences,strengths} from "./subject-guide.js";
import {grades,subjects} from "./dse.js";
import {blockNames,planNames,subjectNames,schoolWarnings} from "./junior-plan.js";
import {progressSummary} from "./progress-data.js";
import {maxTargets,newProfile} from "./portfolio-base.js";
import {snapshot,readPortfolio,applyPortfolio,portfolioDevice,listedMarks,markNames,maxBytes} from "./portfolio.js";
import {parseCatalogueQuery,matchesQuery,groupQueryNote,queryIssue} from "./catalogue-search.js";
import "./portfolio.css";

const label=r=>[r.code,r.title,r.institution,r.year||"學年待核實"].filter(Boolean).join(" · ");
function chosen(match){
  if(!match)return "";
  return [...match.areas.map(k=>fields[k][0]),...match.skills.map(i=>strengths[i]),
    ...match.styles.map(i=>preferences[i]),match.job].filter(Boolean).join("、");
}
function subjectsIn(plan){
  const keys=[...plan.ids,...(plan.ext?[plan.ext]:[])];
  return keys.map(id=>(subjectNames[id]||id)+"（"+blockNames[plan.blocks[id]||""]+"）").join("、")||"未選科";
}
function planSummary(junior){
  return (junior?.plans??[]).map((p,i)=>
    `<p><strong>${planNames[i]}</strong>　${esc(subjectsIn(p))}</p>`+
    schoolWarnings(p,junior.school).map(x=>`<p class="folio-warning">${esc(x)}</p>`).join("")).join("")
    ||"<p>還未試排選科組合。</p>";
}
const markText=marks=>listedMarks(marks).map(([k,v])=>markNames[k]+" "+v).join("、")||"未填寫";
const opts=(pairs,value)=>`<option value="">未填</option>`+pairs.map(([k,t])=>
  `<option value="${k}" ${value===k?"selected":""}>${t}</option>`).join("");
const markOptions=grades.map(g=>[g,g]);
function gradeEditor(goals,input){
  const select=(key,title,items,value)=>`<label class="plan-field">${title}
    <select data-goal="${key}" autocomplete="off">${opts(items,value)}</select></label>`;
  return `<p>預計成績來自「DSE 配對」。在下方填上自己希望達到的等級。</p>
    <p class="plan-note" data-estimate>預計　${esc(markText(input))}</p>
    <div class="folio-grades">
    ${["zh","en","math","csd"].map(k=>select(k,markNames[k]+"目標",k==="csd"?
      [["pass","達標"],["fail","未達標"]]:markOptions,goals[k])).join("")}
    ${goals.electives.map(([key,value],i)=>select("id"+i,"選修 "+(i+1),Object.entries(subjects),key)+
      select("value"+i,"目標等級 "+(i+1),markOptions,value)).join("")}
    ${select("ext","數學延伸",[["M1","M1"],["M2","M2"]],goals.ext)}
    ${select("extGrade","延伸目標",markOptions,goals.extGrade)}</div>
    <p data-goal-gap aria-live="polite"></p>
    <button class="outline small" type="button" data-folio-dse>填寫預計成績及配對</button>`;
}
function compareGrades(goals,forecast){
  const from=new Map(listedMarks(forecast)), lines=[];
  for(const [id,value] of listedMarks(goals)){
    if(from.has(id))lines.push(`${markNames[id]}　預計 ${from.get(id)} → 目標 ${value}`);
  }
  return lines.join("\n")||"填寫同一科的目標及預計成績，就可並排對照。";
}
function printPortfolio(data,byId){
  const {profile:p,match,junior,progress,grades:marks,day}=data;
  const sheet=document.createElement("article");
  sheet.className="lesson-print folio-print";
  const text=value=>esc(value||"尚未填寫");
  sheet.innerHTML=`<h1>面試見　我的生涯規劃</h1><p>${day}　·　個人討論用</p>
    <h2>興趣與強項</h2><p>${text(chosen(match))}</p><p>${text(p.interests)}</p>
    <h2>高中選科</h2>${planSummary(junior)}
    <h2>職業目標</h2><p>${text(p.job)}</p>
    <h2>目標課程</h2>${p.targets.map(id=>`<p>${text(label(byId.get(id)))}</p>`).join("")||"<p>尚未選擇</p>"}
    ${marks?`<h2>DSE 學習目標</h2><p>目標　${text(markText(marks.goals))}</p>
      <p>預計　${text(markText(marks.forecast))}</p>`:""}
    <h2>課外活動與經歷</h2><p>${text(p.experiences)}</p>
    <h2>面試練習與自評</h2><p>${text(progressSummary(progress))}</p>
    <h2>下一步</h2><p>${text(p.next)}</p>
    <p>升學條件與校內選科安排須按適用學年再核實。自評只供反思。</p>`;
  printWorksheet(sheet);
}
function download(text){
  const url=URL.createObjectURL(new Blob([text],{type:"application/json"}));
  const link=document.createElement("a");
  link.download="min-si-gin-portfolio.json";
  link.href=url;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

export function renderPortfolio(root,ctx){
  const {state,store,rows}=ctx;
  const byId=new Map(rows.map(r=>[identity(r),r]));
  const profile=state.profile??=newProfile();
  const device=portfolioDevice(store.shared);
  const $=q=>root.querySelector(q);
  let stored=null,warn="",readSequence=0;
  const filter=state.folioSearch??={query:"",selected:""};
  if(!store.shared){
    try{stored=device.load();}catch(err){warn=err.message;}
  }
  const labelText=(k,title,max,placeholder)=>`<label class="plan-field">${title}
    <textarea data-folio-field="${k}" maxlength="${max}" rows="3" autocomplete="off"
      placeholder="${esc(placeholder)}">${esc(profile[k])}</textarea></label>`;
  const suggested=state.match?.job;
  root.innerHTML=`<div class="folio">
    <div class="plan-overview"><div><small>個人規劃 · 本分頁</small><h3>我的生涯檔案</h3></div>
      <span data-folio-count></span></div>
    <p class="plan-note">${store.shared?"共用模式不讀寫本機副本，離開前請清除資料並交機。":
      "現時只在這個分頁編輯。要下次繼續，可手動儲存或下載備份，重開時再載入。"} 請勿輸入姓名、聯絡資料或證件號碼。</p>
    ${store.shared?"":`<div class="plan-row" data-copy-controls>
      <button class="outline small" type="button" data-folio-load ${stored===null?"disabled":""}>載入本機副本</button>
      <button class="back small" type="button" data-folio-import>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-folio-file>
      <small data-copy-status>${esc(warn|| (stored===null?"尚未儲存本機副本":"本機已有副本，未自動載入"))}</small></div>`}
    <div class="plan-grid">
      <section class="plan-card"><h3>興趣與強項</h3>
        <p>${esc(chosen(state.match)||"可從課程探索選擇興趣和強項。")}</p>
        <button class="path-text" type="button" data-folio-explore>前往課程探索 →</button>
        ${labelText("interests","我擅長或喜歡做的事",500,"例如組織班會活動、分析數據")}
      </section>
      <section class="plan-card"><h3>職業目標</h3>
        <label class="plan-field">我想了解的職業<input type="text" data-folio-field="job" autocomplete="off"
          maxlength="100" placeholder="例如物理治療師" value="${esc(profile.job)}"></label>
        ${suggested?`<button class="path-text" type="button" data-folio-use>帶入「${esc(suggested)}」</button>`:""}
        <div class="plan-row">
          <button class="path-text" type="button" data-folio-role>${profile.job.trim()?"查看工作內容與出路":"瀏覽全部職業"} →</button>
        </div>
        <h4>我的選科組合</h4>${planSummary(state.junior)}
        <button class="path-text" type="button" data-folio-junior>編輯選科 →</button>
      </section>
    </div>
    <section class="plan-card">
      <h3>目標課程</h3>
      <p>最多 ${maxTargets} 項。由「我的清單」加入時只複製課程，申請進度及日期仍留在原有清單。</p>
      <div data-folio-targets></div>
      <div class="plan-grid">
        <label class="plan-field">輸入課程編號、院校或名稱<input type="search" data-folio-query maxlength="80" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="plan-field"><span data-folio-options></span><select data-folio-course></select></label>
      </div>
      <div class="plan-row"><button class="outline small" data-folio-add>加入目標</button>
        <button class="outline small" data-folio-shortlist ${store.records.size?"":"disabled"}>從清單加入</button></div>
      <small data-target-message role="status"></small>
    </section>
    <details class="plan-card" ${ctx.grade===5?"open":""}><summary>DSE 目標及預計成績</summary>${gradeEditor(profile.goals,state.dse?.input)}</details>
    <div class="plan-grid">
      <section class="plan-card"><h3>活動與經歷</h3>
        ${labelText("experiences","記下一件值得分享的事",1800,["我遇到的問題、做了甚麼、結果和反思……","哪次活動最好玩？你最喜歡哪一步？","比較兩次活動，哪種做法你最想再試？","哪項活動影響了你的首選和後備？","你在科目專題中負責哪一步？用到甚麼技巧？","哪件事能說明你已具備目標課程需要的能力？","用具體行動、結果和反思解釋報讀動機。"][ctx.grade??0])}</section>
      <section class="plan-card"><h3>練習與下一步</h3>
        <p class="folio-lines">${esc(progressSummary(state.progress))}</p>
        <button class="path-text" data-folio-progress>查看面試訓練 →</button>
        ${labelText("next","下一步及完成時間",500,"例如星期五前問老師選科安排")}</section>
    </div>
    <section class="plan-card">
      <h3>保留我的計劃</h3>
      <label class="folio-tick"><input type="checkbox" data-folio-include>今次儲存、下載或列印時一併加入 DSE 目標及預計成績</label>
      <p class="hint">檔案包括以上內容、選科表、課程探索偏好及自選練習紀錄，不含回答、錄音或同伴筆記。${store.shared?"列印後請帶走紙本。":"本機副本及 JSON 備份沒有加密，使用此瀏覽器的人可載入本機副本。儲存後如有修改，請再次手動儲存。"}</p>
      <div class="plan-row">
        ${store.shared?"":`<button class="cta small" data-folio-save>儲存本機副本</button>
        <button class="outline small" data-folio-export>下載備份</button>`}
        <button class="outline small" data-folio-print>列印或另存 PDF</button></div>
      <div class="plan-row">${store.shared?'<button class="outline small" data-folio-hand>清除資料並交機</button>':
        '<button class="back small" data-folio-clear>清除分頁內的規劃</button><button class="back small plan-remove" data-folio-delete>刪除本機副本</button>'}</div>
      <p role="status" tabindex="-1" class="plan-feedback" data-folio-message></p>
    </section></div>`;
const say=text=>{
    const area=$("[data-folio-message]");
    area.textContent=text;
    area.focus({preventScroll:true});area.scrollIntoView({block:"nearest"});
  };
  const copyInfo=(message)=>{
    $("[data-copy-status]").textContent=message;
    $("[data-folio-load]").disabled=stored===null;
  };
  function refreshTargets(message=""){
    $("[data-folio-targets]").innerHTML=profile.targets.map(id=>{
      const row=byId.get(id);
      return `<div class="folio-target"><button type="button" class="path-text" data-view-goal="${row.index}">${esc(label(row))}</button>
        <button type="button" class="back small plan-remove" data-drop-goal="${row.index}" aria-label="移除目標 ${esc(row.code||row.title)}">移除</button></div>`;
    }).join("");
    $("[data-folio-count]").textContent=`目標 ${profile.targets.length} / ${maxTargets}　·　練習 ${state.progress?.history.length??0} 次`;
    $("[data-target-message]").textContent=message;
  }
  function roleLabel(){
    $("[data-folio-role]").textContent=profile.job.trim()?"查看工作內容與出路 →":"瀏覽全部職業 →";
  }
  $("[data-folio-query]").value=filter.query;
  function filterRows(){
    filter.query=$("[data-folio-query]").value;
    const query=parseCatalogueQuery(filter.query);
    const shown=rows.filter(r=>matchesQuery(r,query));
    $("[data-folio-options]").textContent=`選擇目標課程 · ${shown.length} 項 ${queryIssue(query)||groupQueryNote(query)}`.trim();
    $("[data-folio-course]").innerHTML=shown.map(r=>`<option value="${r.index}">${esc(label(r))}</option>`).join("")||"<option>沒有結果</option>";
    if(shown.some(row=>String(row.index)===filter.selected))$("[data-folio-course]").value=filter.selected;
    filter.selected=$("[data-folio-course]").value;
    $("[data-folio-add]").disabled=$("[data-folio-course]").disabled=!shown.length;
  }
  if(ctx.grade===5){
    const goals=$("[data-goal-gap]").closest("details");
    $("[data-folio-field=interests]").closest(".plan-grid").before(goals);
  }
  const reportGap=()=>{$("[data-goal-gap]").textContent=compareGrades(profile.goals,state.dse?.input);};
  refreshTargets();filterRows();reportGap();
  const include=()=>!!$("[data-folio-include]").checked;
  const capture=()=>snapshot(state,rows,include());
  const encoded=()=>{
    const text=JSON.stringify(capture(),null,2);
    readPortfolio(text,rows);
    return text;
  };
  function restore(text){
    const file=readPortfolio(text,rows);
    const outcome=file.grades?.forecast?"包括目標和預計成績。":file.grades?"包含目標成績，保留分頁的預計成績。":"不含成績，保留分頁的成績。";
    if(!confirm(`載入 ${file.day} 的檔案？有 ${file.profile.targets.length} 個目標及 ${file.progress.history.length} 次練習。將取代分頁內的生涯規劃、興趣、選科和訓練，保留申請清單。${outcome}`))return;
    applyPortfolio(state,file);
    ctx.forgetTrail(true);
    renderPortfolio(root,ctx);
    $("[data-copy-status]").textContent="已載入 "+file.day+" 的資料，"+outcome+"本機副本未更改。";
  }
  root.oninput=({target:t})=>{
    const key=t.dataset.folioField;
    if(["interests","experiences","next","job"].includes(key))profile[key]=t.value;
    if(key==="job")roleLabel();
    if(t.hasAttribute("data-folio-query"))filterRows();
  };
  root.onchange=async({target:t})=>{
    if(t.hasAttribute("data-folio-course"))filter.selected=t.value;
    const key=t.dataset.goal;
    if(key){
      if(/^(id|value)[0-2]$/.test(key))profile.goals.electives[Number(key.at(-1))][key.startsWith("id")?0:1]=t.value;
      else if(["zh","en","math","csd","ext","extGrade"].includes(key))profile.goals[key]=t.value;
      reportGap();return;
    }
    if(!t.hasAttribute("data-folio-file")||store.shared)return;
    const attempt=++readSequence,file=t.files[0];t.value="";
    if(!file)return;
    try{
      if(file.size>maxBytes)throw Error("備份檔案過大。");
      const text=await file.text();
      if(attempt===readSequence&&t.isConnected)restore(text);
    }catch(e){if(attempt===readSequence&&t.isConnected)say("未有匯入。"+e.message);}
  };
  root.onclick=event=>{
    const b=event.target.closest("button");
    if(!b)return;
    const d=b.dataset;
    const button=name=>Object.hasOwn(d,"folio"+name);
    if(button("Explore"))return ctx.openMatch("");
    if(button("Junior"))return ctx.openJunior(state.junior?.target);
    if(button("Role"))return ctx.openRole(null,profile.job.trim());
    if(button("Dse"))return ctx.openDse(null);
    if(button("Progress"))return ctx.openProgress();
    if(button("Use")){profile.job=suggested;$('[data-folio-field="job"]').value=profile.job;roleLabel();return;}
    if(button("Hand")&&store.shared)return ctx.handover();
    if(d.viewGoal!==undefined)return ctx.openCourse(Number(d.viewGoal));
    if(d.dropGoal!==undefined){
      profile.targets=profile.targets.filter(id=>byId.get(id).index!==Number(d.dropGoal));
      refreshTargets("已從目標移除，申請清單不變。");return;
    }
    if(button("Add")||button("Shortlist")){
      const ids=button("Add")?[Number($("[data-folio-course]").value)]:[...store.records.keys()];
      const selected=new Set(ids);
      const fresh=rows.filter(row=>selected.has(row.index)).map(identity).filter(id=>!profile.targets.includes(id));
      const n=Math.min(fresh.length,maxTargets-profile.targets.length);
      profile.targets.push(...fresh.slice(0,n));
      refreshTargets(fresh.length?`已加入 ${n} 項。`+(fresh.length>n?"已達上限，尚有 "+(fresh.length-n)+" 項未加入。":""):"已在目標內。");return;
    }
    try{
      if(button("Print"))return printPortfolio(capture(),byId);
      if(store.shared)return;
      if(button("Save")){
        const data=encoded();
        if(!confirm((stored===null?"儲存於這部私人裝置？":"以目前檔案取代本機副本？")+
          (include()?"會連同成績儲存。":"這份副本將不含成績。")+"此瀏覽器的其他使用者也能載入。"))return;
        device.write(data);stored=data;copyInfo("已手動儲存");
        say("已儲存本機副本。再次修改後請重新儲存。");return;
      }
      if(button("Export")){download(encoded());say("已建立備份，請妥善保管檔案。");return;}
      if(button("Import")){$("[data-folio-file]").click();return;}
      if(button("Load")){
        stored=device.load();
        if(stored===null){copyInfo("已沒有本機副本。");return;}
        restore(stored);return;
      }
      if(button("Delete")&&confirm("刪除本機的生涯檔案副本？本分頁資料會保留。")){
        device.write(null);stored=null;copyInfo("尚未儲存本機副本");say("已刪除本機副本。");return;
      }
      if(button("Clear")&&confirm("清除本分頁的生涯規劃、成績、興趣、選科、嘉年華進度、印章、造型、收藏及訓練紀錄？保留申請清單及本機副本。")){
        for(const key of Object.keys(state))delete state[key];
        ctx.forgetTrail();
        renderPortfolio(root,ctx);say("已清除分頁內的規劃。");
      }
    }catch(e){say("操作未完成。"+e.message);}
  };
}
