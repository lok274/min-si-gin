import {catalogueRows} from "./course-library.js";
import {escapeHTML as esc} from "./interview-view.js";
import {hongKongDay} from "./interview-calendar.js";
import {buildUpdates,searchUpdates,readScan,scanSize,updateTypes,updateFilters,resetFilters} from "./updates-catalogue.js";
import {parseCatalogueQuery,queryIssue,groupQueryNote} from "./catalogue-search.js";
import "./updates.css";

const option=(v,label,selected)=>`<option value="${esc(v)}" ${selected===v?"selected":""}>${esc(label)}</option>`;
const options=(map,selected)=>Object.entries(map).map(([v,label])=>option(v,label,selected)).join("");
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const flag=txt=>`<span class="plan-tag">${esc(txt)}</span>`;
const year=r=>r.year||"學年待核實";
const batch=6;
const sourceStates={initial:"首次讀取",changed:"網頁有變",failed:"讀取失敗"};

function cohort(row){
  const src=row.fundingInfo.source||row.sources[0];
  return `<section>
    <b>${esc(year(row))}${row.archived?" · 歷史名錄":" · 較新名錄"}</b>
    <p>${esc(row.title)}<br>${esc(row.institution)}</p>
    <p>資助　${esc(row.fundingInfo.label)}</p>
    <p>面試　${esc(row.schedule.label)}</p>
    <p>入學要求　${row.requirements.length?row.requirements.map(([k,v])=>esc(k)+" "+esc(v)).join("、"):"暫無可比較的條件"}</p>
    ${src?link(src):""}
  </section>`;
}

function compare(row,previous,open){
  const fields=[["名稱",r=>r.title],["開辦機構",r=>r.institution],["資助類別",r=>r.fundingInfo.type]];
  const changed=fields.filter(([,read])=>read(row)!==read(previous)).map(([name])=>name);
  return `<details data-update-pair ${open?"open":""}>
    <summary>${esc(previous.year)} 與 ${esc(row.year)} · 比較學年</summary>
    <p>${changed.length?`名錄所列${changed.join("、")}有別。`:"名錄所列名稱、機構和資助類別相同。"}${esc(row.fundingNote||"")}</p>
    <div class="plan-grid">${cohort(previous)}${cohort(row)}</div>
    <p class="hint">按原有課程對應紀錄配對。舊年缺資料、待核實或只核對資助，均不能證明收生門檻或面試要求已改。</p>
  </details>`;
}

function card(item,s,saved){
  const {row:r,previous,flags,warning}=item;
  const {schedule:a,review}=r;
  const badges=[flags.notice?"已核實面試修訂":flags.interview?"面試資料補充":"",
    flags.admission?"收生資料核對":"",r.formerTitles?"有舊名稱":"",""+a.label];
  const markup=s.scan?.marked.get(r.index);
  const refs=[...a.sources,...(review?.sources||[])];
  const sources=refs.filter(([,url],i)=>refs.findIndex(([,u])=>url===u)===i);
  return `<article class="plan-card updates-card" data-update-index="${r.index}">
    <small>${esc([r.institution,year(r),r.route].join(" · "))}</small>
    <h4>${esc([r.code,r.title].filter(Boolean).join(" · "))}</h4>
    <div class="plan-row">${badges.filter(Boolean).map(flag).join("")}</div>
    ${warning?`<p class="updates-note" data-update-warning>${esc(warning)}</p>`:""}
    ${flags.conflict?`<p class="updates-note">${esc(a.note)}</p>`:""}
    ${a.revision?`<p><strong>本版整理</strong>　${esc(a.revision)}</p>`:""}
    ${!flags.conflict?`<p>${esc(a.note)}</p>`:""}
    ${r.intake?.successor?`<p>參照現行名稱　${esc(r.intake.successor)}</p>`:""}
    ${r.formerTitles?`<p>舊名稱　${esc(r.formerTitles.join("、"))}</p>`:""}
    ${a.dates.map(d=>`<p><b>${esc(d.date)}${d.end?' 至 '+esc(d.end):''}</b>　${esc(d.label)}</p>`).join("")}
    <p class="hint">${flags.intake?"課程異動":"面試資料"}核對日 ${esc(a.checkedOn||"待核實")}</p>
    ${review?`<p><b>收生核對範圍</b>　${esc(review.scope)}</p><p>${esc(review.note||"")}</p>
      <p class="hint">收生資料核對日 ${esc(review.reviewed)}</p>`:""}
    ${markup?`<p class="updates-note">本機檢查報告 · ${esc(s.scan.day)}　${markup.map(k=>sourceStates[k]).join("、")}。只供跟進。</p>`:""}
    <div class="plan-row">${sources.map(link).join("")}</div>
    ${previous?compare(r,previous,s.type==="years"):""}
    <div class="plan-row">
      <button class="outline small" data-update-course>${flags.intake?"查閱異動公告":"課程、收生及面試"}</button>
      ${flags.intake?"":`<button class="back small" data-update-save>${saved?"查看清單":"加入清單"}</button>`}
    </div>
  </article>`;
}

