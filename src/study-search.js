import {escapeHTML as esc} from "./interview-view.js";
import {parseCatalogueQuery,matchesQuery,exactFirst,groupQueryNote,queryIssue} from "./catalogue-search.js";
import {strengths,preferences,studySuggestions} from "./study-preferences.js";
import {levels} from "./study-routes.js";
import {guideFocus} from "./student-help.js";
import {studyCard,yearReminder} from "./study-courses.js";

const batch=8;
export const newSearch=()=>({query:"",level:"",area:"",institution:"",year:"",funding:"",skills:[],styles:[],limit:batch});

export function findCourses(rows,search){
  const {query,year,level,area,institution,funding,skills,styles}=search;
  const parsed=parseCatalogueQuery(query);
  const note=queryIssue(parsed,year)||groupQueryNote(parsed);
  const base=rows.filter(r=>!r.intake&&!r.archived&&(!year||(r.year||"unknown")===year)&&
    (!level||level===r.level)&&(!area||area===r.area)&&(!institution||institution===r.institution)&&
    (!funding||funding===r.fundingInfo.label)&&matchesQuery(r,parsed));
  const hits=skills.length||styles.length?studySuggestions(base,{skills,styles}):
    base.sort((a,b)=>(b.year||"").localeCompare(a.year||"")).map(row=>({row}));
  const rank=exactFirst(parsed);
  if(rank)hits.sort((a,b)=>rank(a.row,b.row));
  return {hits,note};
}

export function renderSearch(root,ctx){
  const {state,rows}=ctx;
  const search=state.search??=newSearch();
  const find=q=>root.querySelector(q);
  const options=field=>[...new Set(rows.map(field))];
  const select=(key,name,choices)=>`<label class="plan-field">${name}
    <select id="study-${key}" data-study-filter="${key}"><option value="">全部</option>
      ${choices.map(value=>`<option value="${esc(value)}" ${search[key]===value?"selected":""}>${esc(value==="unknown"?"學年待核實":value)}</option>`).join("")}
    </select></label>`;
  const chips=(key,label,items)=>`<fieldset><legend>${label}</legend>${items.map((name,i)=>
    `<label class="plan-chip"><input type="checkbox" name="${key}" value="${i}" ${search[key].includes(i)?"checked":""}>${name}</label>`).join("")}</fieldset>`;
  const extra=search.year||search.institution||search.funding||search.skills.length||search.styles.length;
  root.innerHTML=`<form autocomplete="off" class="plan-card guide" id="study-search">
      <label class="plan-field" for="study-query">興趣、院校、課程或編號</label>
      <div class="study-find"><input type="search" id="study-query" value="${esc(search.query)}" maxlength="150" placeholder="例如 護理、VTC、JS3648">
        <button class="cta small" type="submit">搜尋</button></div>
      <div class="plan-row">${["畫畫","寫程式","做實驗","社工"].map(name=>`<button type="button" class="outline small" data-study-topic="${name}">${name}</button>`).join("")}</div>
      <div class="plan-grid">${select("area","學科範疇",options(r=>r.area))}${select("level","課程程度",levels)}</div>
      <details ${extra?"open":""}><summary>院校、學年、資助及個人強項</summary>
        ${select("institution","院校",options(r=>r.institution))}
        <div class="plan-grid">${select("year","資料學年",options(r=>r.year||"").sort().reverse().map(y=>y||"unknown"))}
        ${select("funding","資助類別",options(r=>r.fundingInfo.label))}</div>
        ${chips("skills","我的強項",strengths)}${chips("styles","我喜歡的學習方式",preferences)}
        <p class="hint">符合任何一項便會顯示。這些是探索方向，與取錄機會無關。</p>
      </details>
    </form>
    <div class="plan-row study-count"><h3 id="study-count" tabindex="-1" role="status"></h3>
      <button class="path-text" data-study-clear>清除搜尋及篩選</button></div>
    <p id="study-note"></p><p class="hint">${yearReminder}</p>
    <div data-study-pair></div>
    <div class="plan-list" id="study-cards"></div>
    <button type="button" class="outline small" id="study-more">再看 ${batch} 個課程</button>`;

  const query=find("#study-query"),cards=find("#study-cards"),count=find("#study-count");
  const form=find("form");
  function display(from=0){
    const {hits,note}=findCourses(rows,search);
    count.textContent=`找到 ${hits.length} 個課程選項`;
    find("#study-note").textContent=note;
    find("#study-note").hidden=!note;
    find("#study-more").hidden=search.limit>=hits.length;
    const html=hits.slice(from,search.limit).map(({row,reasons})=>studyCard(row,state,reasons)).join("");
    if(from)cards.insertAdjacentHTML("beforeend",html);
    else cards.innerHTML=html||`<div class="plan-note">找不到符合條件的課程。可改用較短的關鍵字或放寬篩選。
        <div class="plan-row"><button class="outline small" data-study-edit>修改搜尋</button>
        <button class="back small" data-study-clear>查看全部課程</button></div></div>`;
    ctx.sync();
    if(from)guideFocus(cards.children[from].querySelector("h4"));
  }
  function update(){
    search.query=query.value;
    for(const field of form.querySelectorAll("select"))search[field.dataset.studyFilter]=field.value;
    for(const key of ["skills","styles"])search[key]=[...form.querySelectorAll(`[name="${key}"]:checked`)].map(el=>Number(el.value));
    search.limit=batch;
    display();
  }
  query.oninput=update;
  form.onchange=event=>{if(event.target!==query)update();};
  form.onsubmit=event=>{event.preventDefault();update();guideFocus(count);};
  root.onclick=event=>{
    const button=event.target.closest("button");
    if(!button)return;
    const {studyClear,studyEdit,studyTopic}=button.dataset;
    if(studyEdit!==undefined)return guideFocus(query);
    if(studyClear!==undefined){
      Object.assign(search,newSearch());
      renderSearch(root,ctx);
      return guideFocus(find("#study-query"));
    }
    if(studyTopic){
      query.value=studyTopic;
      update();
      guideFocus(count);
    }
  };
  find("#study-more").onclick=()=>{
    const from=search.limit;
    search.limit+=batch;
    display(from);
  };
  display();
}
