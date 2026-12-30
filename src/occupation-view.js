import "./next-steps.css";
import {readPhrase,negativeHint} from "./interest-words.js";
import {guideFocus,helpButton,shorterSearch} from "./student-help.js";
import {occupationField} from "./occupation-fields.js";
import {hoursFor,timeQuestion} from "./occupation-hours.js";
import {careerRoute} from "./route-guide.js";
import "./route-steps.css";
import { profileFor } from "./career-directory.js";
import { payReview, jobSearch } from "./occupation-pay.js";
import { directoryFor, findOccupations, occupationDetails } from "./occupation.js";
import { escapeHTML as esc } from "./interview-view.js";

const money=new Intl.NumberFormat("en-HK");
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const option=(value,label,selected)=>`<option value="${esc(value)}" ${selected?"selected":""}>${esc(label)}</option>`;
// In an unfiltered S4 list, a field name is easier to look for than one
// particular job among hundreds. Keep ranked searches in their original order.
function groupedJobs(names,selected){
  const groups=new Map();
  for(const title of names){
    const field=occupationField(title).name;
    if(!groups.has(field))groups.set(field,[]);
    groups.get(field).push(title);
  }
  return option("","揀一個職業",!selected)+[...groups].sort(([a],[b])=>a.localeCompare(b,"zh-HK"))
    .map(([name,jobs])=>`<optgroup label="${esc(name)}">${jobs.map(t=>option(t,t,t===selected)).join("")}</optgroup>`).join("");
}
export function payPanel(pay,title) {
  return `<section class="plan-card" data-occ-pay>
    <h4>薪酬參考</h4>
    ${pay?`<p>${esc(pay.scope)} · ${esc(pay.date)} · 每月港元</p>
      <dl>${pay.ranges.map(({label,min,max,from,to})=>`<dt>${esc(label)} ${from?`<small>（薪點 ${from} 至 ${to}）</small>`:""}</dt>
        <dd style="margin:0 0 .5rem"><strong>$${money.format(min)} – $${money.format(max)}</strong></dd>`).join("")}</dl>
      <p class="plan-note">${esc(pay.note)} 薪酬例子只適用於列明的職系，不代表全港行情或畢業起薪。</p>
      <div class="plan-row">${pay.sources.map(link).join("")}</div>
      <p class="plan-note">薪酬資料核對日 ${payReview}</p>`:
      `<p>暫未收錄「${esc(title)}」有明確年份及適用職級的薪酬資料。</p>`}
    <details><summary>如何比較招聘廣告的薪酬？</summary>
      <p>找三份「${esc(title)}」或相近職位的招聘廣告，分開比較起薪、工時、輪班津貼、合約期及年資要求。留意職稱相近的工作會否需要不同牌照。</p>
    </details>
    <p>${link(["勞工處 · 查閱職位空缺",jobSearch])}</p></section>`;
}
const courseName=row=>[row.code,row.title,row.institution,row.year||"學年待核實"].filter(Boolean).join(" · ");
function routeDetails(d,row,route,grade){
  const {choices,activity,reference,related,fromField}=route;
  const [nameA,nameB]=choices.map(esc);
  const label=esc(row.code||row.title);
  return `<section class="plan-card route-steps" data-occ-route>
    <h4>想做${esc(d.role.title)}，現在可以怎樣準備？</h4>
    <p>${label} · ${esc(row.year||"學年待核實")} · ${esc(row.route)}</p>
    <section data-route-requirements>
      <h5><span>1</span>核對課程的入學要求</h5>
      <p>${esc(row.schedule.label)}。詳情及其他條件請參閱當屆院校通告。</p>
      ${row.review?`<p class="hint">${esc(row.review.scope)} · ${esc(row.review.reviewed)} 核對</p>`:""}
      ${row.requirements.length?`<details><summary>查看名錄列出的科目和等級</summary>
        <ul>${row.requirements.map(([subject,level])=>`<li>${esc(subject)}　${esc(level)}</li>`).join("")}</ul>
        <p>其他計分、語文及附加要求須另行查明。</p></details>`:
        `<p>暫無足夠資料列出這個學年的科目等級。請核對院校公布，不能據此判斷資格。</p>`}
      <div class="plan-row"><button type="button" class="outline small" data-occ-dse>以預計成績查看 DSE 配對</button>
        <button type="button" class="back small" data-occ-updates>核對招生及面試資料</button></div>
    </section>
    <section data-route-subjects>
      <h5><span>2</span>倒推高中選科</h5>
      <div class="route-basis" data-occ-requirement>${reference?
        `<b>${label} · ${esc(row.year)} 選修條件</b><p>${esc(reference.requirement)}</p>
        ${link(["聯招原文",reference.url])}<p>這是現有例子，升讀中六時請查閱報考學年的要求。</p>`:
        `這個課程暫無可自動對照的聯招選科條件。請查閱上方「課程及面試」的院校資料，勿套用其他課程的規定。`}
      </div>
      <p>${grade===4?"對照正在修讀的選修科，找出日常工作會用到的課堂技巧。可以參考":"想體驗這個工作領域的學習方式，可以先了解"}<b>${nameA}</b>和<b>${nameB}</b>。這兩科只供探索，不代表入學或入職要求。</p>
      <button type="button" class="outline small" data-occ-junior>${reference?`用 ${label} 比較兩個選科組合`:"了解初中選科"}</button>
    </section>
    <section data-route-activity>
      <h5><span>3</span>${grade>=4?"試做一項工作任務":"初中先試一個小任務"}</h5>
      <p data-occ-activity>${esc(activity)}</p>
      <p>記下一個你喜歡的步驟和一項困難，再想想自己是否願意繼續練習。</p>
    </section>
    <section><h5>${fromField?"同一工作領域":"同一課程"}還有哪些職業？</h5>
      <div class="plan-row">${related.map(t=>`<button type="button" class="back small" data-occ-related="${esc(t)}">${esc(t)} →</button>`).join("")}</div>
      <small>切換後會顯示所選職業的相關課程，入行資格須分別核對。</small>
    </section>
  </section>`;
}

