import {parseCatalogueQuery,matchesQuery,groupQueryNote,queryIssue,exactFirst} from "./catalogue-search.js";
import {catalogueRows} from "./course-library.js";
import {careerLesson} from "./career-directory.js";
import {languages} from "./practice-plan.js";
import {topics,prepareLesson} from "./short-practice.js";
import {newProgress,abilities,trends,fromRef,upcomingTasks,preparation,maxPractice,maxStars} from "./progress-data.js";
import {identity,validDay,countdown,daysUntil} from "./plan-records.js";
import {hongKongDay} from "./interview-calendar.js";
import {escapeHTML as esc} from "./interview-view.js";

const courseLabel=r=>[r.code,r.title,r.institution,r.year||"學年待核實"].filter(Boolean).join(" · ");
function restore(id){
  const {lesson,position}=fromRef(id);
  return position<0 ? lesson : careerLesson(lesson.course,position,lesson.lang);
}
function chart({title,topic,tip,label,movement,ratings}){
  const cells=ratings.slice(0,5).reverse().map((r,i)=>`<span class="pg-mark pg-mark-${r}" aria-label="第 ${i+1} 次${r===2?"已做到":"想加強"}">${r===2?"✓":"練"}</span>`).join("");
  return `<article class="pg-skill">
    <h4>${title}　<small>${label}${movement?" · "+movement:""}</small></h4>
    <div class="pg-track" role="group" aria-label="${title}最近五次已填自評，由舊到新">${cells||'<small>在面試報告加入自評</small>'}</div>
    <p>${tip}</p><button class="path-text" data-pg-train="${topic}">練習${topics[topic]} →</button>
  </article>`;
}

