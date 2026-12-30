import {comparedCourses} from "./next-steps.js";
import "./next-steps.css";
import {guideFocus,shorterSearch} from "./student-help.js";
import { grades, subjects, readGrades, evaluateDse, labels, alternatives } from "./dse.js";
import {exactFirst,parseCatalogueQuery, matchesQuery, groupQueryNote, queryIssue } from "./catalogue-search.js";

import {filterRecovery} from "./filter-feedback.js";

const initial = () => ({status:"all",level:"",query:"",limit:8,checked:false,
  input:{zh:"",en:"",math:"",csd:"",ext:"",extGrade:"",electives:[["",""],["",""],["",""]]}});
const gradeItems=grades.map(g=>[g,g==="U"?"U（不予評級）":g]);
const gradeHints=["",
  "試看現時的科目要求，將來報讀時要重新核對。",
  "看看不同課程的科目要求，報讀時要再核對。",
  "對照想讀的選修科，實際要求以報讀當年為準。",
  "未有預計成績的科目可先留空。",
  "先填一科，再按「配對課程」。未知的成績可以留空。",
  "核對申請學年、附加要求和面試通知。"];
const clearButton='<button type="button" class="back small" data-dse-reset>清除成績</button>';

export function renderDse(root,ctx) {
  const esc=ctx.escapeHTML;
  const s=ctx.state.dse ??= initial();
  const input=s.input;
  const rowByIndex=new Map(ctx.rows.map(r=>[r.index,r]));
  const target=rowByIndex.get(ctx.index);
  const preset=target?.code || target?.title || "";
  const savedLabel=ctx.studyPair?"查看計劃":"查看清單";
  // Back restores the earlier results view, never an old set of grades.
  if(ctx.resume&&s.checked&&ctx.visit.filters)Object.assign(s,ctx.visit.filters);
  if (target&&!ctx.resume) Object.assign(s,{query:preset,history:false,status:"all",level:"",limit:8});
  const field=(id,title,value,items,placeholder="未填")=>`<label class="plan-field" for="dse-${id}">${title}
    <select id="dse-${id}" class="select" autocomplete="off">
    ${placeholder?`<option value="">${placeholder}</option>`:""}${items.map(([val,label])=>
      `<option value="${esc(val)}"${val===value?" selected":""}>${esc(label)}</option>`).join("")}</select></label>`;
  const option=(index)=>`<div class="dse-pair">${field("subject-"+index,"選修 "+index,input.electives[index-1][0],Object.entries(subjects),"未選科目")}
    ${field("grade-"+index,"等級 "+index,input.electives[index-1][1],gradeItems)}</div>`;
  root.innerHTML=`<div class="dse-pane">
    ${ctx.grade&&!ctx.studyPair?`<p class="hint">${gradeHints[ctx.grade]}</p>`:""}
    <details><summary>${ctx.studyPair?"試算範圍及限制":"2027/28 試算範圍"}</summary>
      <p>只計本地 DSE 一般途徑，同一次考試的甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p></details>
    ${target?`<p class="plan-note" data-dse-target>正在查核 ${esc(target.institution)} · ${esc(target.title)}${ctx.studyPair?" · "+esc(target.year||"學年待核實"):""}。配對後可清除搜尋查看其他課程。</p>`:""}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <fieldset><legend>必修科</legend><div class="plan-grid">
        <div class="dse-pair">${field("zh","中國語文",input.zh,gradeItems)}${field("en","英國語文",input.en,gradeItems)}</div>
        <div class="dse-pair">${field("math","數學必修",input.math,gradeItems)}${field("csd","公民科",input.csd,[["pass","達標"],["fail","未達標"]])}</div>
      </div></fieldset>
      <div id="dse-guide" class="study-step"></div>
      <div id="dse-return" class="study-step" hidden>
        <p></p><button class="cta small" type="submit">更新並返回課程</button>
        <button type="button" class="back small">取消補填</button>
      </div>
      <fieldset><legend>選修科及數學延伸</legend>
        <p class="hint">${ctx.studyPair?"每行填一科及其等級。":"每行填一科和等級。成績未知可留空整行。"}</p>
        <div class="plan-grid">
        ${option(1)}${option(2)}${option(3)}
        <div class="dse-pair">${field("ext","數學延伸",input.ext,[["M1","M1"],["M2","M2"]],"未選單元")}
        ${field("ext-grade","延伸等級",input.extGrade,gradeItems)}</div>
      </div></fieldset>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${input.complete?"checked":""}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，缺少的選修科列為「待核實」。${ctx.studyPair?"成績只留在本分頁。":"成績只留在本分頁，重新載入即清除。交機前請清除成績。"}</p>
      <div id="dse-error" role="alert" aria-atomic="true"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${clearButton}</div>
    </form>
    <div id="dse-results"></div></div>`;
  const loc=id=>root.querySelector("#dse-"+id);
  const value=id=>loc(id).value;
  const results=loc("results");
  const form=loc("form");
  let all=[],editing=null,pinned=null;
  const showNext=ctx.grade===5||ctx.visit.fromTask===true;
  const pair=ctx.studyPair??(ctx.visit.dsePair??=[]);
  const core={zh:"中文",en:"英文",math:"數學必修",csd:"公民科"};
  function updateGuide(){
    const next=Object.keys(core).find(k=>!input[k]);
    const count=Object.keys(core).filter(k=>input[k]).length;
    const guide=loc("guide");
    guide.hidden=!!editing;
    guide.innerHTML=`<strong role="status">必修科已填 ${count} / 4</strong>
      <p>${ctx.studyPair?"未知的成績可留空。":"未有成績可留空。多填一科，就能核對更多要求。"}</p>
      <div class="plan-row"><button type="button" class="outline small">繼續填${core[next]||"選修科"}</button>
      <button type="submit" class="back small">先看初步結果</button></div>`;
    guide.querySelector("button").onclick=()=>guideFocus(loc(next||"subject-1"));
  }
  updateGuide();
  function supplement(result){
    const coreKey=Object.keys(core).find(key=>result.missing.includes("未填"+core[key]));
    if(coreKey)return [coreKey,core[coreKey]+"成績"];
    if(!result.missing.length)return null;
    if(!input.math&&result.missing.some(note=>/數學必修|中英文以外/.test(note)))return ["math","數學必修成績"];
    if(!input.csd&&result.conditions.some(note=>note.includes("公民科達標可計")))return ["csd","公民科成績"];
    const empty=input.electives.findIndex(([key])=>!key);
    return [empty<0?"subject-1":"subject-"+(empty+1),"選修科資料"];
  }
  function editCourse(article,key){
    editing={index:Number(article.dataset.dseIndex),open:article.querySelector(".dse-details").open,
      values:[...form.querySelectorAll("select")].map(el=>[el,el.value]),complete:input.complete};
    const bar=loc("return"),field=loc(key);
    field.closest(".dse-pair").after(bar);
    bar.hidden=false;
    loc("guide").hidden=true;
    bar.querySelector("p").textContent="補填後可返回「"+article.querySelector("h4").textContent+"」。其他成績和篩選會保留。";
    results.querySelectorAll("[data-dse-fill]").forEach(b=>b.disabled=true);
    guideFocus(field);
  }
  loc("return").querySelector(".back").onclick=()=>{
    for(const [select,value] of editing.values)select.value=value;
    loc("complete").checked=editing.complete;
    form.requestSubmit();
  };
  function remember() {
    for (const key of ["zh","en","math","csd","ext"]) input[key]=value(key);
    input.extGrade=value("ext-grade");
    input.electives=[1,2,3].map(i=>[value("subject-"+i),value("grade-"+i)]);
    input.complete=loc("complete").checked;
    loc("error").textContent="";
    form.querySelectorAll("[aria-invalid]").forEach(el=>{
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-describedby");
    });
    if(s.checked)results.innerHTML='<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>';
    s.checked=false;
    updateGuide();
  }
  const formatTotal=n=>Number(n.toFixed(2));
  function comparison(score) {
    if (!score) return "";
    const delta=score.total===null?null:formatTotal(score.total-score.average);
    return `<div class="dse-comparison"><strong>${score.total===null?"試算資料未齊":"試算 "+score.total+" 分"}</strong>
      ${score.total===null?`<p>${score.missingCore.length?"欠有效等級 · "+score.missingCore.join("、")+"。":""}U 不計入五科試算。</p>`:""}
      <p>${score.historyYear} 錄取平均 ${score.average} 分${delta===null?"":delta===0?" · 與平均相同":" · 比平均"+(delta>0?"高 ":"低 ")+Math.abs(delta)+" 分"}</p>
      <p>${score.method}。${score.items.length?score.items.map(i=>i.name+" "+i.points+(i.factor===1?"":" × "+i.factor)).join(" ＋ "):score.weighted?"請填妥中英數及至少兩科有數字等級的選修或延伸。":"請填妥中英文及另外三科有數字等級的科目。"}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`;
  }
  const open=(row,caption)=>`<button type="button" class="back small" data-dse-open="${row.index}">${esc(caption)}</button>`;
  // Present one existing finding first. Only compare ordinary numeric levels.
  function priorityNote({problems,missing},review) {
    const first = problems[0] || missing[0] || review[0];
    if(!first)return "";
    const core = /^(中文|英文|數學必修) ≥ ([1-5])（預計([1-5])）$/.exec(first);
    const title = problems.length ? "先看這項要求" : missing.length ? "先補充資料" : "先核對這一項";
    if(core){
      const [,subject,required,predicted] = core;
      return `<p class="dse-first dse-gaps"><strong>先留意${subject}</strong>
        預計第 ${predicted} 級，要求至少第 ${required} 級。<br>相差 ${Number(required)-Number(predicted)} 級。</p>`;
    }
    return `<p class="dse-first${problems.length?" dse-gaps":""}"><strong>${title}</strong>${esc(first)}</p>`;
  }
  function renderPair(){
    const panel=loc("pair");
    if(!panel)return;
    const choices=comparedCourses(pair,all);
    for(const button of results.querySelectorAll("[data-dse-compare]")){
      const chosen=pair.includes(Number(button.dataset.dseCompare));
      button.setAttribute("aria-pressed",String(chosen));
      button.textContent=chosen?"取消比較":choices.length===2?"返回比較，換一個課程":choices.length===1?"比較這兩個課程":"加入比較";
    }
    panel.hidden=!choices.length;
    if(!choices.length){panel.replaceChildren();return;}
    panel.innerHTML=`<h4 tabindex="-1">比較課程 · ${choices.length}/2</h4>
      <p>${choices.length===1?"再揀一個課程。更改搜尋和篩選也會保留已揀的課程。":"先比較學年和科目要求，再核對各院校的附加條件。更改篩選不會移除已揀的課程。"}</p>
      <div class="plan-grid">${choices.map(({row,status,problems,pending,missing,conditions})=>
        `<div class="dse-pair-card">
          <strong>${esc([row.code,row.title].filter(Boolean).join(" · "))}</strong>
          <p>${esc(row.institution)} · ${esc(row.year||"學年待核實")} · ${esc(row.level)}</p>
          <b>${labels[status]}</b>
          <p>${esc(problems[0]||missing[0]||pending[0]||"仍要核對其他收生及面試條件。")}</p>
          ${conditions.length?`<p class="hint">${esc(conditions.join(" · "))}</p>`:""}
          <div class="plan-row">
            <button type="button" class="outline small" data-compare-open="${row.index}">查看課程詳情</button>
            <button type="button" class="back small" data-compare-remove="${row.index}">換走這個課程</button>
          </div>
        </div>`).join("")}</div>`;
  }
  function card(result) {
    const {row,status,problems,pending,conditions,score,missing}=result;
    const review=pending.filter(note=>!missing.includes(note));
    const action=supplement(result);
    const fill=action?`<button type="button" class="outline recovery" data-dse-fill="${action[0]}">補填${action[1]}</button>`:"";
    const save=`<button type="button" class="outline small" data-dse-save="${row.index}">${ctx.isSaved(row.index)?savedLabel:ctx.studyPair?"＋ 收藏":"加入清單"}</button>`;
    const remaining=problems.length+pending.length-1;
    const links=[...row.sources.filter(([,url],i)=>i===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(url)),
      ...(row.review?.sources??[]),...(score?.sources??[])];
    const refs=[...new Map(links.map(([title,url])=>[url,title])).entries()];
    const related=status==="pass"?[]:alternatives(row,all);
    return `<article class="plan-card" data-dse-result="${status}" data-dse-index="${row.index}">
      <div class="plan-row"><span class="plan-tag">${labels[status]}${status==="review"?(missing.length?" · 尚欠成績":" · 須向院校核實"):""}</span><small>${esc(row.year||"學年待核實")} · ${esc(row.level)}</small></div>
      <h4>${esc([row.code,row.title].filter(Boolean).join(" · "))}</h4>
      <p>${esc(row.institution)} · ${esc(row.route)}</p>
      ${priorityNote(result,review)}
      ${showNext?`<div class="student-help" data-next-steps="dse">
        <b>下一步 · ${fill?"補資料再比較":status==="pass"?"收藏或比較課程":"核對要求再比較"}</b>
        ${fill}
        <button type="button" class="outline small" data-dse-compare="${row.index}">加入比較</button>
        ${save}
      </div>`:fill}
      ${s.history?comparison(score):""}
      <div class="plan-row">
        ${open(row,"課程詳情")}
        ${showNext?"":save}
        ${ctx.applying?`<button type="button" class="back small" data-admissions="${row.index}">核對入讀要求</button>`:
          `<button type="button" class="back small" data-dse-path="${row.index}">${ctx.studyPair?"途徑及學費":"升學路線"}</button>`}
      </div>
      <details class="dse-details"><summary>查看完整要求及來源${remaining>0?`（另有 ${remaining} 項要留意）`:""}</summary>
        ${problems.length?`<p class="dse-gaps">未達要求 · ${esc(problems.join("　"))}</p>`:""}
        ${missing.length?`<p>成績資料未齊 · ${esc(missing.join("　"))}</p>`:""}
        ${review.length?`<p>須另行核實 · ${esc(review.join("　"))}</p>`:""}
        ${conditions.length?`<p class="plan-note">${esc(conditions.join(" · "))}</p>`:""}
        ${s.history?"":comparison(score)}
        <p>${esc(row.review?.note??"請覆核其他資格、甄選、語言及面試要求。")}</p>
        <p class="hint">${row.review?.reviewed?"收生資料核對日 "+esc(row.review.reviewed)+"（本站核對，不是院校公布日期）":"本條目未另列收生核對日期，請查閱官方來源。"}</p>
        ${refs.map(([url,title])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`).join("")}</details>
      ${related.length?`<details><summary>看看其他相關課程</summary><p>同一學科範疇，符合已核對的科目要求。</p>${related.map(({row:r})=>open(r,[r.institution,r.code,r.title].filter(Boolean).join(" · "))).join("")}</details>`:""}
    </article>`;
  }
  let undo;
  function display(appendFrom=0) {
    const {status,level,limit,history}=s;
    ctx.visit.filters={status,level,limit,history,query:s.query};
    const query=parseCatalogueQuery(s.query);
    if(target)root.querySelector("[data-dse-target]").hidden=s.query!==preset;
    const filters=[
      ["配對狀態",item=>s.status==="all"||s.status===item.status],
      ["課程程度",item=>!s.level||item.row.level===s.level],
      ["只看可比較歷屆平均的課程",item=>!s.history||item.score]
    ];
    const keyword=({row})=>target&&s.query===preset?row.index===target.index:matchesQuery(row,query);
    const rows=all.filter(item=>filters.every(([,test])=>test(item))&&keyword(item));
    const rank=exactFirst(query);
    if(rank)rows.sort((a,b)=>rank(a.row,b.row));
    // Keep the previous course reachable after a change in status or rank.
    const index=rows.findIndex(r=>r.row.index===pinned);
    if(index>=limit||appendFrom&&index>=0)rows.unshift(...rows.splice(index,1));
    else pinned=null;
    const plan=!rows.length&&!queryIssue(query)?filterRecovery(all.filter(keyword),filters):null;
    const shorter=!rows.length&&!plan?.count&&!query.years.length&&!queryIssue(query)?shorterSearch(s.query,word=>{
      const next=parseCatalogueQuery(word);
      return !next.year&&all.some(item=>filters.every(([,test])=>test(item))&&
        (target&&word===preset?item.row.index===target.index:matchesQuery(item.row,next)));
    }):"";
    loc("count").textContent=["篩選結果共 "+rows.length+" 個課程",queryIssue(query),groupQueryNote(query),
      undo?undo.message+"，成績不變。":""].filter(Boolean).join(" · ");
    if(appendFrom)loc("cards").insertAdjacentHTML("beforeend",rows.slice(appendFrom,s.limit).map(card).join(""));
    else loc("cards").innerHTML=rows.length?rows.slice(0,s.limit).map(card).join(""):
      `<p class="plan-note">沒有符合目前篩選的課程。這不代表沒有升學選擇。${esc(plan?.hint||"")}</p>
      ${shorter?`<button class="outline recovery" type="button" id="dse-shorter">試搜「${esc(shorter)}」</button>`:""}
      ${s.query?'<button class="outline recovery" type="button" id="dse-edit">返回修改關鍵字</button>':""}
      ${plan?.count?`<button type="button" class="outline recovery" id="dse-relax">放寬${esc(plan.label)}，查看 ${plan.count} 個課程</button>`:""}`;
    renderPair();
    function apply(values){
      loc("notice").hidden=true;
      Object.assign(s,values);
      loc("query").value=s.query;
      loc("level").value=s.level;
      loc("status").value=s.status;
      loc("history").checked=!!s.history;
      display();
      guideFocus(loc("count"));
    }
    if(loc("edit"))loc("edit").onclick=()=>guideFocus(loc("query"));
    if(shorter)loc("shorter").onclick=()=>{
      undo={message:"已改用「"+shorter+"」",previous:{query:s.query,limit}};
      apply({query:shorter,limit:8});
    };
    loc("undo").textContent=undo?.previous.query!==undefined?"復原搜尋":"復原篩選";
    if(plan?.count)loc("relax").onclick=()=>{
      undo={message:"已放寬"+plan.label,previous:{status,level,history,limit}};
      const defaults=[["status","all"],["level",""],["history",false]];
      apply(Object.fromEntries(plan.indices.map(i=>defaults[i])));
    };
    loc("undo").hidden=!undo;
    loc("undo").onclick=()=>{
      const previous=undo.previous;
      undo=null;
      apply(previous);
    };
    loc("more").hidden=rows.length<=s.limit;
  }
  function calculate(goToResults) {
    undo=null;
    const profile=readGrades(input);
    if (profile.errors.length) {
      const first=loc(profile.invalidFields[0]);
      const error=loc("error");
      first.closest(".dse-pair").append(error);
      const number=profile.invalidFields[0].match(/-(\d+)$/)?.[1];
      const message=profile.errors[0];
      let issue=message;
      if(number&&!value("grade-"+number))issue="請揀等級，或清除這行的科目。";
      if(number&&!value("subject-"+number))issue="請揀科目，或清除這行的等級。";
      error.textContent=number?`選修 ${number} · ${issue}`:issue;
      first.setAttribute("aria-invalid","true");
      first.setAttribute("aria-describedby","dse-error");
      if(goToResults){
        first.focus({preventScroll:true});
        first.closest(".dse-pair").scrollIntoView({block:"center",behavior:"instant"});
      }
      return;
    }
    const order={pass:0,fail:1,review:2};
    all=ctx.rows.filter(r=>!r.archived&&!r.intake).map(r=>evaluateDse(r,profile))
      .sort((a,b)=>order[a.status]-order[b.status]||Number(!!b.score)-Number(!!a.score)||a.row.index-b.row.index);
    s.checked=true;
    const count=key=>all.filter(r=>r.status===key).length;
    results.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">共 ${all.length} 個跨學年選項。<br>「符合」只計已核對的科目要求，不保證取錄。<br>「待核實」要再查證。請另查歷屆平均分和面試要求。</p>
      <div id="dse-notice" tabindex="-1" role="status" hidden></div>
      <div class="plan-grid">
        ${field("status","配對狀態",s.status,[["all","全部 "+all.length],["pass","符合 "+count("pass")],["fail","未達 "+count("fail")],["review","待核實 "+count("review")]],"")}
        ${field("level","課程程度",s.level,["學士","副學士","高級文憑"].map(x=>[x,x]),"所有程度")}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${esc(s.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${s.history?"checked":""}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status" tabindex="-1"></p>
      <button type="button" class="outline recovery" id="dse-undo" hidden>復原篩選</button>
      ${showNext?'<section class="study-step" id="dse-pair" hidden></section>':""}
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;
    function filter(){
      pinned=null;
      loc("notice").hidden=true;
      undo=null;
      Object.assign(s,{status:value("status"),level:value("level"),query:value("query"),history:loc("history").checked,limit:8});
      display();
    }
    for(const id of ["status","level","history"])loc(id).onchange=filter;
    loc("query").oninput=filter;
    loc("more").onclick=()=>{
      const previous=s.limit;
      s.limit+=8;
      display(previous);
      const next=loc("cards").children[previous];
      next?.querySelector("button")?.focus({preventScroll:true});
      next?.scrollIntoView({block:"start",behavior:"instant"});
    };
    pinned=editing?.index??null;
    display();
    if(editing){
      const {index,open}=editing;
      editing=null;
      loc("return").hidden=true;
      updateGuide();
      const article=loc("cards").querySelector(`[data-dse-index="${index}"]`);
      if(article){
        article.querySelector(".dse-details").open=open;
        const heading=article.querySelector("h4");
        heading.tabIndex=-1;
        guideFocus(heading);
      }else{
        const notice=loc("notice");
        notice.hidden=false;
        notice.className="study-step";
        notice.textContent="「"+rowByIndex.get(index).title+"」已不符合目前篩選。可更改配對狀態或取消歷屆平均篩選，成績已保留。";
        guideFocus(notice);
      }
      return;
    }
    if (goToResults) {
      loc("heading").focus({preventScroll:true});
      loc("heading").scrollIntoView({block:"start",behavior:"instant"});
    }
  }
  form.onchange=remember;
  form.onsubmit=event=>{
    event.preventDefault();
    remember();
    // A grade edit changes the matches, not the student’s search criteria.
    results.replaceChildren();
    calculate(true);
  };
  root.querySelector("[data-dse-reset]").onclick=()=>{
    delete ctx.visit.filters;
    delete ctx.visit.dsePair;
    ctx.state.dse=initial();
    if(ctx.resetDse)return ctx.resetDse();
    renderDse(root,ctx);
    loc("zh").focus();
  };
  results.onclick=event=>{
    const button=event.target.closest("button");
    if (!button) return;
    const {dseCompare,compareOpen,compareRemove}=button.dataset;
    if(compareOpen!==undefined)return ctx.openCourse(Number(compareOpen),button);
    if(dseCompare!==undefined||compareRemove!==undefined){
      const id=Number(dseCompare??compareRemove);
      if(pair.includes(id))pair.splice(pair.indexOf(id),1);
      else if(pair.length<2)pair.push(id);
      else return guideFocus(loc("pair").querySelector("h4"));
      renderPair();
      if(pair.length===2)return guideFocus(loc("pair").querySelector("h4"));
      if(compareRemove!==undefined)return guideFocus(loc("query"));
      return guideFocus(button);
    }
    if(button.dataset.dseFill)return editCourse(button.closest("[data-dse-index]"),button.dataset.dseFill);
    const {dseOpen,dseSave,dsePath}=button.dataset;
    const index=Number(dseOpen??dseSave??dsePath);
    if (!rowByIndex.has(index)) return;
    if (dseOpen!==undefined) ctx.openCourse(index,button);
    else if (dsePath!==undefined) ctx.openPath(index,button);
    else if (ctx.isSaved(index)) ctx.openPlan(index);
    else {
      ctx.saveCourse(index);
      if (ctx.isSaved(index)) button.textContent=savedLabel;
    }
  };
  if (s.checked) calculate(false);
  return renderPair;
}
