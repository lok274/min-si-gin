import {catalogueRows} from "./course-library.js";
import {referenceFor} from "./junior-reference.js";
import {juniorOptions} from "./junior-subjects.js";
import {subjectNames} from "./junior-plan.js";
import {escapeHTML as esc} from "./interview-view.js";
import {connections} from "./fair-work.js";
import {events} from "./fair-game.js";
import {button} from "./fair-boards.js";
import {icon} from "./fair-art.js";

// Cards follow a pupil's stated interests, never the number of moves, cash,
// stamps or the success of a programme match. No advice is inferred.
export function interests(g){
  if(!g.favorite||g.favorite==="我仲未知道")return [];
  if(g.grade===1)return g.log[["設計海報","揀地點","寫指令"].indexOf(g.favorite)]?.ids??[];
  if(g.grade===2)return g.favorite==="兩樣都想試"?["bafs","tourism"]:
    g.favorite==="小店長"?["bafs","econ"]:["tourism","ict"];
  return Object.keys(events).filter(k=>events[k][0]===g.favorite);
}
export function connectionsFor(g,n){
  if(g.grade===2&&(n===1||n===2&&g.branch==="rush"))return ["tourism","ict"];
  if(g.grade===3&&n===1)return ["tourism",...g.log[n].ids];
  return g.log[n].ids;
}
// In exploration mode a card leads to an activity, never to a subject or programme.
export function bridges(ids,label="想試吓邊份工作？",saved=null){
  const keys=[...new Set(ids)].filter(id=>Object.hasOwn(connections,id));
  if(!keys.length)return "";
  return `<div class="cf-bridges">${label?`<h4>${label}</h4>`:""}<div class="cf-paths">
    ${keys.map(id=>{
      const [job,symbol,activity]=connections[id];
      if(saved)return button("connect",`${icon(symbol)}<span>${activity}${saved.has(id)?"<small>✓ 想再試</small>":""}</span><span aria-hidden="true">→</span>`,id);
      return button("connect",`${icon(symbol)}<span><b>${job}</b><small>${subjectNames[id]}</small></span><span aria-hidden="true">→</span>`,id);
    }).join("")}</div></div>`;
}

const title=text=>`<h3 tabindex="-1" data-cf-title>${text}</h3>`;
export function activityList(saved){
  return `<div class="cf-discovery">${title("今日想試咩？")}
    ${bridges(Object.keys(connections).filter(id=>saved.has(id)),"我想再試",saved)}
    ${bridges(Object.keys(connections).filter(id=>!saved.has(id)),saved.size?"其他活動":"",saved)}
  </div>`;
}
export function activityCard(topic,saved,choosing=false){
  const [,symbol,activity,,tryIt]=connections[topic];
  const selected=saved.has(topic);
  const mark=button("interest",selected?"✓ 想再試":"想再試",topic,selected);
  return `<div class="cf-directory cf-discovery">
    <div class="cf-work-title">${icon(symbol)}${title(activity)}</div>
    <p class="cf-news">${tryIt}</p>
    ${choosing?`<h4>相關科目 · ${subjectNames[topic]}</h4><p>${esc(juniorOptions[topic].learn)}</p>
      <div class="cf-options">
        ${button("pickSubject","查看"+subjectNames[topic]+"選科卡 →",topic,null,'class="cf-main"')}
        ${mark}
      </div>`:mark}
  </div>`;
}
export function careerCard(topic){
  const [job,symbol,action,example,tryIt]=connections[topic];
  const subject=subjectNames[topic];
  return `<div class="cf-directory cf-discovery">
    <div class="cf-work-title">${icon(symbol)}<div><span>由「${action}」出發</span>${title(job)}</div></div>
    <h4>工作時會點做？</h4><p>${example}</p>
    <h4>相關科目 · ${subject}</h4><p>${esc(juniorOptions[topic].learn)}</p>
    <p class="cf-news">自己試吓　${tryIt}</p>
    <p class="cf-note">入行未必一定要讀呢科。遊戲唔會判斷你適唔適合。</p>
    <div class="cf-options">${button("sample","試換一科，睇課程要求 →",topic,null,'class="cf-main"')}
    ${button("read","了解"+subject,topic)}</div>
    <div class="cf-actions">${button("back","← 返回活動")}</div></div>`;
}

export function sampleChoices(topic){
  const fixed=topic==="econ"?"art":"econ";
  return {fixed,options:[...new Set([topic,"art","bio","ict","geog","chem"])].filter(id=>id!==fixed)};
}
// Source and matching are the very same 2027/28 examples used in the
// read-only junior tool. Do not reuse its mutable plans or assume grades.
export function exampleRows(topic,choice,rows=catalogueRows){
  const {fixed,options}=sampleChoices(topic);
  if(!options.includes(choice))return [];
  const code=connections[topic][5];
  const examples=[code,["JS1205","JS8011","JS8702"].includes(code)?"JS3569":"JS8011"];
  return examples.flatMap(id=>{
    const row=rows.find(r=>r.code===id&&r.year==="2027/28"&&!r.intake&&!r.archived);
    const result=referenceFor(row,[fixed,choice]);
    if(!result)return [];
    const label=result.status==="open"?"不指定科目":result.status==="covered"?"有指定科目，例子已包括":
      result.status==="missing"?"例子未包括所需科目":"另有條件要核實";
    return [{row,result,label}];
  });
}
export function exampleScreen(topic,choice){
  const {fixed,options}=sampleChoices(topic);
  const examples=exampleRows(topic,choice);
  return `<div class="cf-directory cf-sample">
    ${title("換一科，結果點變？")}
    <p>保留「${subjectNames[fixed]}」，試換另一科。唔會改你嘅選科表。</p>
    <div class="cf-options" role="group" aria-label="換另一科">${options.map(id=>
      button("elective",subjectNames[id],id,choice===id)).join("")}</div>
    <p class="cf-response" data-cf-feedback>${subjectNames[fixed]} ＋ ${subjectNames[choice]}。${examples.map(({row,label})=>row.code+" "+label+"。").join("")}</p>
    <p class="cf-note">2027/28 聯招課程例子，只對照選修科。未計成績、必修科或面試，不能判斷入學資格。報讀時要再查當年要求。</p>
    <div class="cf-examples">${examples.map(({row,result,label})=>`<section>
      <b>${label}</b><h4>${esc(row.institution)} · ${row.code}</h4>
      <p>${esc(row.title)}</p><p>${esc(result.requirement)}</p>
      <a href="${esc(result.url)}" target="_blank" rel="noopener noreferrer">聯招官網 · ${row.code}（另開分頁）↗</a>
    </section>`).join("")}</div>
    ${examples.length<2?"<p>部分課程暫時未有可核對嘅例子，請查看選科工具嘅最新資料。</p>":""}
    <div class="cf-actions">${button("career","← 返回工作介紹")}${button("back","返回活動")}</div>
  </div>`;
}