export function renderProgress(root,ctx){
  const p=ctx.state.progress??=newProgress();
  const lookup=id=>catalogueRows.find(r=>identity(r)===id);
  const pick=i=>catalogueRows[i];
  const scores=()=>trends(p.history);
  const firstLesson=p.history[0]?.ref??p.stars[0];
  const last=firstLesson?fromRef(firstLesson).lesson:null;
  const pinned=ctx.rows.find(r=>r.index===ctx.index);
  let target=lookup(p.target)??pinned??pick(last?.course)??pick(ctx.store.records.keys().next().value)??ctx.rows[0];
  const view=ctx.visit.training??={};
  let tab=view.tab??"skills",lang=view.lang??last?.lang??"yue";
  const names={skills:"能力與練習",stars:"收藏題目",history:"練習紀錄",count:"面試倒數"};
  const $=q=>root.querySelector(q);
  const invitations=()=>[...ctx.store.records].filter(([,item])=>item.stage<4&&validDay(item.date)&&daysUntil(item.date)>=0)
    .sort((a,b)=>a[1].date.localeCompare(b[1].date));

  function options(rows){
    return rows.map(row=>`<option value="${row.index}" ${row.index===target.index?"selected":""}>${esc(courseLabel(row))}</option>`).join("");
  }
  function settings(){
    return `<label class="plan-field pg-search">找練習課程<input type="search" data-pg-filter placeholder="輸入課程編號、名稱或院校"></label>
      <small class="pg-search" data-pg-results role="status">使用中 · ${esc(courseLabel(target))}</small>
      <label class="plan-field">練習課程<select data-pg-course>${options(ctx.rows.includes(target)?ctx.rows:[target,...ctx.rows])}</select></label>
      <label class="plan-field">練習語言<select data-pg-lang>${Object.entries(languages).map(([id,title])=>`<option value="${id}" ${id===lang?"selected":""}>${title}</option>`).join("")}</select></label>`;
  }
  function skills(){
    const dimensions=scores();
    const first=[null,"intro","experience","study-plan","experience","scenario","scenario"][ctx.grade];
    if(first)dimensions.sort((a,b)=>Number(b.topic===first)-Number(a.topic===first));
    const focus=dimensions.filter(s=>s.latest===1);
    return `<section class="plan-card">
      <h3>${focus.length?"按最近自評，先練"+focus.map(s=>s.title).join("、"):"今日想練哪一項？"}</h3>
      ${ctx.grade?`<p class="plan-note">${["","由一件喜歡的小事練習介紹自己。","分享一次科目活動，講出自己的強項。","講清楚選科理由和後備打算。","從自我介紹或個人經歷開始，講出你做過的一步。","練習報讀動機，用實例回應學科情境。","先按面試倒數安排練習。完整面試後重答材料分析或小組討論。"][ctx.grade]}</p>`:""}
      <p>短練或完整面試後，在報告「保留今次練習」選擇自評，按「加入練習紀錄」。</p>
      <div class="pg-settings">${settings()}</div>
      <p class="hint">每項顯示最近五次有填寫的自評，從左到右由舊到新。✓ 已做到，練 想加強。只比較本人填寫的結果，並無自動評分。</p>
      <div class="plan-grid">${[...focus,...dimensions.filter(a=>a.latest!==1)].map(chart).join("")}</div>
      <button class="back small" data-quick="${target.index}">其他短練主題</button>
    </section>`;
  }
  function stars(){
    return `<h3>收藏題目 · ${p.stars.length} / ${maxStars}</h3>
      <p>在練習報告展開「收藏主題，稍後重練」，可保留首輪題目。追問會隨新回答改變。</p>
      <div class="plan-grid">${p.stars.map((id,i)=>{
        const lesson=restore(id);
        return `<article class="plan-card">
          ${lesson?`<small>${esc(courseLabel(pick(lesson.course)))}</small>
          <h4>${topics[lesson.short.topic]} · ${languages[lesson.lang]}${lesson.chained?" · 連環追問":""}${lesson.timeLimit?" · "+lesson.timeLimit+" 秒":""}</h4>
          <p>${esc(lesson.short.prompt)}</p>
          <button class="outline small" data-pg-repeat="${i}">重練這題</button>`:"<p>題庫已更新，請重新選題。</p>"}
          <button class="back small plan-remove" data-pg-remove="${i}">移除收藏</button></article>`;
      }).join("")||'<button class="outline small" data-pg-tab="skills">先選一項練習</button>'}</div>`;
  }
  function history(){
    return `<h3>練習紀錄 · ${p.history.length} / ${maxPractice}</h3>
      ${p.history.length?`<p>只保留最近 ${maxPractice} 次，由新至舊。首輪答題數包括選擇題。</p>`:""}
      <div class="plan-list">${p.history.map((h,i)=>{
        const {lesson}=fromRef(h.ref);
        const notes=h.ratings.map((n,k)=>n?abilities[k][0]+(n===1?"想加強":"已做到"):"").filter(Boolean);
        return `<article class="plan-card">
          <small>${h.day} · ${h.short?"短練 · "+topics[lesson.short.topic]:"完整面試"}${lesson.chained?" · 連環追問":""} · ${languages[lesson.lang]}</small>
          <h4>${esc(courseLabel(pick(lesson.course)))}</h4>
          <p>已回答 ${h.count} / ${h.total} 題　${notes.join("、")||"未自評"}</p>
          <button class="outline small" data-pg-again="${i}">再練${topics[lesson.short.topic]}</button>
          <button class="back small plan-remove" data-pg-delete="${i}">刪除紀錄</button></article>`;
      }).join("")||'<p class="plan-note">在練習報告按「加入練習紀錄」。</p>'}</div>`;
  }
  function schedule(){
    const today=hongKongDay(),dates=invitations(),days=upcomingTasks(p.date,today);
    return `<section class="plan-card">
      <h3>我的面試 · ${countdown(p.date,today)}</h3>
      <p>按香港日期倒數。每次準備一個面試，請依個人通知填寫日期。</p>
      ${dates.length?`<details open><summary>沿用我的清單已填日期</summary>
        ${dates.map(([i,it])=>`<p><button class="path-text" data-pg-import="${i}">${it.date} · ${esc(courseLabel(pick(i)))}</button></p>`).join("")}
        <small>會帶入課程及日期，不會修改原有清單。改期後請再帶入。</small></details>`:""}
      <div class="pg-settings">${settings()}</div>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-pg-date value="${p.date}"></label>
      <p class="hint">轉換課程會重設日期及清單，改期會重排每日任務。</p>
      ${days.length?`<h4>每日任務 · 由今日起顯示最多七日</h4>
      ${days.map(({day,left,task,topic},i)=>`<div class="pg-task">
        <small>${day} · ${i===0?"今日　":""}${left===0?"面試日":"面試前 "+left+" 日"}</small>
        <p>${task}</p>${i===0?`<label><input type="checkbox" data-pg-done="${day}" ${p.days.includes(day)?"checked":""}> 完成今日任務</label>`:""}
        ${left?`<button class="path-text" data-pg-train="${topic}">練習${topics[topic]} →</button>`:""}
      </div>`).join("")}`:`<p class="plan-note">${p.date?"面試日期已過，請確認下一個面試的日期。":"填寫面試日期後，這裡會顯示每日任務。"}</p>`}
      <h4>面試前準備 <span data-pg-ready>${p.checked.length} / ${preparation.length}</span></h4>
      <div class="plan-check">${preparation.map((task,i)=>`<label><input type="checkbox" data-pg-check="${i}" ${p.checked.includes(i)?"checked":""}>${task}</label>`).join("")}</div>
      <button class="back small" data-pg-refresh>重新核對今日日期</button>
    </section>`;
  }
  function draw(message="",focus){
    root.innerHTML=`<section class="pg-body">
      <div class="plan-overview"><div><h3>面試訓練</h3>
        <p>已記錄 ${p.history.length} 次　收藏 ${p.stars.length} 題</p></div>
        <button data-pg-tab="count">面試倒數 · ${countdown(p.date)}</button></div>
      <div class="plan-row pg-tabs">${Object.entries(names).map(([key,title])=>`<button class="outline small" data-pg-tab="${key}" aria-pressed="${key===tab}">${title}</button>`).join("")}</div>
      <p role="status" class="plan-feedback" data-pg-status>${esc(message)}</p>
      ${{skills,history,stars,count:schedule}[tab]()}
      <p class="hint">只記錄練習資料及自評，不保存答案及錄音。${ctx.store.shared?"共用裝置交機時清除。":ctx.applying?"進度只留在本分頁。":"要保留進度，請到生涯檔案儲存。"}</p>
      ${ctx.store.shared?'<button class="outline small" data-pg-handover>清除資料並交機</button>':ctx.applying?"":'<button class="outline small" data-pg-portfolio>前往生涯檔案</button>'}
      <button class="back small plan-remove" data-pg-clear>清除面試訓練資料</button>
    </section>`;
    const filter=$("[data-pg-filter]");
    if(filter&&view.query){filter.value=view.query;filterCourses(filter.value);}
    if(focus)$(focus)?.focus({preventScroll:true});
  }
  function changeTarget(row,day,rowChanged=row!==target){
    if(!row)return;
    const datesChanged=p.date!==day;
    if(rowChanged&&(p.date||p.checked.length)&&!confirm("轉換練習課程會重設原有面試日期、每日任務及準備清單。繼續？"))return;
    if(!rowChanged&&datesChanged&&p.days.length&&!confirm("改期會清除已完成的每日任務。繼續？"))return;
    if(rowChanged)p.checked=[];
    if(rowChanged||datesChanged)p.days=[];
    target=row;p.target=identity(row);p.date=day;
  }
  function start(lesson){
    if(!lesson){$("[data-pg-status]").textContent="未能載入這一題，請重新選擇課程。";return;}
    ctx.startLesson(lesson);
  }
  root.onclick=e=>{
    const button=e.target.closest("button");if(!button)return;
    const d=button.dataset;
    if(d.pgTab){
      view.tab=tab=d.pgTab;draw("",`.pg-tabs [data-pg-tab="${tab}"]`);
      $(".pg-tabs").scrollIntoView({block:"nearest"});return;
    }
    if(d.pgPortfolio!==undefined)return ctx.openPortfolio();
    if(d.pgHandover!==undefined&&ctx.store.shared)return ctx.handover();
    if(d.pgTrain)return start(prepareLesson({course:target.index,topic:d.pgTrain,lang,round:0,set:"base-0",seconds:0}));
    if(d.pgRepeat!==undefined)return start(restore(p.stars[Number(d.pgRepeat)]));
    if(d.pgAgain!==undefined)return start(restore(p.history[Number(d.pgAgain)].ref));
    if(d.pgDelete!==undefined&&confirm("刪除這次練習紀錄和自評？")){
      p.history.splice(Number(d.pgDelete),1);draw("已刪除紀錄。");return;
    }
    if(d.pgRemove!==undefined){p.stars.splice(Number(d.pgRemove),1);draw("已取消收藏。");return;}
    if(d.pgImport!==undefined){
      const i=Number(d.pgImport),item=invitations().find(([j])=>i===j);
      if(item)changeTarget(pick(i),item[1].date);
      draw();return;
    }
    if(d.pgRefresh!==undefined){draw("已按香港日期更新。");return;}
    if(d.pgClear!==undefined&&confirm("清除此分頁的練習紀錄、自評、收藏、倒數和準備清單？已儲存的生涯檔案請另行管理。")){
      Object.assign(p,newProgress());target=ctx.rows[0];view.lang=lang="yue";view.tab=tab="skills";delete view.query;draw("已清除本分頁的面試訓練資料。");
    }
  };
  function filterCourses(value){
    view.query=value;
    const q=value.trim().normalize("NFKC").toLowerCase();
    const query=parseCatalogueQuery(value);
    const rows=ctx.rows.filter(row=>matchesQuery(row,query) ||
      (!queryIssue(query)&&!query.terms.some(term=>term.negative)&&courseLabel(row).normalize("NFKC").toLowerCase().includes(q)));
    const rank=exactFirst(query);
    if(rank)rows.sort(rank);
    $("[data-pg-course]").innerHTML=(rows.includes(target)?"":'<option value="" disabled selected>請選擇課程</option>')+options(rows);
    $("[data-pg-results]").textContent=(queryIssue(query)||groupQueryNote(query))+rows.length+" 個結果，選擇後才更新。使用中 · "+courseLabel(target);
  }
  root.oninput=e=>{
    if(e.target.hasAttribute("data-pg-filter"))filterCourses(e.target.value);
  };
  root.onchange=e=>{
    const {dataset:d,value,checked}=e.target;
    if(d.pgLang!==undefined)view.lang=lang=value;
    if(d.pgCourse!==undefined){
      if(value!==String(target.index))changeTarget(pick(Number(value)),"");
      draw("","[data-pg-course]");return;
    }
    if(d.pgDate!==undefined){
      if(value&&!validDay(value)){draw("請重新填寫有效日期。");return;}
      changeTarget(target,value);draw("","[data-pg-date]");return;
    }
    if(d.pgCheck!==undefined){
      p.target=identity(target);
      const i=Number(d.pgCheck);
      p.checked=checked?[...new Set([...p.checked,i])]:p.checked.filter(k=>i!==k);
      $("[data-pg-ready]").textContent=p.checked.length+" / "+preparation.length;
    }
    if(d.pgDone){
      if(d.pgDone!==hongKongDay())return draw("日期已變，請核對今日任務。");
      p.days=checked?[...new Set([...p.days,d.pgDone])].slice(-90):p.days.filter(day=>day!==d.pgDone);
    }
  };
  draw();
}
