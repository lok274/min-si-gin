import { createInterviewSession } from "./interview-session.js";
import { catalogueRows, interviewVariants } from "./course-library.js";
import { groupPractice } from "./group-practice.js";
import { practiceQuestionLanguage, practiceSlots, languages } from "./practice-plan.js";
import { timerLimits } from "./answer-timer.js";

export const topics = Object.freeze({
  intro:"自我介紹", motive:"報讀動機", evidence:"材料引用", collaboration:"小組回應",
  experience:"個人經歷", scenario:"學科情境", "course-case":"課程專題", practical:"即場實作",
  "study-plan":"學習計劃", closing:"學生反問", "final-remarks":"最後補充"
});
export const quickTopics = ["intro","motive","evidence","collaboration"];
export const sets = ["base-0","base-1","applied-0","applied-1","applied-2"];

// Short lessons include a second turn even for topics without a follow-up in a full interview.
// The other four topics retain their existing, answer-dependent questions.
const additional = {
  intro:[
    "如果請一位同學舉例介紹你，他會記得你做過哪件小事？",
    "What small action might a classmate remember when introducing you?",
    "同學可能記得我每次討論後都會確認分工。有一次我們因此發現兩個人正在做同一部分。",
    "A classmate might remember that I check everyone's tasks after each meeting. Once this helped us catch two people working on the same part.",
    "用一個旁人看得到的行動說明自己的特點。", "Use one visible action to illustrate a personal quality."
  ],
  collaboration:[
    "如果另一位考生仍然有保留，你會怎樣邀請對方補充，並和大家確認下一步？",
    "If a candidate is still unsure, what would you say to invite their view and agree on a next step?",
    "我會問「你最擔心哪個限制？」再邀請大家先試一個小步驟，約好一起檢查結果。",
    "I'd ask, ‘Which constraint concerns you most?’ Then I'd invite the group to try one small step and agree on when to check the result.",
    "示範一句邀請對方發言的說話，再說怎樣確認共識。", "Show how you would invite a view and confirm an agreement."
  ],
  practical:[
    "如果對方未能跟上其中一步，你會怎樣換個方式示範？",
    "If someone cannot follow a step, how would you demonstrate it differently?",
    "我會把那一步拆開，先慢做一次，再讓對方試做，找出需要再解釋的位置。",
    "I'd break the step down, demonstrate it slowly and let the learner try so I can see what needs explaining.",
    "指出一個可能的難點和一個檢查理解的方法。","Identify a possible difficulty and a way to check understanding."
  ],
  "course-case":[
    "如果只能核實一個假設，你會選哪一個？為甚麼？",
    "If you could check only one assumption, which would you choose and why?",
    "我會先查第一次觀察是否有代表性，用不同時段的同類記錄對照，因為一個例子未必反映整體。",
    "I'd check whether the first observation was typical by comparing similar records from other times. A single example may be unusual.",
    "說明哪個假設最影響結果，以及怎樣查證。","Explain which assumption matters most and how to check it."
  ],
  "study-plan":[
    "如果一星期後仍未有進展，你會帶甚麼資料去請教老師？",
    "If you are still stuck after a week, what would you show your teacher?",
    "我會帶兩次練習的記錄，標明改動和仍然出錯的一步，問老師可以如何核對。",
    "I'd bring two attempts and mark what I changed and where I still got stuck, then ask how to check that step.",
    "說明遇到甚麼困難，以及打算帶甚麼例子去求助。","Explain a difficulty and what example you would bring for guidance."
  ],
  closing:[
    "得知答案後，你會如何調整入學前的準備？",
    "How might the reply change your preparation before enrolment?",
    "如果得知第一份習作需要口頭匯報，我會每星期錄一次短講，回聽時檢查重點是否清楚。",
    "If I learnt that the first assignment involved presenting, I'd record a short talk each week and check whether my main point was clear.",
    "假設一個可能的回覆，再說一個準備行動。","Imagine a possible reply and name one action you could take."
  ],
  "final-remarks":[
    "用一句說話總結你最想面試官記得的特點和一個證明。",
    "Sum up in one sentence what you want us to remember, with one piece of evidence.",
    "我願意主動核對細節，上次專題我逐行比對資料，發現了兩項重複記錄。",
    "I check details carefully. In my last project I compared the rows and caught two duplicate records.",
    "用具體例子支持一項特點。","Support one quality with a concrete example."
  ]
};