function scanSummary(scan){
  if(!scan)return "";
  const {count:c,day}=scan;
  const due=new Date(Date.parse(day)+14*86400000).toISOString().slice(0,10);
  return `<div class="updates-note">
    <p>${esc(day)} 本機報告 · ${scan.courses} 項課程，${scan.total} 個網址。${c.changed} 個有變，${c.failed} 個讀取失敗，${c.initial} 個首次讀取，${c.unchanged} 個未見變動。</p>
    <p>按報告日期推算，下次例行檢查於 ${esc(due)} 到期。讀取成功也不能確認面試安排。</p>
    <div class="plan-row"><button class="outline small" data-update-filter="scan">看 ${scan.marked.size} 項需覆查的課程</button>
    <button class="back small" data-update-unload>移除本機報告</button></div></div>`;
}

export function renderUpdates(root,ctx){
  const day=hongKongDay();
  const items=buildUpdates(catalogueRows,day);
  const s=updateFilters(items,ctx);
  const schools=[...new Set(items.map(i=>i.row.institution))].sort((a,b)=>a.localeCompare(b,"zh-HK"));
  const years=[...new Set(items.map(i=>i.row.year).filter(Boolean))].sort().reverse();
  const $=q=>root.querySelector(q);
  const metric=(type,title)=>`<button data-update-filter="${type}"><b>${items.filter(i=>i.flags[type]).length}</b>${title}</button>`;
  root.innerHTML=`<section class="updates">
    <h3>院校資料更新中心</h3>
    <p>最近整理 ${esc(items[0]?.day||"待核實")} · 香港日期 ${esc(day)}</p>
    <p class="hint">核對日是本站檢視資料的日期，校方公布時間可能不同。申請前請重看當屆公告及個人通知。</p>
    <div class="updates-counts">
      ${metric("notice","已核實面試修訂")}${metric("intake","停收及更名等")}${metric("conflict","官方資料有差異")}${metric("unknown","面試待核實")}
    </div>
    <div class="plan-row">
      <button class="outline small" data-update-alerts></button>
      <button class="back small" data-update-filter="years">比較新舊學年</button>
      <button class="back small" data-update-filter="due">到期要再查</button>
    </div>
    <section class="plan-section">
      <label class="plan-field">搜尋課程名稱、院校或編號
        <input type="search" maxlength="80" id="update-query" placeholder="例如 JS1102、護理、THEi" autocomplete="off" value="${esc(s.query)}">
      </label>
      <div class="plan-grid">
        <label class="plan-field">資料類別<select id="update-type"></select></label>
        <label class="plan-field">收藏範圍<select id="update-only">${options({all:"所有課程",saved:"只看我的收藏",alerts:"只看收藏待看項目"},s.only)}</select></label>
        <label class="plan-field">名錄學年<select id="update-year">${option("","所有學年",s.year)}${years.map(y=>option(y,y,s.year)).join("")}${option("unknown","學年待核實",s.year)}</select></label>
        <label class="plan-field">院校<select id="update-school">${option("","所有院校",s.school)}${schools.map(t=>option(t,t,s.school)).join("")}</select></label>
      </div>
      <div class="plan-row"><button class="back small" data-update-clear>清除篩選，查看全部</button>
        <button class="path-text" data-update-filter="recent">最近整理</button></div>
      <span data-update-help class="hint"></span>
    </section>
    <details class="updates-scan" ${ctx.applying?"hidden":""}>
      <summary>雙週檢查如何運作？</summary>
      <p>排程每兩星期檢查一次來源。來源內容有變，可能只是版面調整。本站只採用已核對學年、院校、課程和途徑的修訂，亦不會代院校發邀請。</p>
      <p>如有檢查程式產生的 latest.json，可在本分頁讀取。只對照名錄內的來源狀態，不會上載、寫入裝置紀錄或改動課程。</p>
      <label class="plan-field">選取檢查報告（上限 3 MiB）<input id="update-scan" type="file" accept=".json,application/json"></label>
      <p role="status" data-update-file-status></p><div data-update-scan-body></div>
    </details>
    <p role="status" tabindex="-1" data-update-count></p>
    <div class="plan-list" data-update-results></div>
    <div class="plan-row" data-update-paging></div>
  </section>`;
  const info=$("[data-update-count]");
  function totals(){
    const n=items.filter(i=>i.alert&&ctx.isSaved(i.row.index)).length;
    $("[data-update-alerts]").textContent=`收藏待看 ${n} 項`;
  }
  function syncScan(){
    const scan=ctx.state.updateScan;
    $("#update-type").innerHTML=options(scan?{...updateTypes,scan:"本機報告需覆查"}:updateTypes,s.type);
    $("[data-update-scan-body]").innerHTML=scanSummary(scan);
    if(scan)$(".updates-scan").open=true;
  }
  function display(focus=false){
    if(s.index==null)ctx.state.updates=s;
    const view={...s,scan:ctx.state.updateScan};
    const query=parseCatalogueQuery(s.query);
    const {results,otherCount}=searchUpdates(items,view,ctx.store.records,query);
    s.page=Math.max(0,Math.min(s.page,Math.ceil(results.length/batch)-1));
    const start=s.page*batch;
    for(const b of root.querySelectorAll(".updates-counts button")){
      if(b.dataset.updateFilter===s.type)b.setAttribute("aria-current","true");
      else b.removeAttribute("aria-current");
    }
    const heading=s.index!=null?"指定課程":s.type==="scan"?"本機報告":updateTypes[s.type];
    info.textContent=heading+" · "+(results.length?
      `共 ${results.length} 項，顯示第 ${start+1} 至 ${Math.min(start+batch,results.length)} 項`:
      otherCount?`這個類別沒有相符項目。其他類別有 ${otherCount} 項符合目前的搜尋及篩選條件。`:
      s.only!=="all"&&!ctx.store.records.size?"尚未收藏課程，請先將課程加入清單。":queryIssue(query,s.year)||"未有相符項目，請檢查搜尋字詞或篩選條件。")+
      (groupQueryNote(query)?" "+groupQueryNote(query):"");
    $("[data-update-help]").textContent=s.only==="alerts"?
      "收藏待看包括本版修訂、收生核對、舊名稱、資料差異及到期提示。數量按課程計算，查看後仍會保留。":
      s.type==="years"?"只比較名錄明確對應且兩年均有年份的項目，篩選按較新一年的資料。":
      s.type==="unknown"?"院校的面試安排仍待核實。請查閱當屆通告，切勿當作免面試。":
      s.type==="notice"?"本站已核對修訂內容。是否需要出席面試，請以院校給你的個人通知為準。":
      s.type==="conflict"?"官方來源的說法有差異。請對照下方的資料，向院校確認安排。":
      s.type==="due"?"名錄學年或所有所列日期已過，或面試資料已滿 14 天未核對。":
      s.type==="recent"?"按核對日期排序。內容包括本版補充、資料差異、收生核對及課程異動。搜尋其他課程可切換「全部現行課程及異動」。":
      s.index!=null?"下次修改篩選條件時會取消單一課程限制。":"同一課程可屬多個類別。篩選課程異動時，學年依照原名錄標示。";
    $("[data-update-results]").innerHTML=results.slice(start,start+batch).map(i=>card(i,view,ctx.isSaved(i.row.index))).join("");
    $("[data-update-paging]").innerHTML=otherCount?
      `<button class="outline small" data-update-broaden>保留其他條件，搜尋全部類別</button>`:results.length>batch?
      `<button class="outline small" data-update-page="-1" ${!start?"disabled":""}>上一頁</button>
       ${s.page+1} / ${Math.ceil(results.length/batch)}
       <button class="outline small" data-update-page="1" ${start+batch>=results.length?"disabled":""}>下一頁</button>`:"";
    totals();
    if(focus){info.focus({preventScroll:true});info.scrollIntoView({block:"center"});}
  }
  function pick(type="all",only="all"){
    Object.assign(s,resetFilters(type,only));
    ctx.replaceOrigin(null);
    for(const k of ["query","type","only","year","school"])$("#update-"+k).value=s[k];
    display(true);
  }
  function apply(){
    s.index=null;s.page=0;ctx.replaceOrigin(null);
    for(const k of ["query","type","only","year","school"])s[k]=$("#update-"+k).value;
    display();
  }
  for(const k of ["type","only","year","school"])$("#update-"+k).onchange=apply;
  $("#update-query").oninput=e=>{if(!e.isComposing)apply();};
  $("#update-query").oncompositionend=apply;
  const status=$("[data-update-file-status]");
  let scanSequence=0;
  $("#update-scan").onchange=async e=>{
    const file=e.target.files[0];
    if(!file)return;
    const seq=++scanSequence;
    const active=()=>seq===scanSequence&&root.isConnected&&root.closest("dialog")?.open;
    e.target.value="";
    let scan;
    try{
      if(file.size>scanSize)throw Error();
      scan=readScan(await file.text(),catalogueRows,day);
    }catch{
      if(active())status.textContent="檔案未能讀取。請確認格式、日期、名錄版本及大小，原有資料已保留。";
      return;
    }
    if(!active())return;
    ctx.state.updateScan=scan;
    if(s.type==="scan")s.page=0;
    status.textContent="已在這個分頁讀取。只顯示網站檢查狀態。";
    syncScan();display();
  };
  root.onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    const d=b.dataset;
    if(d.updateFilter)return pick(d.updateFilter);
    if(d.updateClear!==undefined)return pick();
    if(d.updateBroaden!==undefined){
      s.type=$("#update-type").value="all";
      s.page=0;
      return display(true);
    }
    if(d.updateAlerts!==undefined)return pick("all","alerts");
    if(d.updatePage){s.page+=Number(d.updatePage);return display(true);}
    if(d.updateUnload!==undefined){
      scanSequence++;
      delete ctx.state.updateScan;
      if(s.type==="scan"){s.type="recent";s.page=0;}
      status.textContent="已移除本機報告。";
      syncScan();display();return;
    }
    const i=Number(b.closest("[data-update-index]")?.dataset.updateIndex);
    if(d.updateCourse!==undefined)return ctx.openCourse(i);
    if(d.updateSave!==undefined){
      if(ctx.isSaved(i))return ctx.openPlan(i);
      if(ctx.saveCourse(i)){b.textContent="查看清單";totals();}
    }
  };
  syncScan();display();
}
