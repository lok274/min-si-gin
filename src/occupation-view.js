import { profileFor } from "./career-directory.js";
import { payReview, jobSearch } from "./occupation-pay.js";
import { directoryFor, findOccupations, occupationDetails } from "./occupation.js";
import { escapeHTML as esc } from "./interview-view.js";

const money=new Intl.NumberFormat("en-HK");
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const option=(value,label,selected)=>`<option value="${esc(value)}" ${selected?"selected":""}>${esc(label)}</option>`;
function payPanel(pay,title) {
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
function details(d,row,courses,saved) {
  const {role,english,field,position,profile,pay}=d;
  return `<article class="plan-list" data-occ-detail="${row.index}">
    <section class="plan-card">
      <div class="plan-row"><span class="plan-tag">${esc(field.name)}</span>
        ${role.gated?'<span class="plan-tag">另需核對資格</span>':""}</div>
      <h3>${esc(role.title)} <small lang="en">${esc(english)}</small></h3>
      <p><strong>日常工作例子</strong>　${esc(role.task)}</p>
      <p><strong>工作環境</strong>　${esc(field.setting)}</p>
      <p><strong>適合的特質</strong>　${esc(field.traits)}</p>
      <button type="button" class="outline small" data-occ-match>用這個職業配對課程</button>
    </section>
    <section class="plan-card">
      <h4>由課程探索入行方向</h4>
      <label class="plan-field">相關課程或專修 · ${courses.length} 項
        <select id="occupation-course">${courses.map(r=>option(r.index,courseName(r),r.index===row.index)).join("")}</select>
      </label>
      <p>${esc(courseName(row))}</p>
      <p><strong>${esc(row.level)} · ${esc(profile.field)}</strong>　${esc(profile.pathway)}</p>
      <p><strong>入職前核對</strong>　${esc(field.entry)}</p>
      <p><strong>發展及晉升</strong>　${esc(field.progress)}</p>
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
    ${payPanel(pay,role.title)}
    <section class="plan-card">
      <h4>試做一次，再練報讀動機</h4>
      <p><strong>課程探索活動</strong>　${esc(profile.skill)}</p>
      <p><strong>工作挑戰</strong>　${esc(field.challenge)}</p>
      <p><strong>未來趨勢思考</strong>　${esc(field.question)}</p>
      <p>選一條問題，說說你在活動中發現了甚麼，以及報讀這個課程能如何幫你成為${esc(role.title)}。</p>
      <button type="button" class="cta small" data-occ-practice="${position}">練習報讀動機 →</button>
    </section>
  </article>`;
}

export function renderOccupation(root,ctx){
  const directory=directoryFor(ctx.rows);
  const previous=ctx.state.occupation || {};
  const requested=directory.available.find(r=>r.index===ctx.index);
  const base=requested || directory.available.find(r=>r.index===previous.index) ||
    directory.available.find(r=>r.code==="JS3648") || directory.available[0];
  if(!base){root.textContent="暫未有可探索的課程。";return;}
  let title=directory.roles.has(ctx.role)?ctx.role:
    (!requested && directory.roles.has(previous.title)?previous.title:profileFor(base.index).roles[0].title);
  let index=base.index;
  root.innerHTML=`<div class="plan-list">
    <div class="plan-section">
      <div class="plan-grid">
        <label class="plan-field">搜職業名稱
          <input type="search" id="occupation-query" autocomplete="off" placeholder="例如 護士、社工、Programmer">
        </label>
        <label class="plan-field">選擇職業<select id="occupation-role"></select></label>
      </div>
      <div class="plan-row">
        <label><input type="checkbox" id="occupation-with-pay"> 只顯示有薪酬例子的職業</label>
        <button type="button" class="back small" data-occ-reset>清除篩選</button>
      </div>
      <p class="plan-note" role="status" data-occ-count></p>
    </div>
    <div data-occ-body></div>
  </div>`;
  const find=selector=>root.querySelector(selector);
  const search=find("#occupation-query"),roles=find("#occupation-role"),paid=find("#occupation-with-pay");
  const body=find("[data-occ-body]");
  const draw=(focus="")=>{
    const courses=directory.roles.get(title);
    if(!courses?.length){body.textContent="試試英文別稱或刪去部分關鍵字。";return;}
    const row=courses.find(r=>r.index===index) || courses[0];
    const info=occupationDetails(row,title);
    if(!info){body.textContent="這項職業的詳細資料仍待整理。";return;}
    index=row.index;
    ctx.state.occupation={title,index};
    body.innerHTML=details(info,row,courses,ctx.isSaved(index));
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
  const filter=()=>{
    const names=findOccupations(directory,search.value,paid.checked);
    if(!names.includes(title))title=names[0];
    roles.innerHTML=names.map(t=>option(t,t,t===title)).join("");
    roles.disabled=!names.length;
    find("[data-occ-count]").textContent=names.length?"找到 "+names.length+" 個職業，正在查看「"+title+"」。":"找不到符合條件的職業。";
    draw();
  };
  search.oninput=e=>{if(!e.isComposing)filter();};
  search.oncompositionend=filter;
  paid.onchange=filter;
  roles.onchange=()=>{title=roles.value;filter();};
  find("[data-occ-reset]").onclick=()=>{search.value="";paid.checked=false;filter();search.focus();};
  filter();
}
