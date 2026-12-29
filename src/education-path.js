import {courseLibrary} from "./course-library.js";
import {profileFor} from "./career-directory.js";
import {exactFirst,parseCatalogueQuery,matchesQuery,groupQueryNote,queryIssue} from "./catalogue-search.js";
import {escapeHTML as esc} from "./interview-view.js";

const ugc=["政府學費公告","https://www.info.gov.hk/gia/general/202406/20/P2024062000254.htm"];
const sub=["副學位資助公告","https://www.info.gov.hk/gia/general/202611/19/P2026111900217.htm"];
const degree=["學士資助公告","https://www.info.gov.hk/gia/general/202609/21/P2026092100222p.htm"];
const senior=["高年級及銜接學位概覽","https://www.cspe.edu.hk/tc/overview/multiple-pathways/senior-year-places-top-up-degree/"];
const poly=["理大高年級申請例子","https://www.polyu.edu.hk/study/ug/admissions/non-jupas-senior-year/non-jupas-senior-year-general-entrance-requirements"];
const pathways=["教育局課程搜尋","https://www.cspe.edu.hk/tc/ipass/prog-search/"];
const adh=["副學士及高級文憑分別","https://www.cspe.edu.hk/tc/ipass/q-and-a/"];
const space=["港大附屬學院學費","https://www2.hkuspace.hku.hk/cc/cht/admission/tuition-fee-and-other-fees"];
const firstYear=new Map([
  [68000,"文學副學士(應用傳理)|文學副學士(英國語言及文學)|文學副學士(語言及人文學科)|文學副學士(法律學)|文學副學士(媒體、文化及創意)|工商管理副學士|中醫學副學士|經濟學副學士|醫療保健副學士|社會科學副學士|室內設計高級文憑|新媒體與傳播高級文憑|視像傳意高級文憑"],
  [70000,"生物醫學科學副學士|計算與數據科學副學士|工程學副學士|地理副學士|營養及食品科學副學士|理學副學士|航空及飛行高級文憑|航空服務及管理高級文憑|工程學高級文憑|資訊科技高級文憑"],
  [92000,"護理學副學士"],[73000,"建築學高級文憑"],[79500,"牙科衞生護理高級文憑"]
].flatMap(([amount,titles])=>titles.split("|").map(t=>[t,amount])));
const money=n=>"HK$"+n.toLocaleString("en-US");
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
export function funding(row){
  const type=row.fundingInfo.type;
  if(row.year==="2027/28"&&type==="ugc"){
    if(row.code==="JS8507")return {amount:17800,note:"2027/28 每年，適用於符合政府資助學費資格的本地生。其他學生每年 HK$75,000。",
      source:["教大學費","https://www.eduhk.hk/fehd/tc/programmes.php?id=178"]};
    if(row.level==="學士")return {amount:49500,note:"2027/28 每年，只適用於符合資助學費資格的學生。非資助學費由院校另訂。",source:ugc};
  }
  if(type==="sssdp"&&row.year==="2027/28"){
    const bachelor=row.level==="學士";
    return {note:"2027/28 每年資助額，非實驗室／實驗室課程分別為 "+
      (bachelor?"HK$46,780／81,450。指定應用學位連額外資助為 HK$51,880／89,620。":"HK$23,390／40,730。")+
      "這是合資格學生的資助額，實付學費、學額及類別須查院校。已扣減的學費請勿再扣。",source:bachelor?degree:sub};
  }
  if(row.institution==="香港大學附屬學院"){
    const amount=firstYear.get(row.title.normalize("NFKC").replace(/\s/g,""));
    if(amount)return {amount,note:"2027/28 本地新生每年參考學費，按同名課程查閱。名錄學年、招生及審批狀態須另核對。",source:space};
    return {note:"請向學院確認專修所屬課程、學年及學費。",source:space};
  }
  if(row.institution==="職業訓練局（VTC）"&&type==="public"&&row.level==="高級文憑")
    return {note:"2026/27 全日制資助高級文憑本地生每年 HK$35,140，僅作往年參考。新學年金額請查職訓局。",source:["職訓局招生章程","https://www.vtc.edu.hk/admission/e-flipbook/FTS6-Prospectus-2027/164/"]};
  return {note:row.fundingInfo.detail+" 未有可核實的當年實付金額。查閱課程頁的分期、學分費和資助條件。",source:row.sources[0]};
}
const validYears=value=>/^\d{1,2}(?:\.[05])?$/.test(String(value)) && +value>0 && +value<=12;
const validFee=value=>/^\d{1,7}$/.test(String(value));
export function estimateCost(years,annual){
  if(!validYears(years)||!validFee(annual))return null;
  return +years*+annual;
}
export function entryStage(row) {
  if(row.institution==="港專學院"&&row.title==="平面設計（榮譽）文學士")return "三年級銜接";
  if(/高年級|副學士或高級文憑/.test(row.schedule.note+" "+(row.review?.note??"")))return "須核對入學年級";
  return "申請途徑";
}
export function related(rows,row,level){
  return rows.filter(r=>!r.archived&&!r.intake&&r.index!==row.index&&entryStage(r)!=="三年級銜接"&&r.level===level&&r.area===row.area)
    .sort((a,b)=>Number(b.subject===row.subject)-Number(a.subject===row.subject)||(b.year||"").localeCompare(a.year||"")||a.index-b.index);
}
const levels=["學士","副學士","高級文憑"];
const focusText={
  "學士":"從本科專業訓練、實習或研究入手。按課程核對核心和指定選修科。",
  "副學士":"可藉通識及學科基礎探索升學方向。申請銜接時須提交成績及指定文件。",
  "高級文憑":"側重應用、技術及工作情境。可查看實習、作品要求及銜接認可。"
};
export function renderPath(root,ctx){
  const {rows,state,visit={}}=ctx;
  const pick=state.path??={};
  const find=i=>rows.find(r=>r.index===i);
  const first=rows.find(r=>ctx.isSaved(r.index))??rows[0];
  const active=find(ctx.index)??find(pick.index)??first;
  pick.index=active.index;
  // Only the last course is shared across visits. Fees belong to this route alone.
  ctx.replaceOrigin(active.index);
  const draft=visit.path??={};
  const prof=profileFor(active.index),fee=funding(active),duration=courseLibrary[active.index].duration;
  const bachelor=active.level==="學士";
  const nav=`<div class="plan-row">${prof.roles.map(r=>`<button class="outline small" data-route-role="${esc(r.title)}">${esc(r.title)} ↗</button>`).join("")}</div>`;
  const option=r=>`<option value="${r.index}" ${r===active?"selected":""}>${esc([r.code,r.title,r.institution,r.year||"學年待核實"].filter(Boolean).join(" · "))}</option>`;
  const action=(idx=active.index)=>`<button class="back small" data-route-save="${idx}">${ctx.isSaved(idx)?"查看清單":"＋ 收藏"}</button>`;
  const yearMatch=duration?.match(/^(\d+) 年$/);
  const years=yearMatch?.[1]??({"兩年全日制":"2","四年全日制":"4","五年全日制":"5"})[duration]??"";
  const segments=[
    ["直接就業",`<p>${esc(prof.pathway)}</p>${nav}<p>按職稱查看職責、入職條件及可練習的面試題。指定專業可能另需認可資格。</p>`],
    bachelor?["繼續深造",`<p>可了解與「${esc(active.subject)}」相關的授課式碩士、研究學位或專業進修。比較學位背景、成績、語文、研究計劃與工作經驗要求。</p><p>深造年期、學費及獎助學金由個別課程訂定。${link(active.sources[0])}</p>`]:
      ["銜接學士",`<p>完成認可的相關副學位後，可另申請高年級或銜接學士。院校會評估成績、先修科、授課語言及可轉移學分，未必能直接升三年級。</p><p>先索取學分認可結果和剩餘修業年期、學費，再比較銜接及重新申請一年級的時間成本。</p><p>${link(senior)}　${link(poly)}　${link(pathways)}</p>`],
    ["職業資格",`<p>先選理想職位，核對認可課程、實習時數、考試及註冊條件，再安排升學或在職培訓。</p>${nav}<p>${prof.sources.slice(0,3).map(link).join("　")}</p>`]
  ];
  root.innerHTML=`<div class="plan-grid">
    <label class="plan-field">搜尋起點課程<input type="search" id="route-search" placeholder="編號、院校或課程" autocomplete="off"></label>
    <label class="plan-field">選擇課程<select id="route-select"></select></label></div>
    <p class="hint" role="status" data-route-count></p>
    <section class="route-map" data-route-index="${active.index}">
     <header class="plan-overview"><div><small>${entryStage(active)} · ${esc(active.route)}</small><h3>${esc(active.title)}</h3><p>${esc([active.institution,active.code,active.year||"學年待核實"].filter(Boolean).join(" · "))}</p></div><strong>${active.level}<br>${esc(duration||"年期待核實")}</strong></header>
     <article class="plan-card"><h4>入學準備</h4>${entryStage(active)==="申請途徑"?"":`<p class="plan-note">${esc(active.schedule.note)} ${esc(active.review?.note||"")} 不應假設可直接以中六學歷報讀。</p>`}<p>${focusText[active.level]} ${esc(active.schedule.label)}。</p>
      <div class="plan-row"><button class="outline small" data-route-course="${active.index}">入學條件及面試</button>
       <button class="outline small" data-route-dse>核對 DSE 成績</button>${action()}</div></article>
     <article class="plan-card"><h4>學費與資助 · ${esc(active.fundingInfo.label)}</h4>
       <p>${fee.amount?`<strong>${money(fee.amount)}</strong>　`:""}${esc(fee.note)}</p>
       <p class="hint">本版學費及資助資料核對日 2026-12-26　${link(fee.source)}。不是即時報價。</p>
       <details><summary>試算全期學費</summary>
       <div class="plan-grid"><label class="plan-field">計劃年期<input type="number" min="0.5" max="12" step="0.5" inputmode="decimal" id="route-years" value="${years}" aria-describedby="route-total"></label>
         <label class="plan-field">每年實付學費（港元）<input type="number" min="0" max="9999999" step="1" inputmode="numeric" id="route-annual" value="${fee.amount??""}" aria-describedby="route-total"></label></div>
         <p id="route-total" role="status" data-total></p><p class="hint">按每年相同金額粗略估算，不計日後調整、額外費用或銜接課程。</p></details>
     </article>
     <article class="plan-card"><h4>畢業後，你想怎樣走？</h4><div class="plan-row">${segments.map(([name],i)=>`<button class="outline small" data-branch="${i}" aria-pressed="false">${name}</button>`).join("")}</div><div data-branch-info></div></article>
    </section>
    <article class="plan-card"><h3>比較同領域其他起點</h3>
      <p class="hint">請分別核對每個課程的收生年級及入學要求，未確認互相銜接或豁免學分。${link(adh)}</p>
      ${levels.map(l=>{
        const options=related(rows,active,l);
        if(!options.length)return "";
        return `<details><summary>${l} · ${options.length} 項</summary><p>${focusText[l]}</p>
        <label class="plan-field">轉看另一條路線<select data-alternative><option value="">選擇課程</option>${options.map(option).join("")}</select></label></details>`;
      }).join("")}
      <p>其他途徑亦可查閱 ${link(["應用教育文憑及經評審課程","https://www.cspe.edu.hk/tc/programmes/"])}。</p>
    </article>`;
  const map=root.querySelector(".route-map");
  const branches=map.querySelector("[data-branch-info]").closest("article");
  if(ctx.grade<=4)map.querySelector("header").after(branches);
  if(ctx.grade===5){
    const alternatives=map.nextElementSibling;
    map.querySelector("article").after(alternatives);
  }
  const select=root.querySelector("#route-select");
  const search=root.querySelector("#route-search");
  const filter=()=>{
    draft.query=search.value;
    const query=parseCatalogueQuery(draft.query);
    const matches=draft.query?rows.filter(r=>matchesQuery(r,query)):rows;
    const rank=exactFirst(query);
    if(rank)matches.sort(rank);
    select.innerHTML='<option value="" disabled>選擇課程</option>'+matches.map(option).join("");
    select.value=matches.includes(active)?String(active.index):"";
    select.disabled=!matches.length;
    root.querySelector("[data-route-count]").textContent="共 "+matches.length+" 項。"+
      (matches.length?"選擇後更新路線。":(queryIssue(query)||"未找到符合搜尋的課程。請縮短關鍵字或輸入課程編號。")+"下方仍顯示原有路線。")+" "+groupQueryNote(query);
  };
  search.value=draft.query??"";
  search.oninput=filter;
  filter();
  const branch=i=>{
    draft.branch=i;
    root.querySelectorAll("[data-branch]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.branch)===i)));
    root.querySelector("[data-branch-info]").innerHTML=segments[i][1];
  };
  branch(draft.branch??(bachelor?0:1));
  const yearInput=root.querySelector("#route-years"),annualInput=root.querySelector("#route-annual");
  const calculator=yearInput.closest("details");
  calculator.open=Boolean(draft.open);
  calculator.ontoggle=()=>{draft.open=calculator.open;};
  yearInput.value=draft.years??yearInput.value;
  annualInput.value=draft.annual??annualInput.value;
  const budget=()=>{
    draft.years=yearInput.value;
    draft.annual=annualInput.value;
    const total=estimateCost(draft.years,draft.annual);
    const issues=[];
    for(const [input,valid,hint] of [
      [yearInput,validYears,"請輸入年期（0.5 至 12 年，每 0.5 年一級）。"],
      [annualInput,validFee,"請輸入每年實付學費（0 至 9,999,999 港元整數）。"]
    ]){
      const invalid=!valid(input.value)||!input.validity.valid;
      if(invalid)issues.push(hint);
      if(invalid&&(input.value||input.validity.badInput))input.setAttribute("aria-invalid","true");
      else input.removeAttribute("aria-invalid");
    }
    root.querySelector("[data-total]").textContent=issues.length?issues.join(" "):
      "預計全期學費約 "+money(total)+"（"+Number(draft.years)+" 年 × "+money(Number(draft.annual))+"）";
  };
  calculator.oninput=budget;
  budget();
  root.onchange=e=>{
    if(!e.target.matches("#route-select,[data-alternative]")||!e.target.value)return;
    visit.path={query:e.target===select?search.value:""};
    renderPath(root,{...ctx,index:Number(e.target.value),visit});
    const next=root.querySelector("#route-select");
    next.focus({preventScroll:true});
    if(e.target!==select)next.scrollIntoView({block:"center"});
  };
  root.onclick=e=>{
    const button=e.target.closest("button");if(!button)return;
    const d=button.dataset;
    if(d.branch!==undefined)branch(Number(d.branch));
    if(d.routeRole)ctx.openRole(active.index,d.routeRole);
    if(d.routeCourse)ctx.openCourse(active.index);
    if(d.routeDse!==undefined)ctx.openDse(active.index);
    if(d.routeSave!==undefined){
      if(ctx.isSaved(active.index))ctx.openPlan(active.index);
      else if(ctx.saveCourse(active.index))button.textContent="查看清單";
    }
  };
}
