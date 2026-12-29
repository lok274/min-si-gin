// The selected audience is a view preference for this visit only.
export const audiences={
  start:{grade:1,label:"中一",title:"我喜歡做甚麼？",detail:"先試一個活動。",
    actions:[["試做科目活動","junior"]],first:["junior","role","portfolio"]},
  explore:{grade:2,label:"中二",title:"哪種學習方式適合我？",detail:"揀兩科，看看你喜歡哪種活動。",
    actions:[["比較科目活動","junior"]],first:["junior","role","match","portfolio"]},
  choose:{grade:3,label:"中三",title:"高中怎樣選科？",detail:"先揀想讀的科目，再檢查有沒有撞堂。",
    actions:[["揀高中選修科","junior"]],first:["junior","match","path","role","portfolio"]},
  senior:{grade:4,label:"中四",title:"我想做甚麼工作？",detail:"輸入一個職業，看看每天要做甚麼。",
    actions:[["探索職業","role"]],first:["role","match","path","portfolio","progress"]},
  plan:{grade:5,label:"中五",title:"我可以報讀哪些課程？",detail:"先填一科預計成績。",
    actions:[["用 DSE 成績配對","dse"]],first:["dse","match","list","path","portfolio","progress"]},
  apply:{grade:6,label:"中六",title:"我想練習面試",detail:"輸入課程名稱或編號。",
    actions:[["揀課程練面試","catalogue"]],first:["list","updates","progress","dse","path","match"]},
  teacher:{label:"教師",title:"為全班準備活動",detail:"分享校本選科表或同一條練習題。",
    actions:[["編排校本選科","school"],["建立同題練習","teacher"]],first:["junior","progress","match"]}
};
export function toolOrder(keys,audience){
  const first=audiences[audience]?.first??[];
  return [...new Set([...first,...keys])];
}

// A recommended tool has one button, whether it is featured or in the grid.
export function homeTools(audience,keys,chip){
  const selection=audiences[audience];
  const actions=selection?.actions??[];
  const remaining=toolOrder(keys,audience).filter(key=>!actions.some(([,tab])=>tab===key));
  const feature=selection?`<div data-suggestion>
    <div><h2>${selection.title}</h2><p>${selection.detail}</p></div>
    <div class="entry-actions">${actions.map(([label,tab])=>
      `<button type="button" data-entry-action="${tab}" ${keys.includes(tab)?`data-planner="${tab}"`:""}>${label} <span aria-hidden="true">→</span></button>`).join("")}</div></div>`:"";
  return feature+`<button type="button" data-task-menu aria-haspopup="dialog">今日你想做咩？<span>按任務開始 →</span></button>
  <details class="other-tools">
    <summary>${selection?"其他升學工具":"直接選擇升學工具"}</summary>
    <div class="planner-nav home-grid">${remaining.map(chip).join("")}</div>
  </details>`;
}
export function entryGuide(audience){
  return `<div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(audiences).map(([id,{label}])=>`<button type="button" data-audience="${id}" aria-pressed="${id===audience}"><span aria-hidden="true" class="grade-tick"></span>${label}</button>`).join("")}
    </div>`;
}

// An interest link should never silently drop a student's existing filters.
export function suggestAreas(previous,areas){
  if(!previous || (!previous.job&&!previous.year&&!previous.level&&
      !previous.skills.length&&!previous.styles.length&&!previous.areas.length)){
    return {areas:[...areas],skills:[],styles:[],job:"",year:"",level:"",limit:6,show:true};
  }
  return {...previous,pendingAreas:[...areas],show:true};
}

export function applyAreas(previous,action){
  const {pendingAreas,...rest}=previous;
  if(!pendingAreas||action==="keep")return rest;
  if(action==="new")return suggestAreas(null,pendingAreas);
  return {...rest,areas:[...new Set([...rest.areas,...pendingAreas])],show:true,limit:6};
}
