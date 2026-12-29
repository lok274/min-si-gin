import {analyse,alternativesFor,statusNames} from "./junior-analysis.js";
import {subjectNames,planNames,blockNames} from "./junior-plan.js";
import {feasibility,planKeys} from "./school-grid.js";
import {escapeHTML as esc} from "./interview-view.js";

const name=id=>subjectNames[id]||id;
const titles=ids=>ids.map(name).join("、");
const categories=Object.keys(statusNames);
const heading=(info,active)=>active?statusNames[info.status]+(info.status==="open"&&!info.slotsFilled?" · 科數不足":""):"尚未選科";
const schoolNote=(p,school)=>{
  const fit=feasibility(p,school);
  return `<div class="jr-fit" data-j-fit="${fit.status}">校內 · ${fit.message}</div>`;
};
export function outcome(info,p,school,i){
  const active=Boolean(p.ids.length||p.ext);
  const fit=feasibility(p,school);
  const explanation=fit.status==="blocked"?
    info.explanation.replaceAll("已選齊列出的科目組合。","只看科名可涵蓋要求，請先解決校內限制。"):info.explanation;
  return `<div class="plan-note" data-j-result="${info.status}">
    <b>${planNames[i]}</b>${schoolNote(p,school)}
    <p><strong>課程 · ${heading(info,active)}</strong><br>${esc(explanation)}</p></div>`;
}

const totals=(counter,active)=>active?`<div class="jr-counters">${categories.map(key=>
  `<span><b>${counter[key]}</b>${statusNames[key]}</span>`).join("")}</div>
  ${counter.short?`<small>不指定科目中有 ${counter.short} 個例子尚欠認可選修科數目。</small>`:""}`:
  '<p>加入科目後即可查看這個組合的統計。</p>';

function areaChart(data){
  return `<details data-j-chart><summary>按學科範疇查看 · ${data.fields.length} 個範疇</summary>
    <p class="hint">長條只表示涵蓋指定科的課程數佔該範疇的比例。另列不指定科目、尚欠科目及需核對數目，可按範疇查看明細。</p>
    ${data.fields.map(field=>`<div class="jr-field">
      <button class="path-text" data-j-field="${esc(field.area)}">${esc(field.area)} · ${field.n} 個 →</button>
      ${field.totals.map((t,i)=>data.active[i]?`<div><b>${planNames[i]}</b>
        <progress aria-label="${esc(field.area)}${planNames[i]}涵蓋指定科" value="${t.covered}" max="${field.n}"></progress>
        <span>${t.covered} / ${field.n}</span></div>
        <small>不指定 ${t.open}　尚欠 ${t.missing}　核對 ${t.review}</small>`:"").join("")}
      </div>`).join("")}</details>`;
}

function listOptions(data){
  return `<option value="all">全部課程</option>
    ${data.active.every(Boolean)?`<option value="changed">轉科後有變化</option>
      <option value="loss">由涵蓋變尚欠</option><option value="gain">由尚欠變涵蓋</option>`:""}
    ${data.active.map((yes,i)=>yes?categories.map(k=>`<option value="${i}-${k}">${planNames[i]} · ${statusNames[k]}</option>`).join(""):"").join("")}`;
}
function matches(item,area,key){
  if(area&&item.row.area!==area)return false;
  if(key==="all")return true;
  if(key==="changed")return Boolean(item.change);
  if(key==="gain"||key==="loss")return item.change===key;
  const [i,k]=key.split("-");
  return item.info[i]?.status===k;
}
function resultItem({row,info,change},active){
  return `<article><span>${esc(row.code)} · ${esc(row.institution)}${change?" · "+(change==="gain"?"後備新增涵蓋":"後備不再涵蓋"):""}</span>
    <h4>${esc(row.title)}</h4>
    <small>${esc(info[0].requirement)}</small>
    <div>${info.map((item,i)=>`<span class="jr-chip">${planNames[i]} · ${heading(item,active[i])}</span>`).join("")}</div>
    <button class="path-text" data-j-target="${esc(row.code)}">對照這個課程及試排選科 →</button></article>`;
}

