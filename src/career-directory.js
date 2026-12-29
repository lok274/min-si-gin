// This chunk is only requested when the learner opens career tools.
import { readPhrase } from "./interest-words.js";
import { healthProfile } from "./careers-health.js";
import { technicalProfile } from "./careers-technical.js";
import { societyProfile } from "./careers-society.js";
import { catalogueRows, catalogueSearch } from "./course-library.js";
import { prepareLesson } from "./short-practice.js";

const pathway = {
  "學士": "先從實習或畢業生職位了解入職條件。若目標工作需要專業認可或更深入的訓練，先核對認可課程及進修要求。",
  "副學士": "可比較相關學士高年級或銜接課程，也可先探索助理及支援職位。核對收生要求、認可學分和修讀年期，銜接並非自動。",
  "高級文憑": "可從相關技術、助理或見習職位起步，也可查閱學士高年級或銜接課程。先核對實習內容、學分豁免及專業認可。"
};
const cache = new Map();
const normal = word => catalogueSearch(word).replace(/[\s・·–—/-]+/gu," ").trim();
const form = word => normal(word).replaceAll(" ","");
const roleKeys = new WeakMap();
let titles;
export const englishTitle=role=>role.aliases.find(word=>/[A-Za-z]{3}/.test(word)&&!/[\u3400-\u9fff]/.test(word)) || role.title;

export function profileFor(index) {
  if (!Number.isInteger(index) || !catalogueRows[index]) return null;
  if (!cache.has(index)) {
    const row=catalogueRows[index];
    const data=healthProfile(row) || technicalProfile(row) || societyProfile(row);
    if (!data) return null;
    const sources=[...data.sources,
      ["教育局 · 職業資訊","https://lifeplanning.edb.gov.hk/tc/career/career-information/index.html"]];
    if (row.level!=="學士") sources.push(["自資專上教育資訊平台 · 畢業生升學與就業","https://www.cspe.edu.hk/tc/graduates/"]);
    cache.set(index,{...data, pathway:pathway[row.level],
      sources:sources.filter(([,url],i)=>sources.findIndex(s=>s[1]===url)===i)});
  }
  return cache.get(index);
}

// A multiword search must match one occupation. Never combine unrelated roles
// or return a course just because an employer was mentioned in a project task.
export function roleSearch(query) {
  const parsed=readPhrase(query);
  if(parsed.negative)return ()=>[];
  if(parsed.activity)return index=>profileFor(index)?.roles.filter(role=>parsed.activity.roles.test(role.title))??[];
  const phrase=normal(parsed.role??parsed.text);
  if (!phrase) return index=>query.trim()?[]:profileFor(index)?.roles??[];
  const tokens=phrase.split(" ");
  const exact=form(phrase);
  // Match an actual title before considering fragments, e.g. 獸醫 vs 獸醫助理.
  titles ??= new Set(catalogueRows.flatMap(r=>profileFor(r.index)?.roles.map(role=>form(role.title)) ?? []));
  const fullTitle=titles.has(exact);
  const matches=role=>{
    if(fullTitle)return form(role.title)===exact;
    if (!roleKeys.has(role)) {
      const names=[role.title,...role.aliases].map(normal);
      roleKeys.set(role,{names,forms:names.map(form),words:names.flatMap(n=>n.split(" "))});
    }
    const {names,forms,words}=roleKeys.get(role);
    // "Software Tester" + "QA Engineer" is not a match for "Software Engineer".
    if (tokens.length>1 && tokens.every(t=>/^[a-z0-9]+$/.test(t))) {
      return forms.includes(exact) || names.some(n=>tokens.every(t=>
        t.length<=3 ? n.split(" ").includes(t) : n.includes(t)));
    }
    return forms.includes(exact) || tokens.every(t=>
      /^[a-z0-9]{1,3}$/.test(t) ? words.includes(t) : names.some(n=>n.includes(t)));
  };
  return index=>profileFor(index)?.roles.filter(matches)??[];
}
export function matchRoles(index,query) {
  return roleSearch(query)(index);
}

export function occupationIndex(rows) {
  const names=new Map();
  for (const row of rows) {
    for (const role of profileFor(row.index)?.roles ?? []) {
      const item=names.get(role.title) ?? {title:role.title,areas:[],count:0};
      if (!item.areas.includes(row.area)) item.areas.push(row.area);
      item.count++;
      names.set(role.title,item);
    }
  }
  return [...names.values()].sort((a,b)=>a.title.localeCompare(b.title,"zh-HK"));
}

// Keep career prompts personal and separate from versioned classroom links.
// The interview engine can still ask a more specific follow-up on typed answers.
export function careerLesson(index,position,lang="yue") {
  const profile=profileFor(index);
  const role=profile?.roles[position];
  if (!Number.isInteger(position) || !role || !["yue","cmn","en"].includes(lang)) return null;
  const lesson=prepareLesson({course:index,topic:"motive",lang,round:0,set:"base-0",seconds:0});
  if(!lesson) return null;
  const english=englishTitle(role);
  const title=role.title;
  const zh=lang==="yue" ? `你對「${title}」邊一項工作最有興趣？點解你想讀呢個課程去準備？` :
    `你對「${title}」哪一項工作最感興趣？為甚麼你想選讀這個課程作準備？`;
  const next="從一項工作出發，講一個自己的例子，再說明想學的能力。";
  const ask=lang==="yue" ? "你會試做邊件小事，了解呢份工係咪適合自己？" : "你會怎樣用一個小行動，了解這份工作是否適合自己？";
  const variant=lesson.draw.motive;
  const main={zh,meaning:zh,en:`Which task interests you most in this role (${english})? How would this programme help you prepare for it?`,
    choices:[],clarification:[next,"Connect one task to a personal example and something you hope to learn."],
    answer:{zh:`我想了解「${title}」的日常工作，例如${role.task.replace(/[。！]$/u,"")}。我會先找一項相關的課程內容，說明自己想怎樣應用，並補上一次親身經歷。`,
      en:`I would pick one task in this role (${english}), explain when I first became interested in it, and identify a specific skill I want to practise on this programme.`,next}};
  const follow={zh:ask,meaning:ask,en:"What small step would you take to find out if this work suits you?",
    drillFollow:true,choices:[],clarification:["說一個自己能做的嘗試和判斷方法。","Describe an activity and what you would look for."],
    answer:{zh:`我想試以下活動。${profile.skill}完成後，我會記下最投入和最困難的一步，再向從業員了解實際情況。`,
      en:"I would try a small project, record which task I enjoyed and which was difficult, then ask someone in this field how they handle it.",
      next:"交代行動和判斷方法，毋須假設已經取得專業資格。"}};
  lesson.draw.motive={...variant,questions:{...variant.questions,motive:main,"motive-follow":follow}};
  lesson.short={...lesson.short,career:role,prompt:lang==="en"?main.en:zh};
  delete lesson.short.settings;
  return lesson;
}
