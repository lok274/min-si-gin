import { interviewVariants,catalogueRows } from "./course-library.js";
import { practiceSlots,standardQuestions,practiceQuestionLanguage } from "./practice-plan.js";
import { groupPractice } from "./group-practice.js";
import {baseTopic,interviewTurns} from "./interview-turns.js";

export {baseTopic};
export function nextRound(last) {
  return [0,1,2].includes(last) ? (last+1)%3 : 0;
}

export function canChangeContext(key) {
  return ["evidence","collaboration","scenario","course-case"].includes(baseTopic(key));
}

// Start in a separate map so a cancellation, draft or changed follow-up never rewrites the original report.
export function beginRetry(state,key,changed=false,previous,random=Math.random) {
  const topic=baseTopic(key);
  if (state.retry || !practiceSlots.includes(topic) || !state.answers.has(topic)) return false;
  if (changed && !canChangeContext(topic)) return false;
  const saved = {answers:state.answers,index:state.index,groupTask:state.groupTask,draw:state.draw,round:state.round};
  // An ordinary short retry has one turn. Keep the whole conversation for a
  // chained retry, deriving each new probe from the new answers only.
  const keys=state.short ? (state.chained?state.short.keys:[topic]) : standardQuestions.filter(k=>baseTopic(k)===topic);
  const answers=new Map(state.answers);
  for (const k of interviewTurns(state.short?.keys??keys,new Map(),state.chained))answers.delete(k);
  const retry={topic,keys,saved,changed};
  if (changed) {
    const row=catalogueRows[state.course];
    const first=state.round ?? 0;
    const rounds=[nextRound(first),nextRound(nextRound(first))];
    state.round=rounds.find(n=>n!==previous?.round);
    const variants=interviewVariants(state.course,state.lang,state.round);
    const old=state.draw[topic];
    const lang=practiceQuestionLanguage(state.lang,topic)==="en" ? "en" : "zh";
    const fresh=variants.filter(v=>v.questions[topic][lang]!==old.questions[topic][lang]);
    const pool=fresh.filter(v=>v.questions[topic][lang]!==previous?.entries[0].rawPrompt);
    const options=pool.length ? pool : fresh.length ? fresh : variants.filter(v=>v.id!==old.id);
    const variant=options[Math.floor(random()*options.length)];
    state.draw={...state.draw,[topic]:variant};
    if(topic==="collaboration" && state.groupTask)
      state.groupTask=groupPractice(row.area,state.answers.get(topic).language,state.round);
  }
  Object.assign(state,{answers,retry,index:0});
  return true;
}

export function endRetry(state,commit=true) {
  if (!state.retry) return;
  const {topic,saved,keys,changed}=state.retry;
  const entries=interviewTurns(keys,state.answers,state.chained).map(k=>state.answers.get(k)).filter(Boolean);
  const result=commit && entries.some(item=>item.mode!=="skip") ? {
    topic,changed,entries,round:state.round,checks:[false,false],note:"",
    context:(topic==="collaboration" && state.groupTask) || state.draw[topic].questions[topic],
  } : undefined;
  Object.assign(state,saved,{retry:null});
  return result;
}

export function twoChecks(key) {
  return ({
    intro:["我有講一個個人特點","我有用例子說明這個特點"],
    motive:["我有提到一項課程內容","我有解釋這項內容與自己的關係"],
    experience:["我有講自己做過或觀察到的事","我有交代結果或反思"],
    "study-plan":["我有講具體的學習目標","我有講如何檢查進度"],
    scenario:["我有指出情境限制","我有提出可行的做法和理由"],
    "course-case":["我有用學科知識回應","我有說明如何核實結果"],
    practical:["我有按次序講解","我有照顧聽眾的需要"],
    evidence:["我有引用數字或具體觀察","我有交代判斷的限制"],
    collaboration:["我有回應他人意見","我有提出下一步行動"],
    closing:["我有清晰地提出問題","我有連結自己的學習需要"],
    "final-remarks":["我有簡潔地總結","我有補充自己的學習方向"],
  })[key];
}