export function renderAnalysis(out,courses,s,select){
  if(!s.plans.some(p=>p.ids.length||p.ext)){
    out.innerHTML="<p class='plan-note'>揀科後可一次比較全份名錄。也可先在下方選擇目標課程，試排選修組合。</p>";
    return;
  }
  const data=analyse(courses,s.plans);
  const {loss,gain}=data.changes;
  out.innerHTML=`<h3>兩種選法的出路</h3>
    <p>一次對照 ${data.items.length} 個 2027/28 聯招例子，按選修科名稱及數目分類。未計成績、加權、學額或面試。請按報考年度再核實。</p>
    <div class="plan-grid">${data.totals.map((counter,i)=>`<article class="jr-total" data-j-total="${i}">
      <b>${planNames[i]}</b>　${titles(planKeys(s.plans[i]))}${schoolNote(s.plans[i],s.school)}
      ${totals(counter,data.active[i])}</article>`).join("")}</div>
    ${data.active.every(Boolean)?`<div class="jr-delta"><b>由首選轉到後備</b>
      <button class="outline small" data-j-shift="loss">${loss} 個不再涵蓋</button>
      <button class="outline small" data-j-shift="gain">${gain} 個新增涵蓋</button></div>`:""}
    <p class="hint">先核對「校內」欄次及科數，再看課程涵蓋情況；涵蓋指定科不代表校內一定可安排或符合所有入學要求。「不指定科目」仍有選修科數目要求。另有條件或需依賴應用學習、其他語言認可的例子列入「需核對」。轉科統計只比較明確的指定科變化，沒有把不指定或需核對計入。</p>
    ${areaChart(data)}
    <details data-j-list><summary>查看轉科影響及課程明細</summary>
      <div class="plan-dates">
        <label class="plan-field">學科範疇<select data-j-region><option value="">全部範疇</option>
          ${data.fields.map(f=>`<option>${esc(f.area)}</option>`).join("")}</select></label>
        <label class="plan-field">篩選結果<select data-j-scope>${listOptions(data)}</select></label>
      </div><p data-j-tally role="status" tabindex="-1"></p><div class="jr-list"></div>
      <div class="plan-row"><button class="outline small" data-j-prev>上一頁</button>
      <button class="outline small" data-j-next>下一頁</button></div>
    </details>`;
  const $=q=>out.querySelector(q);
  const area=$("[data-j-region]"),scope=$("[data-j-scope]"),list=$("[data-j-list]");
  const prev=$("[data-j-prev]"),next=$("[data-j-next]");
  let page=0;
  function results(scroll=false){
    const items=data.items.filter(item=>matches(item,area.value,scope.value));
    const count=items.length;
    $("[data-j-tally]").textContent=count?`共 ${count} 個 · 第 ${page+1} / ${Math.ceil(count/8)} 頁`:"沒有符合這組篩選的課程。";
    $(".jr-list").innerHTML=items.slice(page*8,page*8+8).map(item=>resultItem(item,data.active)).join("");
    prev.disabled=!page;next.disabled=(page+1)*8>=count;
    if(scroll)$("[data-j-tally]").focus({preventScroll:true});
  }
  area.onchange=scope.onchange=()=>{page=0;results();};
  out.onclick=e=>{
    const button=e.target.closest("button");if(!button)return;
    const {jShift,jField,jTarget}=button.dataset;
    if(jTarget)return select(jTarget);
    if(jShift||jField){
      page=0;scope.value=jShift||"all";area.value=jField||"";list.open=true;results(true);
      list.scrollIntoView({block:"start"});
    }
    if(button===prev||button===next){page+=button===next?1:-1;results(true);}
  };
  results();
}

function instruction(change,plan){
  const notes=[];
  if(change.remove.length)notes.push("移除"+titles(change.remove));
  if(change.add.length)notes.push("加入"+titles(change.add));
  if(change.ext)notes.push(plan.ext?"改選 "+plan.ext:"取消數學延伸");
  return notes.join("，")||"保留原科目";
}
export function showSuggestions(out,s,index,row,apply){
  const source=s.plans[index];
  const target=row?index:1;
  const {review,choices}=alternativesFor(source,s.school,row);
  const title=row?`按 ${esc(row.code)} 試排${planNames[index]}`:"由首選試排校本後備";
  const none=review?"此課程另有條件，請先核對上列要求及向院校查詢。":
    "在現有科目和欄次下找不到合適方案。請檢查未開辦科目或向老師查詢其他時段。";
  out.innerHTML=`<section tabindex="-1" class="jr-proposals"><h4>${title}</h4>
    ${choices.length?`<p>${row?"只對照科名及認可科數。":"只按校本選科表，未套用目標課程要求。"}
      ${s.school?"已按校本表排欄，學額及獨立安排需另查。":"假設可選 2 至 3 科，新增科目的欄次待查。"}
      增、減或替換一科各計一次，改動數學延伸另計一次。下列為改動較少的例子，同分只列部分。</p>
      ${choices.map(({plan,change},i)=>`<div class="jr-proposal"><div><b>${titles(planKeys(plan))}</b>
        <p>${change.count} 次改動 · ${instruction(change,plan)}</p>
        ${planKeys(plan).sort().join("|")===planKeys(s.plans[1-target]).sort().join("|")?
          `<small>與${planNames[1-target]}選科相同，請再考慮另一個組合。</small><br>`:""}
        <small>${planKeys(plan).map(id=>name(id)+" "+blockNames[plan.blocks[id]||""]).join(" · ")}</small></div>
        <button class="outline small" data-j-adopt="${i}">用作${planNames[target]}</button></div>`).join("")}`:`<p>${none}</p>`}
    </section>`;
  out.querySelector("section").focus();
  out.onclick=e=>{
    const b=e.target.closest("[data-j-adopt]");if(!b)return;
    if(planKeys(s.plans[target]).length&&!confirm("以這個組合取代"+planNames[target]+"及欄次？"))return;
    apply(target,choices[Number(b.dataset.jAdopt)].plan);
  };
}