export function workingHours(title,field){
  const ref=hoursFor(title);
  const example=ref?[ref.hours?"每週約 "+ref.hours+" 小時":"",ref.pattern].filter(Boolean).join("，"):"";
  return `<div data-occ-hours>
    <p><strong>工作時間</strong> ${ref?`以「${esc(ref.title)}」為例，${esc(example)}。`:
      "未有可直接對照的工時資料。請找兩份同類招聘公告，比較每週時數和當值安排。"}</p>
    ${ref?`<p class="hint">${link(["教育局職業例子",ref.source])} · 2026 年 12 月 26 日查閱。不同崗位可有差異，以僱主列明的條件為準。</p>`:""}
    <p class="hint">問問從業員　${esc(timeQuestion(field))}</p>
  </div>`;
}

function details(d,row,courses,saved,route,grade,showNext) {
  const {role,english,field,position,profile,pay}=d;
  const steps=`<button type="button" class="${showNext||grade<=4?"cta small":"path-text"}" data-occ-steps>${showNext||grade>=4?"看看入行準備":grade<=2?"先試工作小任務":"由職業倒推選科"} ↓</button>`;
  return `<article class="plan-list" data-occ-detail="${row.index}">
    <section class="plan-card">
      <div class="plan-row"><span class="plan-tag">${esc(field.name)}</span>
        ${role.gated?'<span class="plan-tag">另需核對資格</span>':""}</div>
      <h3>${esc(role.title)} <small lang="en">${esc(english)}</small></h3>
      <p><strong>日常工作例子</strong> ${esc(role.task)}</p>
      ${showNext?`<div class="student-help" data-next-steps="occupation">
        <strong>下一步 · 了解${esc(role.title)}的入行途徑</strong>
        ${steps}
        <button type="button" class="outline small" data-occ-entry>核對入職資格及相關課程</button>
        <button type="button" class="outline small" data-occ-task>試做工作任務</button>
      </div>`:grade<=3?steps:""}
      <details ${grade<=4?"":"open"}><summary>工作環境、特質和工時</summary>
        <p><strong>工作環境</strong> ${esc(field.setting)}</p>
        <p><strong>適合的特質</strong> ${esc(field.traits)}</p>
        ${workingHours(role.title,field.name)}
      </details>
      <div class="plan-row">
        <button type="button" class="${grade<=4?"path-text":"cta small"}" data-occ-goal>設為生涯目標</button>
        <button type="button" class="outline small" data-occ-match>配對相關課程</button>
        ${showNext||grade<=4?"":steps}
      </div>
    </section>
    <section class="plan-card">
      <h4>由課程探索入行方向</h4>
      <label class="plan-field">相關課程或專修 · ${courses.length} 項
        <select id="occupation-course">${courses.map(r=>option(r.index,courseName(r),r.index===row.index)).join("")}</select>
      </label>
      <p>${esc(courseName(row))}</p>
      <p><strong>${esc(row.level)} · ${esc(profile.field)}</strong> ${esc(profile.pathway)}</p>
      <p data-occ-qualification><strong>入職前核對</strong> ${esc(field.entry)}</p>
      <p><strong>發展及晉升</strong> ${esc(field.progress)}</p>
      <p class="plan-note">相關課程供探索，部分職位須另行進修及累積經驗。學銜本身不表示已獲專業認可。</p>
      <div class="plan-row">
        <button type="button" class="outline small" data-occ-course>課程及面試</button>
        <button type="button" class="outline small" data-occ-path>升學路線</button>
        <button type="button" class="cta small" data-occ-save>${saved?"查看我的清單":"加入清單"}</button>
      </div>
      <details><summary>課程及職業參考資料</summary>
        <ul>${profile.sources.map(s=>`<li>${link(s)}</li>`).join("")}</ul>
        <p class="plan-note">部分連結涵蓋整個行業或專業方向。請另核對最新招聘條件及認可課程。</p>
      </details>
    </section>
    ${routeDetails(d,row,route,grade)}
    ${payPanel(pay,role.title)}
    <section class="plan-card">
      <h4>試做一次，再練報讀動機</h4>
      <p><strong>課程探索活動</strong> ${esc(profile.skill)}</p>
      <p><strong>工作挑戰</strong> ${esc(field.challenge)}</p>
      <p><strong>未來趨勢思考</strong> ${esc(field.question)}</p>
      <p>選一條問題，說說你在活動中發現了甚麼，以及報讀這個課程能如何幫你成為${esc(role.title)}。</p>
      <button type="button" class="cta small" data-occ-practice="${position}">練習報讀動機 →</button>
    </section>
  </article>`;
}

