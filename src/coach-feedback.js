import {answerClues} from "./answer-clues.js";
import {baseTopic,turnLabel} from "./interview-turns.js";
import {isUncertain} from "./report-feedback.js";

// Each suggestion belongs to a task. The student can change the practice
// focus, even if the local patterns missed a detail or the answer was audio.
const goals={
  action:["個人行動","說清楚哪一步由你負責。只曾旁觀，也可以講自己看見的事。","當時需要＿＿，我負責＿＿。","We needed to ___. My part was to ___."],
  example:["生活例子","用一件看得見的小事說明自己的特點。","有一次＿＿，我主動＿＿。","One time, when ___, I ___."],
  quality:["個人特點","用一句話點出這件事反映的特點。","這件事讓我發現自己＿＿。","This showed me that I ___."],
  outcome:["具體結果","交代行動後有甚麼變化。沒有變化或未有紀錄也可以照說。","做完後，我留意到＿＿。","Afterwards, I noticed ___."],
  course:["報讀理由","把經歷連到一項查證過的課程內容，講清楚為何想學。","這次經歷讓我想學＿＿，因為＿＿。","That experience made me want to study ___ because ___."],
  reflection:["反思","說出下次會改哪一步，以及原因。","下次我會改為＿＿，因為＿＿。","Next time I would ___ because ___."],
  observe:["觀察","講出一個親眼看見的細節，分清觀察和推測。","我見到＿＿，但還要問清楚＿＿。","I saw ___, but I still need to find out ___."],
  learning:["學習目標","揀一項想學的具體技巧，再說它能解決甚麼問題。","我想學會＿＿，用來處理＿＿。","I want to learn ___ so that I can ___."],
  try:["嘗試方法","未做過也可以。用假設說明第一步，不用編造經歷。","如果有機會，我會先試＿＿。","If I had the opportunity, I would first try ___."],
  plan:["第一步","提出一個可以立即執行的動作，說明先處理甚麼。","我會先＿＿，再＿＿。","First I would ___. Then I would ___."],
  reason:["判斷理由","說明這項資料或限制，怎樣影響你的決定。","因為＿＿，所以我會優先＿＿。","Because ___, I would prioritise ___."],
  check:["核對方法","說出會查甚麼，怎樣判斷做法有沒有效。","我會比較＿＿，如果＿＿就會調整。","I would compare ___ and adjust if ___."],
  detail:["材料細節","引用資料 A 或 B 的一個數字或觀察，單選代號並未交代理由。","資料＿＿顯示＿＿，這影響了我對＿＿的判斷。","Record ___ shows ___, which affects my view of ___."],
  limit:["限制","指出現有資料還不能確定的一點。","目前只知道＿＿，還不能確定＿＿。","We know ___, but we cannot yet tell whether ___."],
  reply:["回應組員","先回應一位組員的具體意見，再提出自己的看法。","你剛才提到＿＿，我想補充＿＿。","You mentioned ___. I would add ___."],
  joint:["小組行動","用一句話提出全組可以一起試的做法。","不如我們先＿＿，再一起＿＿？","Could we first ___ and then ___ together?"],
  explain:["示範步驟","想像對方第一次接觸，直接用日常用語示範。","先看看＿＿，接着試試＿＿。","First look at ___. Now try ___."],
  listener:["確認理解","邀請對方試做一步，找出需要再解釋的位置。","可以試做＿＿，讓我看看哪一步要再示範嗎？","Could you try ___ so I can see which step to explain again?"],
  ask:["具體提問","有疑問才提問。可以問一項影響學習安排的細節。","請問學生在＿＿時，有甚麼機會＿＿？","What opportunities are there to ___ during ___?"],
  close:["禮貌收結","用一句話道謝。沒有補充也可以直接結束。","謝謝老師，我暫時沒有其他補充。","Thank you. I have nothing else to add at the moment."]
};

const byTopic={
  intro:["quality","example","course"],motive:["action","outcome","course"],experience:["action","outcome","reflection"],
  "study-plan":["learning","plan","check"],scenario:["plan","reason","check"],"course-case":["plan","limit","check"],
  practical:["explain","listener","check"],evidence:["detail","reason","limit"],collaboration:["reply","joint","check"],
  closing:["ask","reason","close"],"final-remarks":["quality","example","close"]
};
const alternatives={example:["action","observe"],try:["plan","intent"],explain:["plan"]};

// The advice stays in written Traditional Chinese. The practice sentence
// models what the student could actually say in this part of the interview.
const cantonese={
  action:"嗰陣要＿＿，我負責＿＿。",
  example:"有一次＿＿，我主動＿＿。",
  quality:"呢件事令我發現自己＿＿。",
  outcome:"做完之後，我留意到＿＿。",
  course:"呢次經歷令我想學＿＿，因為＿＿。",
  reflection:"下次我會改做＿＿，因為＿＿。",
  observe:"我見到＿＿，但係仲要問清楚＿＿。",
  learning:"我想學識＿＿，用嚟處理＿＿。",
  try:"如果有機會，我會先試＿＿。",
  plan:"我會先＿＿，跟住再＿＿。",
  reason:"因為＿＿，所以我會優先處理＿＿。",
  check:"我會比較＿＿，如果＿＿就會改做法。",
  detail:"資料＿＿提到＿＿，所以我覺得＿＿。",
  limit:"而家只知道＿＿，仲未肯定＿＿。",
  reply:"你頭先提到＿＿，我想補充＿＿。",
  joint:"不如我哋先＿＿，再一齊＿＿，好唔好？",
  explain:"先睇吓＿＿，跟住試吓＿＿。",
  listener:"可唔可以試做＿＿，等我睇吓邊一步要再示範？",
  ask:"請問同學喺＿＿嗰陣，有咩機會＿＿？",
  close:"多謝老師，我暫時冇其他補充。"
};

