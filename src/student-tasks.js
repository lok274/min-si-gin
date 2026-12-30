import {homeMode,interestsOnly} from "./study-entry.js";

// Routes depend only on the current choice. Never infer or save a pupil's grade.
const tasks=[
  ["activity","我仲未知道自己鍾意啲咩","試一個科目活動","M12 21V9m0 6C5 15 4 11 4 6c5 0 8 3 8 9Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"],
  ["subjects","我想知道高中應該揀咩科","揀首選，再核對欄次","M4 5h16v14H4zM4 10h16M10 10v9m5-9v9"],
  ["role","我想了解將來可以做咩工作","由興趣找職業","M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3"],
  ["match","我想知道有咩大專課程適合我","按興趣和強項探索","m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8"],
  ["dse","我想用預計 DSE 成績揀課程","先填一科也可以","M5 3h14v18H5zM9 7h6M9 12h1m4 0h1M9 16h1m4 0h1"],
  ["catalogue","我想練習面試","搜尋課程","M4 4h16v13h-9l-6 4v-4H3V4zM8 9h8m-8 4h5"],
  ["quick","我只有五分鐘時間","一條主題、一條追問","M9 2h6m-3 0v3m0 0a8 8 0 1 0 .1 0M12 9v4l3 2"],
  ["unsure","我唔知由邊度開始","跟提示行第一步","M12 2a10 10 0 1 0 .1 0M16 8l-3 5-5 3 3-5z"]
];
const starts={3:"subjects",4:"role",5:"dse",6:"catalogue"};
export function taskRoute(id,grade){
  if(interestsOnly(grade)||!tasks.some(([key])=>key===id))return null;
  const key=id==="unsure"?(starts[grade]??"activity"):id;
  if(grade===6)return ["dse","catalogue","quick"].includes(key)?{tab:key}:null;
  if(grade===5)return ["dse","match"].includes(key)?{tab:key}:null;
  if(grade===4)return key==="role"?{tab:key}:null;
  if(key==="activity")return {tab:"junior",mode:1};
  if(key==="subjects")return {tab:"junior",mode:3};
  if(grade===3)return null;
  return {tab:key};
}

export function taskMenu(grade){
  if(homeMode(grade)!=="full")return "";
  return `<div class="task-grid">${tasks.map(([id,title,detail,path])=>{
      const hint=id==="unsure"?"建議先試一個科目活動":detail;
      return `<button type="button" data-student-task="${id}">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
        <span>${title}<small>${hint}</small></span><span aria-hidden="true">›</span></button>`;
    }).join("")}</div>`;
}

export const guideButton=kind=>`<button type="button" class="path-text student-assist" data-help-guide="${kind}" aria-haspopup="dialog">教我點做</button>`;
