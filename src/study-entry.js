// The selected audience is a view preference for this visit only.
export const audiences={
  start:{grade:1,label:"中一",actions:[],first:[]},
  explore:{grade:2,label:"中二",actions:[],first:[]},
  choose:{grade:3,label:"中三",actions:[["探索興趣","activity"],["揀高中選修科","junior"]],first:["junior"]},
  senior:{grade:4,label:"中四",actions:[["職業探索","role"],["生涯規劃","portfolio"]],first:["role","portfolio"]},
  plan:{grade:5,label:"中五",actions:[["升學規劃","dse"],["課程探索","match"]],first:["dse","match"]},
  apply:{grade:6,label:"中六",actions:[["升學申請","list"],["面試實戰","catalogue"]],first:["list","catalogue"]},
  teacher:{label:"教師",title:"為全班準備活動",detail:"分享校本選科表或同一條練習題。",
    actions:[["編排校本選科","school"],["建立同題練習","teacher"]],first:["junior","progress","match"]}
};
export const interestsOnly=grade=>grade===1||grade===2;
const modes={1:"interests",2:"interests",3:"choice",4:"career",5:"study",6:"apply"};
export const homeMode=grade=>Number.isInteger(grade)?modes[grade]??"full":"full";
export const focusNames={interests:"興趣探索",choice:"選科與興趣探索",career:"職業探索與生涯規劃",study:"升學規劃與課程探索",apply:"升學申請與面試實戰"};

export function toolOrder(keys,audience){
  const first=audiences[audience]?.first??[];
  if(homeMode(audiences[audience]?.grade)!=="full")return first.filter(key=>keys.includes(key));
  return [...new Set([...first,...keys])];
}

const fairArt=new URL("./fair-campus.svg",import.meta.url).href;
const themes=["","發現自己","體驗不同工作","選擇自己的路"];
export const missionTitles=["","機械人尋寶","開一日小店","職業體驗街"];
export const missionTitle=(year,choosing)=>choosing&&year===3?"興趣體驗街":missionTitles[year];
export const missionLabel=game=>game?.mission?(game.mission.end?"重溫結局":"繼續任務"):"隨機任務";
function fairEntry({grade,label},game){
  return `<section class="fair-entry" aria-label="校園嘉年華">
    <div class="fair-welcome">
      <img src="${fairArt}" width="840" height="310" alt="">
      <div><span><span data-study-title>${label}</span> · ${themes[grade]}</span>
        <h1>校園嘉年華</h1><p>3 關 · 約 3–5 分鐘</p>
      </div>
    </div>
    <div class="fair-invites">
      <button type="button" data-fair-open="play" aria-haspopup="dialog"><span aria-hidden="true">▶</span> <span data-fair-label>${fairLabel(game)}</span></button>
      <button type="button" data-fair-open="book" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4"/><path d="M8 17h8"/></svg>探索護照</button>
    </div>
    <div class="fair-trip">
    <button type="button" class="fair-mission" data-fair-mission aria-haspopup="dialog">
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="#135048">
        <g transform="rotate(-12 16 16)"><rect x="4" y="4" width="24" height="24" rx="6" fill="#fffcdf" stroke="currentColor" stroke-width="2"/>
        <circle cx="10" cy="10" r="2.4"/><circle cx="16" cy="16" r="2.4"/><circle cx="22" cy="22" r="2.4"/></g>
      </svg><span data-mission-label>${missionLabel(game)}</span><strong>${missionTitles[grade]}</strong><span aria-hidden="true">→</span>
    </button>
    <button type="button" data-fair-explore aria-haspopup="dialog" aria-label="自由探索校園地圖、換造型和收藏">
      <svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
        <path d="M2 10l11-4 10 4 11-4v22l-11 4-10-4-11 4Z" fill="#fff9da"/>
        <path d="M13 6v22l10 4V10Z" fill="#9ce1c7"/><path d="M6 23l5-5 8 4 8-6" stroke-dasharray="3 2"/>
        <path d="M23 19Q10 4 23 2q13 2 0 17Z" fill="#ff9368"/><circle cx="23" cy="9" r="2" fill="white"/>
      </svg>自由探索
    </button></div>
    <button type="button" class="fair-interests" data-fair-open="interests" aria-haspopup="dialog">探索興趣 <span aria-hidden="true">→</span></button>
  </section>`;
}
export const fairLabel=game=>!game||game.onlyMission?"開始冒險":game.phase==="done"?"重溫冒險":"繼續冒險";

const doors={
  activity:[new URL("./choice-art.svg",import.meta.url).href,"試活動，比較兩科"],
  junior:[new URL("./choice-plan.svg",import.meta.url).href,"試排首選和後備"],
  role:[new URL("./career-search.svg",import.meta.url).href,"比較工作，試做任務"],
  portfolio:[new URL("./career-plan.svg",import.meta.url).href,"找強項，訂計劃"],
  dse:[new URL("./study-plan.svg",import.meta.url).href,"核對要求，訂目標"],
  match:[new URL("./study-search.svg",import.meta.url).href,"按興趣找課程"],
  list:[new URL("./apply-list.svg",import.meta.url).href,"跟進申請進度和限期"],
  catalogue:[new URL("./apply-practice.svg",import.meta.url).href,"按課程短練或模擬面試"]
};
function choiceEntry(selection){
  return `<section class="choice-entry">
    <h1><span data-study-title>${selection.label}</span>${selection.grade===3?"選科與興趣探索":`<span>${selection.actions[0][0]}</span><span>與${selection.actions[1][0]}</span>`}</h1>
    <div class="choice-doors">${selection.actions.map(([name,id])=>`
      <button type="button" data-entry-action="${id}" ${id==="activity"?"":`data-planner="${id}"`} aria-label="${name}" aria-describedby="choice-${id}" ${id==="catalogue"?"":'aria-haspopup="dialog"'}>
        <img src="${doors[id][0]}" width="300" height="158" alt="">
        <span><strong>${name}</strong><small id="choice-${id}">${doors[id][1]}</small></span>
        <span class="choice-arrow" aria-hidden="true">→</span>
      </button>`).join("")}
    </div>
  </section>`;
}

// A recommended tool has one button, whether it is featured or in the grid.
export function homeTools(audience,keys,chip,game){
  const selection=audiences[audience];
  if(interestsOnly(selection?.grade))return fairEntry(selection,game);
  if(homeMode(selection?.grade)!=="full")return choiceEntry(selection);
  const actions=selection?.actions??[];
  const remaining=toolOrder(keys,audience).filter(key=>!actions.some(([,tab])=>tab===key));
  const buttons=`<div class="entry-actions">${actions.map(([label,tab])=>
    `<button type="button" data-entry-action="${tab}" ${keys.includes(tab)?`data-planner="${tab}"`:""}>${label} <span aria-hidden="true">→</span></button>`).join("")}</div>`;
  const feature=selection?`<div data-suggestion>
    <div><h2>${selection.title}</h2><p>${selection.detail}</p></div>${buttons}</div>`:"";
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
