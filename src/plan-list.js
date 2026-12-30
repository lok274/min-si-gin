import {encodePlans,stages,tasks,maxPlans,validDay,countdown,nextEvent,daysUntil} from "./plan-records.js";
import {hongKongDay} from "./interview-calendar.js";
import {escapeHTML as esc} from "./interview-view.js";
import {applicationInfo} from "./application-search.js";
import {importButtons,previewChoices} from "./application-import.js";

const filters=selected=>stages.map((s,i)=>`<option value="${i}" ${i===selected?"selected":""}>${s}</option>`).join("");
const remaining=(day,today)=>day?`<span class="plan-tag">${countdown(day,today)}</span>`:"";
function card(row,item,today,open,applying){
  const i=row.index, event=nextEvent(row,today);
  return `<article class="plan-card application" data-application="${i}">
    <div class="plan-row"><span class="plan-tag">${stages[item.stage]}</span>
      <small>${esc([row.institution,row.code,row.year||"學年待核實"].filter(Boolean).join(" · "))}</small></div>
    <h3 ${applying?'tabindex="-1"':""}>${esc(row.title)}</h3>
    ${applying?applicationInfo(row):""}
    <p>${esc(row.schedule.label)}${event?` · 公開日程 ${esc(event.date)}${event.end?" 至 "+esc(event.end):""} ${esc(event.label)}`:""}</p>
    <div class="plan-dates">
      <label class="plan-field">申請進度<select data-edit="stage">${filters(item.stage)}</select></label>
      <label class="plan-field">個人申請限期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="deadline" value="${item.deadline}">${remaining(item.deadline,today)}</label>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="date" value="${item.date}">${remaining(item.date,today)}</label>
    </div>
    <details class="plan-check" ${open?"open":""}><summary>準備清單 · ${item.done.length} / ${tasks.length} <progress aria-label="準備清單完成度" max="${tasks.length}" value="${item.done.length}"></progress></summary>
      ${tasks.map((task,j)=>`<label><input type="checkbox" data-task="${j}" ${item.done.includes(j)?"checked":""}>${task}</label>`).join("")}
    </details>
    <div class="plan-row">
      <button class="outline small" data-plan-details>課程及面試</button>
      ${applying?`<button class="outline small" data-admissions="${i}">入讀要求</button>`:'<button class="outline small" data-plan-route>升學路線</button>'}
      <button class="back small" data-planner="updates" data-index="${i}">查看更新</button>
      <button class="back small" data-quick="${i}">5 分鐘短練</button>
      ${applying?`<button class="outline small" data-start-course="${i}">完整模擬面試</button>`:""}
      <button class="back small plan-remove" data-unsave>移除</button>
    </div></article>`;
}