function analyse(entries){
  return entries.map(entry=>({entry,clues:answerClues(entry)}));
}
function find(turns,id){
  for(const {entry,clues} of turns){
    for(const key of alternatives[id]??[id]){
      if(clues[key])return {id,key:entry.key,quote:clues[key],language:entry.language};
    }
  }
}
function pathway(topic,turns){
  if(["experience","motive","intro"].includes(topic)&&!find(turns,"action")){
    if(find(turns,"observe"))return ["observe","try",topic==="motive"?"course":"reflection"];
    if(find(turns,"first"))return ["try","reason","learning"];
    if(topic==="experience"&&turns[0].clues.interest)return ["example","try","learning"];
    if(topic==="experience"&&find(turns.slice(0,1),"try"))return ["try","reason","check"];
  }
  return byTopic[topic];
}

export function focusLabel(id){return goals[id]?.[0];}
export function focusAdvice(id,language){
  const [,guide,zh,en]=goals[id];
  return {guide,frame:language==="en"?en:language==="zh-HK"?cantonese[id]:zh};
}

// Prefer a submitted answer a student can work on. Do not let a later
// unanswered topic hide the only attempt in an otherwise skipped interview.
export function initialTopic(entries,fallback){
  const candidates=["motive","experience","evidence","scenario","collaboration","intro",...Object.keys(byTopic)];
  const groups=new Map(candidates.map(topic=>[topic,entries.filter(e=>baseTopic(e.key)===topic)]));
  for(const test of [
    e=>e.mode==="type"&&!isUncertain(e),
    e=>e.mode==="mic",
    e=>e.mode==="type"||e.mode==="choice"
  ]){
    for(const [topic,list] of groups)if(list.some(test))return topic;
  }
  return baseTopic(fallback.key);
}

export function reviewTopic(entries,focus){
  const topic=baseTopic(entries[0].key);
  const turns=analyse(entries);
  const options=pathway(topic,turns);
  const hits=options.map(id=>find(turns,id));
  const later=hits.find(hit=>hit&&hit.key!==topic);
  const selected=options.includes(focus)?find(turns,focus):null;
  const highlight=selected??later??hits.find(Boolean);
  const clips=entries.filter(e=>e.mode==="mic"&&e.clip);
  const written=entries.find(e=>e.mode==="type"&&!isUncertain(e));
  const tried=entries.some(e=>!["pending","skip"].includes(e.mode));
  const target=options.includes(focus)?focus:later?.id??options.find((_,i)=>!hits[i])??options.at(-1);
  const move=highlight?.id===target&&highlight.key!==topic&&entries[0].mode==="type"&&!isUncertain(entries[0]);
  const prompt=move?"這個細節也能回答主題嗎？試把它放進第一句。":
    highlight&&target!==highlight.id?`試從這句出發，補充「${focusLabel(target)}」。`:
    highlight?"重答時，試用一句話說清楚這個細節。":
    clips.length?"先回聽，再選一個想改善的重點。":
    written?`重讀這句，試說清楚「${focusLabel(target)}」。`:
    entries.some(e=>e.mode==="choice")?"已選作答方向。試用自己的話講一個例子。":
    tried?"一時想不到，可以先請面試官解釋題目。":"可以先看句式，再用自己的話試答。";
  return {topic,options,target,highlight,clips,written,tried,prompt,move};
}

// Compare evidence from corresponding turns, not length or keyword counts.
// A changed context or a recording needs a different kind of comparison.
export function compareTopic(first,retry,focus){
  const current=retry.entries;
  const topic=retry.topic;
  const before=analyse(first),after=analyse(current);
  const original=reviewTopic(first);
  const id=original.options.includes(focus)?focus:original.target;
  const label=focusLabel(id);
  if(retry.changed)return {message:"情境已改變。先找出新條件，再看做法有沒有跟着調整。"};
  if(current.some(e=>e.mode==="mic")||first.some(e=>e.mode==="mic")){
    return {message:`有錄音的部分請自行回聽。對照兩次「${label}」的說法，哪一次較清楚？`};
  }
  if(current.length===first.length&&current.every((e,i)=>e.mode===first[i].mode&&e.text===first[i].text)){
    return {message:`兩次作答相同。試換個說法，講清楚「${label}」。`};
  }
  const a=find(before,id),b=find(after,id);
  if(a&&b){
    const message=a.key!==topic&&b.key===topic
      ? `第一次在${turnLabel(a.key)}提到「${label}」，今次在主答已經提到。`
      : a.quote===b.quote?"兩次都用了這句。試想想，面試官還需要知道哪個細節？"
      : `讀一次這兩句，哪一句更能說清楚「${label}」？`;
    return {message,highlight:b,previous:a.quote!==b.quote?a:null};
  }
  if(b)return {message:`今次${turnLabel(b.key)}有「${label}」的線索。這句有沒有說清楚你的意思？`,highlight:b};
  if(!current.some(e=>e.mode==="type"&&!isUncertain(e)))return {message:"試用自己的話說出一個具體細節，再和第一次對照。"};
  if(a)return {message:`這是第一次${turnLabel(a.key)}提及的細節。重答時有沒有用另一個說法交代？`,previous:a};
  return {message:`對照兩次「${label}」的說法，揀一句想保留的話。`};
}
