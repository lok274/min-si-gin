// These are examples of related work, never entry requirements or forecasts.
// Keep the titles aligned with the local occupational directory.
export const workExamples={
  bio:"生物醫學研究助理",chem:"化學師",phy:"機械工程師",ict:"遊戲程式員",
  econ:"經濟研究助理",bafs:"會計師",geog:"地理資訊系統分析員",chist:"中國歷史教師",
  history:"文物研究助理",clit:"編輯",elit:"翻譯員",design:"產品設計師",art:"平面設計師",
  music:"樂手",ethics:"輔導員",health:"註冊護士（普通科）",pe:"運動教練",living:"形象設計師",
  food:"營養師",tourism:"導遊",apl:"製作助理",lang:"傳譯員"
};

// Offer a second activity which uses a similar skill in a different setting.
export const relatedActivities={
  bio:"chem",chem:"bio",phy:"design",ict:"phy",econ:"bafs",bafs:"econ",
  geog:"tourism",chist:"history",history:"chist",clit:"elit",elit:"clit",
  design:"art",art:"design",music:"art",ethics:"health",health:"ethics",
  pe:"bio",living:"design",food:"chem",tourism:"geog",apl:"tourism",lang:"elit"
};

export function planSuggestions([first,backup],hasFirst,schoolOnly=false){
  if(!hasFirst)return {message:"先揀首選科目",steps:[0]};
  if(first.status!=="fit")return {message:first.message,steps:[1,0]};
  if(backup.status!=="fit")return {
    message:backup.status==="empty"?"首選已排好，試排一個後備組合":backup.message,
    steps:schoolOnly?[2]:[2,3]
  };
  if(schoolOnly)return {message:"兩個組合都排到，向老師確認開科和學額",steps:[4,2]};
  return {message:"兩個組合都排到，看看哪些課程指定選修科",steps:[3,2]};
}

// Compare only explicit choices. Preserve them across searches and refresh
// their results from the current grades, even if a filter now hides a course.
export function comparedCourses(indices,results){
  return [...new Set(indices)].map(i=>results.find(item=>item.row.index===i)).filter(Boolean).slice(0,2);
}
