// The selected audience is a view preference for this visit only.
export const audiences={
  start:{grade:1,label:"中一",title:"找出你喜歡做的事",detail:"試一個小活動，想想哪一步最有趣。暫時不用決定將來做甚麼。",
    actions:[["試做科目活動","junior"],["記下興趣與強項","portfolio"]],first:["junior","role","portfolio"]},
  explore:{grade:2,label:"中二",title:"同一種興趣，兩種學習方式",detail:"揀兩科各試一個活動，再看看哪些職業會用到你喜歡的技巧。",
    actions:[["比較科目活動","junior"],["探索相關職業","role"]],first:["junior","role","match","portfolio"]},
  choose:{grade:3,label:"中三",title:"排出首選和後備組合",detail:"對照本屆校本選科表，檢查欄次衝突，再看看兩個組合保留了哪些升學方向。",
    actions:[["開始選科","junior"],["探索大專課程","match"]],first:["junior","match","path","role","portfolio"]},
  senior:{grade:4,label:"中四",title:"從選修科找未來方向",detail:"看看工作中會用到哪些課堂技巧，再記下一次你親自參與的經歷。",
    actions:[["找職業方向","role"],["了解升學路線","path"]],first:["role","match","path","portfolio","progress"]},
  plan:{grade:5,label:"中五",title:"比較成績與升學選擇",detail:"用預計成績試配課程，比較學士、副學士和高級文憑，再訂下一科的學習目標。",
    actions:[["試配 DSE 成績","dse"],["比較升學路線","path"]],first:["dse","match","list","path","portfolio","progress"]},
  apply:{grade:6,label:"中六",title:"核對申請，準備面試",detail:"先看清單和院校更新，按個人通知核對日期、語言及形式，再選課程實戰。",
    actions:[["揀課程練習","catalogue"],["查看院校更新","updates"]],first:["list","updates","progress","dse","path","match"]},
  teacher:{label:"教師",title:"為全班準備活動",detail:"分享選科欄或同題練習，學生用共用模式開啟。",
    actions:[["編排校本選科","school"],["建立同題練習","teacher"]],first:["junior","progress","match"]}
};
const general={title:"今天想從哪裏開始？",detail:"選擇年級可調整建議和練習重點。你也可以直接使用下方工具。",
  actions:[["探索興趣與科目","junior"],["揀課程練習","catalogue"]]};
export function toolOrder(keys,audience){
  const first=audiences[audience]?.first??[];
  return [...new Set([...first,...keys])];
}
export function suggestion(audience){
  const {title,detail,actions}=audiences[audience]??general;
  return `<div><h2>${title}</h2><p>${detail}</p></div>
    <div class="entry-actions">${actions.map(([label,tab],i)=>`<button type="button" data-entry-action="${tab}">${label}${i?"":" →"}</button>`).join("")}</div>`;
}
export function entryGuide(audience){
  return `<section class="entry-guide" aria-label="按年級開始">
    <div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(audiences).map(([id,{label}])=>`<button type="button" data-audience="${id}" aria-pressed="${id===audience}">${label}</button>`).join("")}
    </div><div data-suggestion aria-live="polite">${suggestion(audience)}</div>
  </section>`;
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
