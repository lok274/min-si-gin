import {applyAreas} from "./study-entry.js";
import {readPhrase,negativeHint} from "./interest-words.js";
import {roleSearch,profileFor} from "./career-directory.js";
import {strengths,preferences,fields,studySuggestions} from "./study-preferences.js";
export {strengths,preferences,fields};

// Only the full course guide displays an occupation alongside each result.
export function suggest(rows,options={}){
  const target=options.job?.trim();
  const matches=studySuggestions(rows,options,target?roleSearch(target):null);
  for(const hit of matches)hit.role??=profileFor(hit.row.index).roles[0];
  return matches;
}
export function renderMatch(root,ctx){
  const {escapeHTML:esc,state}=ctx;
  const blank=()=>({areas:[],skills:[],styles:[],job:"",year:"",level:"",limit:6});
  const choices=state.match??=blank();
  if(ctx.role)Object.assign(choices,{job:ctx.role,limit:6,show:true,pendingAreas:null});
  const chips=(key,options)=>options.map(([v,title])=>`<label class="plan-chip"><input type="checkbox" name="${key}" value="${esc(v)}" ${choices[key].includes(v)?"checked":""}>${esc(title)}</label>`).join("");
  const options=(key,opts)=>opts.map(o=>`<option value="${o}" ${choices[key]===o?"selected":""}>${o==="unknown"?"學年待核實":o}</option>`).join("");
  root.innerHTML=`<form class="plan-card guide" autocomplete="off">
    <h3>${["想探索哪些大專課程？","你喜歡哪種活動？","哪些科目和工作會用到你的強項？","不同選科組合通往哪些課程？","哪些課程能延伸你的選修科？","哪些課程值得進一步核對成績？","哪個課程最符合你的報讀目標？"][ctx.grade??0]}</h3>
    ${choices.pendingAreas?`<div class="plan-note" data-area-prompt>
      <b>已保留原來的搜尋條件</b><p>初中選科帶來的興趣方向 · ${choices.pendingAreas.map(k=>esc(fields[k][0])).join("、")}</p>
      <div class="plan-row"><button class="outline small" type="button" data-area-choice="merge">加入這些興趣</button>
      <button class="back small" type="button" data-area-choice="keep">維持原有條件</button>
      <button class="back small" type="button" data-area-choice="new">清除舊條件，重新探索</button></div></div>`:""}
    <button type="button" class="path-text" data-planner="junior">${ctx.grade>=4?"重溫高中選修科":"準備升中四？先認識高中選修科"} →</button>
    <p>可多選，亦可只填職業目標。選擇暫存於此分頁，可到「生涯檔案」手動儲存。</p>
    <fieldset><legend>感興趣的活動</legend>${chips("areas",Object.entries(fields).map(([k,v])=>[k,v[0]]))}</fieldset>
    <fieldset><legend>我擅長</legend>${chips("skills",strengths.map((v,i)=>[i,v]))}</fieldset>
    <fieldset><legend>我喜歡的工作方式</legend>${chips("styles",preferences.map((v,i)=>[i,v]))}</fieldset>
    <div class="plan-dates">
      <label class="plan-field">職業目標（選填）<input type="search" name="job" maxlength="70" id="guide-job" placeholder="例如 我想做護士、寫 code" value="${esc(choices.job)}"></label>
      <label class="plan-field">課程程度<select name="level"><option value="">全部程度</option>${options("level",["學士","副學士","高級文憑"])}</select></label>
      <label class="plan-field">名錄學年<select name="year"><option value="">跨學年</option>${options("year",["2027/28","2026/27","unknown"])}</select></label>
    </div>
    <div class="plan-row"><button class="cta small" data-guide-submit>探索合適課程 →</button><button class="back small" type="button" data-guide-clear>重新選擇</button></div>
    <details><summary>如何配對？</summary><p>有職業目標時，只選列有相關職業例子的課程。其餘按學科範疇配對，每項興趣計 5 分、強項 2 分、工作偏好 1 分。同分先顯示較新學年及不同學科。這是探索建議，並非性格測驗或取錄預測。</p></details>
    </form><section data-guide-results tabindex="-1" aria-label="建議課程"></section>`;
  const results=root.querySelector("[data-guide-results]");
  function show(focus){
    const hits=suggest(ctx.rows,choices);
    const {activity,negative}=readPhrase(choices.job);
    results.innerHTML=`<h3>${hits.length?"值得探索的課程 · "+hits.length:"暫未有配對"}</h3>
    ${activity?`<p>按「${esc(activity.label)}」尋找職業例子。</p>`:""}
    <p>${negative?negativeHint:hits.length?"入學資格須另用 DSE 配對及院校資料核對。":"請先選擇興趣、強項或工作方式。已填職業目標可試縮短關鍵字或放寬學年及程度。"}</p>
    <div class="plan-grid">${hits.slice(0,choices.limit).map(({row,role,reasons})=>`<article class="plan-card" data-guide-result="${row.index}">
      <small>${esc([row.institution,row.year||"學年待核實",row.code].filter(Boolean).join(" · "))}</small>
      <h3>${esc(row.title)}</h3>
      <p>${reasons.map(s=>`<span class="plan-tag">${esc(s)}</span>`).join(" ")}</p>
      <p><strong>先試一試</strong>　${esc(fields[row.area][3])}</p>
      <div class="plan-row"><button class="outline small" data-guide-career="${esc(role.title)}">了解${esc(role.title)}</button>
      <button class="back small" data-guide-course>詳情</button><button class="back small" data-guide-path>路線</button>
      <button class="back small" data-guide-save>${ctx.isSaved(row.index)?"查看清單":"＋ 收藏"}</button></div>
    </article>`).join("")}</div>
    ${hits.length>choices.limit?'<button class="outline small" data-more-guide>查看更多課程</button>':""}`;
    if(focus){results.focus({preventScroll:true});results.scrollIntoView({block:"start"});}
  }
  const form=root.querySelector("form");
  form.oninput=()=>{
    const data=new FormData(form);
    Object.assign(choices,{areas:data.getAll("areas"),skills:data.getAll("skills").map(Number),styles:data.getAll("styles").map(Number),
      job:data.get("job"),level:data.get("level"),year:data.get("year"),limit:6,show:false});
    results.replaceChildren();
  };
  form.onsubmit=e=>{e.preventDefault();form.oninput();choices.show=true;show(true);};
  root.onclick=e=>{
    const button=e.target.closest("button");if(!button)return;
    const d=button.dataset,index=Number(button.closest("[data-guide-result]")?.dataset.guideResult);
    if(d.areaChoice){
      state.match=applyAreas(choices,d.areaChoice);
      renderMatch(root,{...ctx,role:""});return;
    }
    if(d.guideClear!==undefined){state.match=blank();renderMatch(root,{...ctx,role:""});}
    if(d.guideCareer)ctx.openRole(index,d.guideCareer);
    if(d.guideCourse!==undefined)ctx.openCourse(index);
    if(d.guidePath!==undefined)ctx.openPath(index);
    if(d.guideSave!==undefined){
      if(ctx.isSaved(index))return ctx.openPlan(index);
      if(ctx.saveCourse(index))button.textContent="查看清單";
    }
    if(d.moreGuide!==undefined){
      const n=choices.limit;choices.limit+=6;show(false);
      results.querySelectorAll("[data-guide-result]")[n]?.querySelector("button")?.focus();
    }
  };
  if(choices.show)show(false);
}
