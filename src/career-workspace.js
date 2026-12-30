import {escapeHTML as esc} from "./interview-view.js";
import {directoryFor,occupationDetails} from "./occupation.js";
import {occupationField} from "./occupation-fields.js";
import {payFor} from "./occupation-pay.js";
import {renderOccupation,workingHours,payPanel} from "./occupation-view.js";
import {fieldActivity} from "./route-guide.js";
import {guideFocus} from "./student-help.js";
import {careerTabs,newCareerPlan,transferTask} from "./career-plan.js";
import {renderCareerPlan} from "./career-worksheet.js";
import "./career-workspace.css";

const interests=["幫助別人","畫畫","整遊戲","做實驗","做運動","煮嘢食","做生意"];
const topics=`<h3>你喜歡做甚麼？</h3>
  <div class="career-topics">${[...interests,"我仲未知道"].map((name,i)=>
    `<button class="outline small" data-career-topic="${i<interests.length?name:""}">${name}</button>`).join("")}</div>`;

const samples=["遊戲設計師","註冊護士（普通科）","廚師"];
const summary=(d)=>`<span class="plan-tag">${esc(d.field.name)}</span>
  <strong>${esc(d.role.title)}</strong><span>${esc(d.role.task)}</span>`;

function examples(detail){
  return `<section data-career-examples><h3 tabindex="-1">先看一個工作例子</h3>
    <div class="career-examples">${samples.map(t=>`<button data-career-view="${t}">${summary(detail(t))}
      <span class="career-go">看看工作內容 →</span></button>`).join("")}</div></section>`;
}

const planButton=title=>`<button class="outline small" data-occ-goal="${esc(title)}">加入生涯規劃</button>`;
function workplace(d,peers){
  const {role,field,english}=d;
  const title=esc(role.title);
  const pay=payFor(role.title);
  return `<article data-occ-detail="${title}" class="plan-list">
    <section class="plan-card career-role">
      <span class="plan-tag">${esc(field.name)}</span>
      ${role.gated?'<span class="plan-tag">另需核對資格</span>':""}
      <h3 tabindex="-1">${title} <small lang="en">${esc(english)}</small></h3>
      <p><b>日常工作例子</b>　${esc(role.task)}</p>
      <div class="student-help" data-next-steps="occupation">
        <button class="cta small" data-occ-steps data-occ-task>試做工作任務</button>
        <button class="outline small" data-career-add="${title}">加入比較</button>
        ${planButton(role.title)}
      </div>
      <details><summary>工作環境、特質和工時</summary>
        <p><b>工作環境</b>　${esc(field.setting)}</p>
        <p><b>常用特質</b>　${esc(field.traits)}</p>
        ${workingHours(role.title,field.name)}
      </details>
      <details><summary data-occ-entry>入職資格與發展</summary>
        <p data-occ-qualification><b>入職前核對</b>　${esc(field.entry)}</p>
        <p><b>發展方向</b>　${esc(field.progress)}</p>
        <p><b>想一想</b>　${esc(field.question)}</p>
      </details>
      <details><summary>${pay?"薪酬參考及來源":"怎樣查薪酬？"}</summary>${payPanel(pay,role.title)}</details>
    </section>
    <section class="plan-card career-trial" data-occ-route data-occ-activity tabindex="-1">
      <h4>試做任務 · ${title}</h4><p>${esc(fieldActivity(field.name))}</p>
      <button class="outline small" data-career-task="${title}">把任務放入計劃</button>
      <details><summary>工作上會遇到甚麼難題？</summary>${esc(field.challenge)}</details>
    </section>
    ${peers.length?`<section><h4>同一範疇的其他工作</h4><div class="student-help">
      ${peers.map(t=>`<button class="outline small" data-career-view="${esc(t)}">${esc(t)}</button>`).join("")}
    </div></section>`:""}
  </article>`;
}

function comparison(pair,detail,expand){
  const [a,b]=pair.map(detail);
  const remove=title=>`<button class="back small" data-career-remove="${esc(title)}">移除${esc(title)}</button>`;
  if(!b)return `<div class="plan-note"><b>已選一個職業，再揀一個比較。</b>
    <div class="student-help">${remove(a.role.title)}<button class="outline small" data-career-find>再找一個</button></div></div>`;
  const line=(name,read)=>`<div class="career-line"><h4>${name}</h4>
    ${[a,b].map(d=>`<div><b>${esc(d.role.title)}</b>${esc(read(d))}</div>`).join("")}</div>`;
  const sharedField=a.field===b.field;
  const fieldLine=(name,read)=>sharedField?
    `<div class="career-common"><h4>${name}</h4>${esc(read(a))}</div>`:line(name,read);
  return `<details class="plan-card career-compare" ${expand?"open":""}>
    <summary>比較職業 · ${esc(pair.join("、"))}</summary>
    ${line("日常工作",d=>d.role.task)}
    ${sharedField?`<p class="plan-note">以下是「${esc(a.field.name)}」範疇的共同參考，實際要求按職位而異。</p>`:""}
    ${fieldLine("工作環境",d=>d.field.setting)}
    ${fieldLine("常用特質",d=>d.field.traits)}
    ${fieldLine("入職前核對",d=>d.field.entry)}
    ${fieldLine("可以試甚麼？",d=>fieldActivity(d.field.name))}
    <p>哪種工作更合你的興趣和生活習慣？</p>
    <div class="career-line">${pair.map(t=>`<div><button class="outline small" data-career-view="${esc(t)}">查看${esc(t)}</button>
      ${remove(t)}</div>`).join("")}</div>
    <button class="back small" data-career-clear>清空比較</button>
  </details>`;
}