function extraFollow(topic) {
  if (!additional[topic]) return null;
  const [zh,en,model,modelEn,next,tip] = additional[topic];
  return {zh,en,meaning:zh,drillFollow:true,choices:[],clarification:[next,tip],answer:{zh:model,en:modelEn,next}};
}

export function yearChoices(index) {
  const row = catalogueRows[index];
  // Use explicit series relationships only. Similar names are not proof of equivalence.
  return row.series ? catalogueRows.filter(r=>r.series===row.series) : [row];
}

export function prepareLesson({course,topic,lang,round,set,seconds}) {
  const row = catalogueRows[course];
  if (!Number.isInteger(course) || !row || !practiceSlots.includes(topic) || !Object.hasOwn(topics,topic)
      || !Object.hasOwn(languages,lang) || ![0,1,2].includes(round) || !sets.includes(set)
      || !(seconds === 0 || timerLimits.includes(seconds))) return null;
  const variant = interviewVariants(course,lang,round).find(v=>v.id===set);
  if (!variant) return null;
  const language = practiceQuestionLanguage(lang,topic);
  const original = variant.questions[topic];
  const groupTask = topic!=="collaboration" ? null :
    (original.activity?.kind==="group" ? original : groupPractice(row.area,language,round));
  const style = seconds ? "timed" : "standard";

  const settings = {course,topic,lang,round,set,seconds};
  const short = {settings,topic,keys:[topic,topic+"-follow"],follow:extraFollow(topic),language};
  const lesson={course,lang,round,style,timeLimit:seconds,short,groupTask,
    draw:Object.fromEntries(practiceSlots.map(key=>[key,variant]))};
  short.prompt=createInterviewSession(lesson).currentPrompt(topic);
  return lesson;
}

// A version and content checksum reject stale catalogue positions and changed handouts.
// This is a public exercise identifier, not a credential. Never serialise session data.
function lessonCode(lesson) {
  const {course,lang,round,topic,set,seconds} = lesson.short.settings;
  const row=catalogueRows[course];
  const item=lesson.groupTask ?? lesson.draw[topic].questions[topic];
  const year=row.year?.slice(0,4) ?? "u";
  const fields=["v1",course,year,topic,lang,round,set,seconds];
  const source=JSON.stringify([fields,row.institution,row.code,row.title,row.year,lesson.short.prompt,item.material,item.activity]);
  let n=0;
  for (let i=0;i<source.length;i++) n=(Math.imul(31,n)+source.charCodeAt(i))>>>0;
  return [...fields,n.toString(36)].join(".");
}

export function lessonUrl(lesson, address) {
  if (!lesson?.short?.settings || lesson.short.career) return null;
  const url=new URL(address);
  url.hash="";
  url.search="";
  url.username=url.password="";
  url.searchParams.set("shared","1");
  url.searchParams.set("lesson",lessonCode(lesson));
  return url.href;
}

export function readLesson(params) {
  const values=params.getAll("lesson");
  if (values.length!==1 || params.get("shared")!=="1" || params.getAll("shared").length!==1) return null;
  const code=values[0];
  if (code.length>100) return null;
  const [version,course,,topic,lang,round,set,seconds]=code.split(".");
  if (version!=="v1") return null;
  const lesson=prepareLesson({course:Number(course),topic,lang,round:Number(round),set,seconds:Number(seconds)});
  return lesson && lessonCode(lesson)===code ? lesson : null;
}
