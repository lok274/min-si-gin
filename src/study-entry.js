export const audiences={
  start:["中一、二","哪種活動令你最投入？","由一個小任務開始，看看各科日常會做甚麼。","試做科目活動","junior","探索職業","role"],
  choose:["中三","試排首選和後備","對照學校選科表，再看看轉科會影響哪些升學方向。","開始選科","junior","探索大專課程","match"],
  senior:["中四、五","從目標職業找升學路線","了解工作內容和入行要求，再用預計成績試配課程。","找職業方向","role","試算成績","dse"],
  apply:["中六","準備申請與面試","核對課程安排，按面試日期安排練習。","揀課程練習","catalogue","查看院校更新","updates"],
  teacher:["教師","為全班準備活動","分享選科欄或同題練習，學生用共用模式開啟。","編排校本選科","school","建立同題練習","teacher"]
};
export function suggestion(audience){
  const [,title,detail,action,tab,more,other]=audiences[audience];
  return `<div><h2>${title}</h2><p>${detail}</p></div>
    <div class="entry-actions"><button type="button" data-entry-action="${tab}">${action} →</button>
      <button type="button" data-entry-action="${other}">${more}</button></div>`;
}
export function entryGuide(audience){
  return `<section class="entry-guide" aria-label="按年級開始">
    <div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(audiences).map(([id,[label]])=>`<button type="button" data-audience="${id}" aria-pressed="${id===audience}">${label}</button>`).join("")}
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