function explore(root,ctx){
  const {state}=ctx;
  const pair=state.pair??=[];
  const directory=directoryFor(ctx.rows);
  const titles=[...directory.roles.keys()];
  const detail=t=>occupationDetails(directory.roles.get(t)[0],t);
  const get=s=>root.querySelector(s);
  const withPay=()=>get("#occupation-with-pay").checked;
  function updatePair(expand=false){
    const panel=get("[data-career-pair]");
    panel.hidden=!pair.length;
    panel.innerHTML=pair.length?comparison(pair,detail,expand):"";
    const button=get("[data-career-add]");
    if(button){
      const on=pair.includes(button.dataset.careerAdd);
      button.textContent=on?"移出比較":pair.length===2?"換入比較":"加入比較";
      button.setAttribute("aria-pressed",String(on));
    }
    get("[data-career-swap]")?.remove();
  }
  const explorer={directory,topics,draw(out,title){
    const query=get("#occupation-query").value.trim();
    for(const b of root.querySelectorAll("[data-career-topic]")){
      if(b.dataset.careerTopic)b.setAttribute("aria-pressed",String(b.dataset.careerTopic===query));
    }
    if(title){
      const info=detail(title);
      const paid=withPay();
      const peers=titles.filter(t=>t!==title&&occupationField(t)===info.field&&(!paid||payFor(t))).slice(0,4);
      out.innerHTML=workplace(info,peers);
    }else out.innerHTML=query||withPay()?"":examples(detail);
    updatePair();
  }};
  renderOccupation(root,ctx,explorer);
  if(state.lookup){
    const title=state.lookup;
    delete state.lookup;
    explorer.browse(title,directory.roles.has(title));
  }
  function changePair(){
    updatePair(true);
    const target=get("[data-career-pair] summary")||get("[data-career-find]")||get("#occupation-query");
    guideFocus(target);
  }
  root.onclick=e=>{
    const button=e.target.closest("button");
    if(!button)return;
    const d=button.dataset;
    if(d.careerTopic!==undefined)return explorer.browse(d.careerTopic,false,!!d.careerTopic&&withPay());
    if(d.careerView)return explorer.browse(d.careerView,true,withPay()&&!!payFor(d.careerView));
    if(d.occTask!==undefined)return guideFocus(get("[data-occ-activity]"));
    if(d.careerFind!==undefined){
      get("#occupation-query").select();
      return guideFocus(get("#occupation-query"));
    }
    const job=d.occGoal||d.careerTask;
    if(job){
      const action=d.careerTask?fieldActivity(occupationField(job).name):"";
      if(transferTask(state.plan,job,action,message=>confirm(message)))ctx.open("portfolio");
      return;
    }
    if(d.careerClear!==undefined){pair.length=0;return changePair();}
    if(d.careerReplace!==undefined){
      pair[Number(d.careerReplace)]=get("[data-career-add]").dataset.careerAdd;
      return changePair();
    }
    if(d.careerCancel!==undefined){
      get("[data-career-swap]").remove();
      return guideFocus(get("[data-career-add]"));
    }
    const title=d.careerRemove||d.careerAdd;
    if(!title)return;
    if(pair.includes(title))pair.splice(pair.indexOf(title),1);
    else if(pair.length<2)pair.push(title);
    else{
      get("[data-career-swap]")?.remove();
      button.parentElement.insertAdjacentHTML("afterend",`<div class="student-help" data-career-swap><b>想換走哪一個？</b>
        ${pair.map((t,i)=>`<button class="outline small" data-career-replace="${i}">${esc(t)}</button>`).join("")}
        <button class="back small" data-career-cancel>取消</button></div>`);
      return guideFocus(get("[data-career-replace]"));
    }
    changePair();
  };
}

export function renderCareer(root,ctx){
  ctx.state.plan??=newCareerPlan();
  root.innerHTML=`<div class="career-tabs" role="group" aria-label="中四活動">
    ${Object.entries(careerTabs).map(([key,title])=>`<button data-career-tab="${key}" ${key===ctx.tab?'aria-current="page"':""}>${title}</button>`).join("")}
  </div>
  <div class="career-panel"></div>
  ${ctx.shared?'<div class="plan-row"><button class="outline small" data-career-end>清除並交機</button></div>':""}`;
  for(const tab of root.querySelectorAll("[data-career-tab]"))tab.onclick=()=>{
    if(tab.dataset.careerTab===ctx.tab)root.closest("dialog").scrollTop=0;
    else ctx.open(tab.dataset.careerTab);
  };
  const end=root.querySelector("[data-career-end]");
  if(end)end.onclick=ctx.handover;
  const panel=root.querySelector(".career-panel");
  if(ctx.tab==="role")explore(panel,ctx);
  else renderCareerPlan(panel,ctx);
}