export function renderList(root,ctx) {
  const {store,rows,state,visit,applying}=ctx;
  const byIndex=new Map(rows.map(r=>[r.index,r]));
  const pinned=ctx.index;
  // A course shortcut starts unfiltered, but Back restores this visit's own choices.
  visit.filter??=pinned!=null?"":state.stageFilter??"";
  const setFilter=value=>visit.filter=state.stageFilter=value;
  const opened=visit.opened??=new Set(pinned==null?[]:[pinned]);
  root.addEventListener("toggle",({target})=>{
    if(!target.matches("details.plan-check"))return;
    const i=Number(target.closest("[data-application]").dataset.application);
    if(target.open)opened.add(i);else opened.delete(i);
  },true);
  const overview=(list,today)=>{
    const dates=list.flatMap(([i,it])=>it.stage>=5?[]:[...(it.stage<2?[[i,it.deadline,"申請"]]:[]),...(it.stage<4?[[i,it.date,"面試"]]:[])])
      .filter(([,date])=>date&&daysUntil(date,today)>=0).sort((a,b)=>a[1].localeCompare(b[1]));
    const first=dates[0];
    if(applying)return `<div><small>我的申請清單</small><h3>${list.length} 個課程</h3></div>
      <div>${first?`<small>下一個${first[2]==="申請"?"申請限期":"面試"} · ${first[1]} · ${countdown(first[1],today)}</small><br>
        <button class="path-text" data-nearest="${first[0]}">${esc(byIndex.get(first[0]).title)} →</button>`:
        list.length?"填寫個人限期或面試日期，查看倒數。":'<button class="path-text" data-add-course>找課程，加入清單 →</button>'}</div>`;
    return `<div><small>我的升學清單</small><h3>${list.length} 個選擇</h3></div>
       <div>${first?`<small>最近的個人${first[2]}日期 · ${first[1]} · ${countdown(first[1],today)}</small><br><button class="path-text" data-nearest="${first[0]}">${esc(byIndex.get(first[0]).title)} →</button>`:"<strong>先揀課程，再定下一步</strong><p>在課程詳情選「加入清單」，收到通知後填寫個人日期。</p>"}</div>`;
  };
  const draw=(msg="",focus=null)=>{
    const today=hongKongDay();
    const list=[...store.records.entries()];
    const {filter}=visit;
    const settingsOpen=root.querySelector("[data-apply-settings]")?.open;
    const shown=list.filter(([,it])=>filter===""||it.stage===Number(filter)).sort(([a],[b])=>Number(b===pinned)-Number(a===pinned));
    root.innerHTML=`<div class="plan-overview">${overview(list,today)}</div>
    ${applying?`<p class="plan-note">本站只記錄進度。請到聯招或院校網站遞交申請，面試以個人邀請為準。</p>
      ${store.shared?"":importButtons(ctx.hasStudyChoices)}
      <p class="hint">${store.shared?"共用模式只在本分頁暫存。":store.remember?"已在此瀏覽器記住清單，其他使用者也能查看。":"重載會清除清單，可在私人裝置儲存。"}${list.length?" 日期按香港時間倒數。":""}</p>`:
      `<p class="plan-note">${store.shared?"共用模式只在此分頁暫存。交機前請按「清除資料並交機」。":store.remember?"此瀏覽器會記住收藏、進度及日期。任何使用者均可查看。":"只保留在本分頁，重載即清除。可選擇在私人裝置記住清單。"} 個人日期按香港日曆倒數。公開日程不代表已獲邀。</p>`}
    ${applying&&!store.shared?`<details data-apply-settings ${settingsOpen?"open":""}><summary>儲存及備份清單</summary>`:""}
    ${!store.shared?`<div class="plan-row plan-controls">
      <label><input type="checkbox" data-remember ${store.remember?"checked":""}> 在這部私人裝置記住清單</label>
      <button class="back small" data-export-plan ${list.length?"":"disabled"}>下載備份</button>
      <button class="back small" data-import-plan>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-import-file>
      </div><p class="hint">備份為未加密 JSON，僅含課程、進度、日期及準備清單。匯入會保留現有項目。</p>`:""}
    ${applying&&!store.shared?"</details>":""}
    ${store.shared?'<button class="outline small" data-hand-over>清除資料並交機</button>':""}
    ${applying?'<button class="back small" data-interview-calendar>公開面試日程及限期</button>':""}
    <div class="plan-row" ${applying&&!list.length&&!store.warning&&!store.remember?"hidden":""}>
      <label class="plan-field">篩選進度<select data-filter-stage><option value="">所有進度</option>${filters(filter===""?-1:Number(filter))}</select></label>
      ${applying&&!list.length?"":'<button class="outline small" data-add-course>搜尋課程</button>'}
      <button class="back small plan-remove" data-empty-plan ${list.length||store.warning||store.remember?"":"disabled"}>清除清單</button>
    </div>
    <p role="status" class="plan-feedback">${esc([store.warning,msg].filter(Boolean).join(" "))}</p>
    <div class="plan-list">${shown.map(([i,item])=>card(byIndex.get(i),item,today,opened.has(i),applying)).join("")||
      (list.length?"此進度下未有課程。":applying?"":'<div class="plan-card"><h3>未決定讀甚麼？</h3><p>由喜歡的活動開始，找出值得了解的課程。</p><button class="cta small" data-find-match>按興趣探索課程 →</button></div>')}</div>`;
    if(applying&&!list.length&&focus==="[data-filter-stage]")focus="[data-add-course]";
    if(focus)root.querySelector(focus)?.focus({preventScroll:true});
  };
  root.onchange=async e=>{
    const el=e.target,data=el.dataset;
    if(el.hasAttribute("data-remember")){
      if(!el.checked&&!confirm("會刪除此裝置的備存清單，保留分頁內的項目。繼續？")){el.checked=true;return;}
      if(el.checked&&store.warning&&!confirm("裝置上的清單可能不同，確定以本分頁清單取代？")){el.checked=false;return;}
      store.setRemember(el.checked, Boolean(el.checked&&store.warning));
      draw("","[data-remember]");return;
    }
    if(el.hasAttribute("data-import-file")&&!store.shared){
      const file=el.files[0];if(!file)return;
      // Clearing the list replaces the input. Closing the dialog may leave it connected.
      const current=()=>el.isConnected&&root.closest("dialog")?.open&&el.files[0]===file;
      try{
        if(file.size>160000){
          draw("無法匯入：備份檔案過大（上限 160 KB）。原有清單未更改。","[data-import-plan]");
          return;
        }
        const text=await file.text();
        if(!current())return;
        const {added,missing,duplicates}=store.merge(text);
        ctx.refresh();
        setFilter("");
        draw(`已加入 ${added} 項，略過 ${duplicates} 項重複及 ${missing} 項無法對應的課程。`,"[data-import-plan]");
      }catch(err){if(current())draw(err?.message==="合併後超出上限"?
        "無法匯入：合併後超出 "+maxPlans+" 項上限。請先核對清單，原有資料未更改。":
        "無法匯入。請使用本網站的有效 JSON 備份，原有清單未更改。","[data-import-plan]");}
      return;
    }
    if(el.hasAttribute("data-filter-stage")){setFilter(el.value);draw("","[data-filter-stage]");return;}
    const article=el.closest("[data-application]");if(!article)return;
    const i=Number(article.dataset.application);
    const item=store.records.get(i);
    if(!item)return;
    const key=data.edit;
    if(key){
      if(key!=="stage"&&(el.validity.badInput||el.value&&!validDay(el.value))){el.reportValidity();return;}
      const remembered=store.remember;
      store.update(i,{[key]:key==="stage"?Number(el.value):el.value});
      if(key!=="stage"&&remembered===store.remember){
        // Leave the date caret in place unless a failed save needs a new storage notice.
        const today=hongKongDay();
        el.parentElement.querySelector(".plan-tag")?.remove();
        el.insertAdjacentHTML("afterend",remaining(el.value,today));
        root.querySelector(".plan-overview").innerHTML=overview([...store.records],today);
        root.querySelector(".plan-feedback").textContent=store.warning;
        return;
      }
      if(key==="stage"&&visit.filter!=="")setFilter("");
    }else if(data.task!==undefined){
      const done=new Set(item.done);
      if(el.checked)done.add(Number(data.task));else done.delete(Number(data.task));
      store.update(i,{done:[...done]});
    }else return;
    const focus=`[data-application="${i}"] `+(key?`[data-edit="${key}"]`:`[data-task="${data.task}"]`);
    const prev=el.getBoundingClientRect().top;
    draw();
    const next=root.querySelector(focus);
    next.focus({preventScroll:true});
    root.closest("dialog").scrollTop+=next.getBoundingClientRect().top-prev;
  };
  root.onclick=event=>{
    const el=event.target.closest("button");
    if(!el)return;
    const d=el.dataset, i=Number(el.closest("[data-application]")?.dataset.application);
    if(d.handOver!==undefined&&store.shared)return ctx.handover();
    if(d.addCourse!==undefined)ctx.search();
    if(d.fromStudy)return previewChoices(root,ctx,el,added=>{
      setFilter("");ctx.refresh();
      draw(`已從中五收藏加入 ${added} 個課程，請核對學年和限期。`,'[data-from-study="'+d.fromStudy+'"]');
      root.closest("dialog").scrollTop=0;
    });
    if(d.nearest!==undefined)ctx.openPlan(Number(d.nearest));
    if(d.planDetails!==undefined)ctx.openCourse(i);
    if(d.planRoute!==undefined)ctx.openPath(i);
    if(d.findMatch!==undefined)ctx.openMatch("");
    if(d.unsave!==undefined&&confirm("確定移除這個課程及相關進度？")){
      store.remove(i);opened.delete(i);ctx.refresh();draw("已移除。","[data-filter-stage]");
    }
    if(d.emptyPlan!==undefined&&confirm("清除本清單、申請進度及日期？此操作無法復原。")){
      store.clear();opened.clear();setFilter("");ctx.refresh();draw("已清除分頁清單。","[data-filter-stage]");
    }
    if(d.importPlan!==undefined&&!store.shared)root.querySelector("[data-import-file]").click();
    if(d.exportPlan!==undefined&&!store.shared){
      const url=URL.createObjectURL(new Blob([encodePlans(store.records)],{type:"application/json"}));
      const a=document.createElement("a");a.href=url;a.download="Min-Si-Gin-Plan-"+hongKongDay()+".json";a.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    }
  };
  draw();
  if(applying&&!ctx.resume&&pinned!=null){
    const title=root.querySelector(`[data-application="${pinned}"] h3`);
    title?.focus({preventScroll:true});
    title?.closest("article").scrollIntoView({block:"start",behavior:"instant"});
  }
}