export function renderOccupation(root,ctx,career=null){
  const directory=career?.directory??directoryFor(ctx.rows);
  const showNext=Boolean(career)||ctx.visit.fromTask===true;
  const previous=ctx.visit.occupation??ctx.state.occupation??{};
  const requested=directory.available.find(r=>r.index===ctx.index);
  const base=requested || directory.available.find(r=>r.index===previous.index) ||
    directory.available.find(r=>r.code==="JS3648") || directory.available[0];
  if(!base){root.textContent="暫未有可探索的職業。";return;}
  let title=directory.roles.has(ctx.role)?ctx.role:
    (!requested && directory.roles.has(previous.title)?previous.title:profileFor(base.index).roles[0].title);
  let index=base.index;
  // Do not suggest a default occupation based on a programme code in S4.
  if(career)title=previous.title;
  root.innerHTML=`<div class="plan-list">
    <div class="plan-section">
      ${career?.topics??""}
      ${ctx.grade?`<p class="plan-note">${["","先看看每天做甚麼，試做一個小任務。哪一步令你最投入？","試做小任務，看看你最喜歡哪部分。","先看看相關選修科，回到校本表檢查首選和後備能否排在不同欄。","先看日常工作。想了解讀甚麼科，就按「看看入行準備」。","比較入行資格和相關課程，留意是否需要進修或專業認可。","找一項工作挑戰，練習用自己的經歷解釋報讀動機。"][ctx.grade]}</p>`:""}
      <div class="plan-grid">
        <label class="plan-field">搜職業名稱${career?"或興趣":""}
          <input type="search" id="occupation-query" autocomplete="off" maxlength="100" placeholder="例如 我鍾意煮嘢食、護士">
        </label>
        <label class="plan-field">選擇職業<select id="occupation-role"></select></label>
      </div>
      <div class="plan-row">
        <label><input type="checkbox" id="occupation-with-pay"> 只顯示有薪酬例子的職業</label>
        <button type="button" class="back small" data-occ-reset>清除篩選</button>
      </div>
      <p class="plan-note" role="status" tabindex="-1" data-occ-count></p><div class="student-help" data-occ-help></div>
    </div>
    ${career?'<section data-career-pair hidden></section>':""}
    <div data-occ-body></div>
  </div>`;
  const find=selector=>root.querySelector(selector);
  const search=find("#occupation-query"),roles=find("#occupation-role"),paid=find("#occupation-with-pay");
  const body=find("[data-occ-body]");
  const draw=(focus="")=>{
    const courses=directory.roles.get(title);
    if(!courses?.length){
      ctx.visit.occupation=ctx.state.occupation={query:search.value,paid:paid.checked};
      if(career)return career.draw(body,null);
      ctx.replaceOrigin(null);
      body.textContent="試試英文別稱或刪去部分關鍵字。";
      return;
    }
    const row=courses.find(r=>r.index===index) || courses[0];
    const info=occupationDetails(row,title);
    if(!info){body.textContent="這項職業的詳細資料仍待整理。";return;}
    index=row.index;
    ctx.visit.occupation=ctx.state.occupation={title,index,query:search.value,paid:paid.checked};
    if(career)return career.draw(body,title);
    ctx.replaceOrigin(index,title);
    const route=careerRoute(directory,row,title);
    body.innerHTML=details(info,row,courses,ctx.isSaved(index),route,ctx.grade,showNext);
    // Reorder the actual sections so reading and keyboard order agree.
    if(ctx.grade<=4){
      const panel=find("[data-occ-route]");
      const first=find("[data-route-requirements]");
      if(ctx.grade<=3)first.before(find("[data-route-subjects]"));
      if(ctx.grade<=2) find("[data-route-subjects]").before(find("[data-route-activity]"));
      panel.querySelectorAll("h5 span").forEach((node,i)=>node.textContent=i+1);
      find("[data-occ-detail]").firstElementChild.after(panel);
      find("[data-occ-detail]").append(find("[data-occ-pay]"));
    }
    find("[data-occ-steps]").onclick=()=>{
      const panel=find("[data-occ-route]");
      panel.tabIndex=-1;
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:"start"});
    };
    if(showNext){
      const jump=selector=>{
        const target=find(selector);
        target.tabIndex=-1;
        guideFocus(target);
      };
      find("[data-occ-task]").onclick=()=>jump("[data-occ-activity]");
      find("[data-occ-entry]").onclick=()=>jump("[data-occ-qualification]");
    }
    find("[data-occ-junior]").onclick=()=>ctx.openJunior(route.reference?row.code:"");
    find("[data-occ-dse]").onclick=()=>ctx.openDse(index);
    find("[data-occ-updates]").onclick=()=>ctx.openUpdates(index);
    find("[data-occ-goal]").onclick=()=>ctx.setJob(title);
    for(const button of body.querySelectorAll("[data-occ-related]")){
      button.onclick=()=>{
        search.value="";paid.checked=false;
        title=button.dataset.occRelated;
        filter();
        roles.focus({preventScroll:true});
        roles.scrollIntoView({block:"center"});
      };
    }
    find("#occupation-course").onchange=e=>{index=Number(e.target.value);draw("#occupation-course");};
    find("[data-occ-course]").onclick=()=>ctx.openCourse(index);
    find("[data-occ-path]").onclick=()=>ctx.openPath(index);
    find("[data-occ-practice]").onclick=()=>ctx.practiceRole(index,info.position);
    find("[data-occ-match]").onclick=()=>ctx.openMatch(title);
    find("[data-occ-save]").onclick=e=>{
      if(ctx.isSaved(index))return ctx.openPlan(index);
      ctx.saveCourse(index);
      if(ctx.isSaved(index))e.currentTarget.textContent="查看我的清單";
    };
    if(focus)find(focus).focus({preventScroll:true});
  };
  const filter=(previous=null)=>{
    const help=find("[data-occ-help]"),count=find("[data-occ-count]");
    help.replaceChildren();
    function change(query,withPay,undo){
      search.value=query;
      paid.checked=withPay;
      filter(undo);
      guideFocus(count);
    }
    const names=findOccupations(directory,search.value,paid.checked);
    const browsing=career&&!search.value.trim()&&!paid.checked;
    if(!names.includes(title))title=browsing?undefined:names[0];
    roles.innerHTML=browsing?groupedJobs(names,title):names.map(t=>option(t,t,t===title)).join("");
    roles.disabled=!names.length;
    count.textContent=names.length?"找到 "+names.length+" 個職業，正在查看「"+title+"」。":"找不到職業。可試較短的名稱或看看其他工作。";
    const {activity:interest,negative,role,spoken}=readPhrase(search.value);
    if(browsing&&!title)count.textContent=`可探索 ${names.length} 個職業`;
    if(negative)count.textContent=career?"暫未能按否定句篩選。請輸入想試的活動或職業。":negativeHint;
    else if(!interest&&spoken&&names.length)count.textContent="按「"+role+"」搜尋。"+count.textContent;
    if(showNext&&names.length&&search.value.trim()){
      helpButton(help,"看日常工作及入行準備",()=>{
        const heading=find("[data-occ-detail] h3");
        heading.tabIndex=-1;
        guideFocus(heading);
      });
    }
    if(interest&&names.length)count.textContent="按「"+interest.label+"」探索。"+count.textContent;
    if(previous){
      count.textContent+=paid.checked!==previous.paid?"已取消薪酬篩選。":"已改用「"+search.value+"」。";
      helpButton(help,"復原搜尋",()=>change(previous.query,previous.paid));
    }
    if(!names.length){
      const before={query:search.value,paid:paid.checked};
      if(negative){
        helpButton(help,"只清除關鍵字",()=>change("",paid.checked,before));
      }else if(paid.checked&&findOccupations(directory,search.value).length){
        count.textContent="有相關職業，但未有薪酬例子。可以保留職業名稱再試。";
        helpButton(help,"取消薪酬篩選",()=>change(search.value,false,before));
      }else{
        const short=shorterSearch(search.value,q=>findOccupations(directory,q,paid.checked).length);
        if(short)helpButton(help,"試搜「"+short+"」",()=>change(short,paid.checked,before));
        const available=findOccupations(directory,"",paid.checked);
        const fields=new Map();
        for(const name of available){
          const field=occupationField(name)?.name;
          if(field&&!fields.has(field))fields.set(field,name);
        }
        const terms=search.value.trim().split(/\s+/).filter(Boolean);
        const options=[...fields].sort(([a,x],[b,y])=>{
          const score=(field,name)=>terms.some(t=>field.includes(t)||t.includes(field)||name.includes(t));
          return Number(score(b,y))-Number(score(a,x));
        });
        const label=document.createElement("strong");
        label.textContent="按工作範疇試看一個例子";
        help.append(label);
        const select=document.createElement("select");
        select.className="select";
        select.setAttribute("aria-label","工作範疇及職業例子");
        const relevant=options.some(([field,name])=>terms.some(t=>field.includes(t)||t.includes(field)||name.includes(t)));
        if(!relevant)select.add(new Option("請選擇想了解的工作範疇",""));
        for(const [field,name] of options)select.add(new Option(field+" · "+name,name));
        help.append(select);
        const view=helpButton(help,"查看職業例子",()=>change(select.value,paid.checked,before));
        view.disabled=!select.value;
        select.onchange=()=>{view.disabled=!select.value;};
      }
      if(/唔知|不知道|未知道/.test(search.value)){
        if(career)helpButton(help,"先看三個工作例子",()=>change("",false,before));
        else helpButton(help,"由興趣探索課程",()=>ctx.openMatch(""));
      }
      helpButton(help,"返回修改職業名稱",()=>guideFocus(search));
    }
    draw();
    if(negative)body.textContent="";
  };
  search.oninput=e=>{
    if(career&&!search.value.trim())title=undefined;
    if(!e.isComposing)filter();
  };
  search.oncompositionend=()=>filter();
  paid.onchange=()=>filter();
  roles.onchange=()=>{title=roles.value;filter();};
  find("[data-occ-reset]").onclick=()=>{search.value="";paid.checked=false;if(career)title=undefined;filter();search.focus();};
  if(career)career.browse=(word,exact=false,withPay=false)=>{
    search.value=exact?"":word;
    paid.checked=withPay;
    title=exact?word:undefined;
    filter();
    guideFocus(find("[data-occ-detail] h3")||find("[data-career-examples] h3")||find("[data-occ-count]"));
  };
  if(ctx.role&&!requested&&!directory.roles.has(ctx.role)){
    search.value=ctx.role;
    title=undefined;
  }else if ((!requested&&!ctx.role)||(previous.index===index&&previous.title===title)){
    search.value=previous.query||"";
    paid.checked=Boolean(previous.paid);
  }
  filter();
}
