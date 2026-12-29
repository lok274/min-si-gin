import {readPhrase,negativeHint} from "./interest-words.js";
import { kinds, formats } from "./interview-review.js";
import { catalogueRows, catalogueSearch } from "./course-library.js";
import { inYear } from "./programmes.js";

export const searchYears = [...new Set(catalogueRows.map(row => row.year).filter(Boolean))].sort().reverse();

// A school and its continuing education colleges have separate admissions.
const schoolNames = [
  ["香港大學", "港大", "hku", "university of hong kong", "the university of hong kong"],
  ["香港中文大學", "中大", "中文大學", "cuhk", "chinese university of hong kong", "the chinese university of hong kong"],
  ["香港理工大學", "理大", "理工大學", "polyu", "poly u", "hong kong polytechnic university", "the hong kong polytechnic university"],
  ["香港科技大學", "科大", "科技大學", "hkust", "ust", "hong kong university of science and technology", "the hong kong university of science and technology"],
  ["香港城市大學", "城大", "城市大學", "cityu", "cityuhk", "city university of hong kong"],
  ["香港教育大學", "教大", "教育大學", "eduhk", "education university of hong kong", "the education university of hong kong"],
  ["香港浸會大學", "浸大", "浸會大學", "hkbu", "bu", "hong kong baptist university"],
  ["嶺南大學", "嶺大", "嶺南", "lu", "lingnan", "lingnan university"],
  ["香港都會大學", "都大", "都會大學", "hkmu", "hong kong metropolitan university"],
  ["香港恒生大學", "恒大", "恆大", "恒生大學", "恆生大學", "香港恆生大學", "hsuhk", "hang seng university of hong kong", "the hang seng university of hong kong"],
  ["香港樹仁大學", "樹仁", "樹仁大學", "hksyu", "hong kong shue yan university"],
  ["聖方濟各大學", "聖方濟各", "sfu", "saint francis university"],
  ["東華學院", "東華", "twc", "tung wah college"],
  ["香港珠海學院", "珠海學院", "珠海", "hkchc"],
  ["香港高等教育科技學院", "thei"],
  ["香港演藝學院", "演藝學院", "hkapa"],
  ["香港伍倫貢學院", "伍倫貢", "uowchk", "uow college hong kong"],
  ["職業訓練局（VTC）", "職業訓練局", "職訓局", "vtc"],
  ["理大香港專上學院（HKCC）", "理大香港專上學院", "香港專上學院", "理大專上學院", "hkcc", "polyu hkcc"],
  ["香港理工大學專業進修學院", "理大專業進修學院", "speed", "polyu speed"],
  ["香港大學附屬學院", "港大附屬學院", "hku space cc", "hku space community college", "hkuspace cc"],
  ["香港大學專業進修學院", "港大專業進修學院", "hku space", "hkuspace"],
  ["香港大學專業進修學院保良局何鴻燊社區書院", "hpshcc", "保良局何鴻燊社區書院"],
  ["香港中文大學專業進修學院", "中大專業進修學院", "cuscs"],
  ["香港都會大學李嘉誠專業進修學院", "李嘉誠專業進修學院", "lipace", "hkmu lipace"],
  ["香港浸會大學國際學院", "浸大國際學院", "cie", "hkbu cie"],
  ["香港浸會大學持續教育學院", "浸大持續教育學院", "hkbu sce"],
  ["嶺南大學持續進修學院", "嶺大持續進修學院", "lingnan life"]
];

const schools = new Map(catalogueRows.map(({institution}) => [catalogueSearch(institution),institution]));
for (const [name, ...aliases] of schoolNames) {
  for (const alias of aliases) schools.set(alias, name);
}
// VTC's existing records are grouped at provider level, not by member campus.
// A member-name search can find that group, but must not imply that every
// matching programme is delivered by the named member.
const vtcMembers=new Set(["ive","香港專業教育學院","專業教育學院","hong kong institute of vocational education",
  "hkdi","香港知專設計學院","知專設計學院","hong kong design institute"]);
for(const member of vtcMembers)schools.set(member,"職業訓練局（VTC）");
const maxWords = Math.max(...Array.from(schools.keys(), name => name.split(" ").length));
const chineseNames = [...schools.keys()].filter(name => /^[\p{Script=Han}]+$/u.test(name)).sort((a,b) => b.length - a.length);
const codeKeys=new Map();
const compactCode=code=>code.toLowerCase().replace(/[\s-]/g,"");
for(const {code} of catalogueRows)if(code)codeKeys.set(compactCode(code),code.toLowerCase());
// Only join split identifiers that exist in the catalogue. Keep JS years
// inside course codes separate from intake-year filters.
function normalizeCodes(text){
  // Keep punctuation in course titles and codes. Only split a recognised
  // provider from the following term (including full-width input after NFKC).
  return text.replace(/(?<=[a-z\d])[‐‑‒–—−](?=[a-z\d])/giu,"-")
    .replace(/(^|\s)([\p{L}]+)\s*(?:[:‐‑‒–—−-]\s*|\(([^()]+)\))/gu,(part,space,name,inner)=>
      schools.has(name.toLowerCase()) ? space+name+" "+(inner?inner+" ":"") : part)
    .replace(/\b(?:[a-z]{2,5}[ -]*\d{1,6}(?:[ -]?[a-z])?|\d[a-z]\d{3}[ -]*[a-z]{2,3})\b/gi,
    part=>codeKeys.get(compactCode(part))??part);
}
export function exactFirst(query){
  const codes=new Set(query.terms.map(term=>term.text).filter(t=>t&&codeKeys.get(compactCode(t))===t));
  if(!codes.size)return null;
  return (a,b)=>Number(codes.has(b.code?.toLowerCase()))-Number(codes.has(a.code?.toLowerCase()));
}
const funding = new Map([
  ["ugc","ugc"], ["教資會","ugc"], ["教資會資助","ugc"], ["ugc-funded","ugc"],
  ["sssdp","sssdp"], ["指定專業","sssdp"], ["指定專業/界別課程資助計劃","sssdp"],
  ["一般自資","self"], ["自資","self"], ["self-financing","self"], ["其他公帑資助","public"]
]);

// These are the admissions entries, independent of the practice mode.
export const interviewFilters = {...kinds,...formats};
const interviews = new Map([
  ...Object.entries(interviewFilters).map(([key,label]) => [catalogueSearch(label),key]),
  ["試演","audition"], ["試音","audition"], ["體能","physical"], ["體測","physical"],
  ["資料有差異","conflict"], ["資料不一致","conflict"], ["免面試","none"],
  ["小組面試","group"], ["小組討論","group"], ["無面試","none"], ["不用面試","none"], ["毋須面試","none"],
  ["邀請面試","invited"], ["面試待核實","unknown"], ["group-interview","group"]
]);
export function matchesInterview(row, value) {
  return !value || row.schedule.kind===value || row.schedule.tags.includes(value);
}

function parseTerms(text) {
  // Split on script boundaries before resolving multi-word institutions.
  // HKU SPACE CC護理 should still match the college, never its parent.
  const words = text.replace(/([a-z0-9])(?=\p{Script=Han})|(\p{Script=Han})(?=[a-z])/gu,"$& ")
    .replace(/\bgroup interview\b/g,"group-interview")
    .replace(/\bgroup discussion\b/g,"小組討論")
    .split(" ").filter(Boolean);
  const terms = [];
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    for (let length = Math.min(maxWords,words.length-i); length > 1; length--) {
      const phrase = words.slice(i,i+length).join(" ");
      if (!schools.has(phrase)) continue;
      word = phrase;
      i += length - 1;
      break;
    }
    // A Chinese institution can follow the subject as well as precede it.
    const suffix=chineseNames.find(name=>word.length>name.length && word.endsWith(name));
    if(suffix && !schools.has(word)){
      terms.push({school:schools.get(suffix),...(vtcMembers.has(suffix)?{group:true}:{})});
      word=word.slice(0,-suffix.length);
    }
    const school = schools.has(word) ? word : chineseNames.find(name => word.startsWith(name));
    if (school) {
      terms.push({school:schools.get(school),...(vtcMembers.has(school)?{group:true}:{})});
      word = word.slice(school.length);
    }
    if (!word) continue;
    if (funding.has(word)) terms.push({funding:funding.get(word)});
    else if (word === "首志願須面試") terms.push({label:word});
    else if (interviews.has(word)) terms.push({interview:interviews.get(word)});
    else if (["不收新生","已合併","已更名"].includes(word)) terms.push({change:word});
    else if (word === "練習小組討論") terms.push({practice:"group"});
    else if (word === "醫科") terms.push({alias:"醫科",title:"內外全科"});
    else if (word === "社工") terms.push({alias:"社工",title:"社會工作"});
    // Short codes may precede digits (IT114105). Avoid hits inside unrelated
    // English words such as "creative" for IVE or "training" for AI.
    else if (word === "ai") terms.push({pattern:/\bai\b|人工智能|artificial intelligence/});
    else if (/^[a-z]{2,3}$/.test(word)&&word!=="hd") terms.push({pattern:new RegExp("\\b" + word + "(?=\\b|\\d)")});
    else terms.push({text:word});
  }
  if(!terms.some(term=>term.school))return terms.map(term=>term.text==="hd"?{pattern:/\bhd(?=\b|\d)/}:term);
  // "VTC 課程", "職訓局課程" and "VTC courses" mean the provider's
  // catalogue, not only titles that literally contain the redundant suffix.
  for(const term of terms){
    if(term.text && /^\p{Script=Han}+課程$/u.test(term.text) && !["高級文憑課程","副學士課程"].includes(term.text))
      term.text=term.text.slice(0,-2);
  }
  return terms.filter(term=>!["課程","programme","programmes","course","courses"].includes(term.text))
    .map(term=>["hd","高級文憑課程"].includes(term.text)?{level:"高級文憑"}:term.text==="副學士課程"?{level:"副學士"}:term);
}

// Split a spoken school/subject boundary only when the provider is known.
// Retain ordinary structures (including codes and multi-word college names).
const providers=[...schools.keys()].sort((a,b)=>b.length-a.length);
function courseTerms(value) {
  const phrase=readPhrase(value);
  if(phrase.negative)return [{negative:true}];
  let text=phrase.text;
  const at=text.replace(/^(?:喺|去|入|在)\s*/u,"");
  const school=providers.find(name=>at.startsWith(name)&&!/[a-z]/u.test(at[name.length]??""));
  let subject=text;
  if(school){
    const rest=at.slice(school.length).trim();
    subject=rest.replace(/^(?:有冇|有無|有咩|有乜|嘅|既|的|報讀|想讀|讀|學(?!士))\s*/u,"");
    if(/^有[冇無]/u.test(rest))subject=subject.replace(/(?:可以|可以畀我)?讀$/u,"").trim();
    text=school+" "+subject;
  }
  // Preserve all explicit constraints when pairing an activity with a school.
  const content=subject.replace(/(?:嘅|的)?(?:相關)?課程$/u,"").trim();
  const parsed=readPhrase(content);
  // Keep the existing title alias and message for a plain 社工 search.
  const plainSocialWork=!phrase.spoken&&!parsed.spoken&&content==="社工";
  const direction=parsed.activity??(plainSocialWork?null:parsed.job);
  if(direction){
    const filter={interest:direction.label,career:!!parsed.job,coursePattern:direction.courses};
    return school?[...parseTerms(school),filter]:[filter];
  }
  text=text.replace(/(?:唔使|唔駛|唔洗|毋須|不用)面試(?:嘅|的)?(?:課程)?/gu," 免面試 ");
  if(phrase.spoken||school)text=text.replace(/(?:嘅|的)課程$/u,"");
  return parseTerms(catalogueSearch(text));
}

export function parseCatalogueQuery(value) {
  const years = new Set();
  const normalized = normalizeCodes(value.normalize("NFKC"))
    .replace(/收生異動|已停收|不收新生|停收|已合併|已更名/g, term => {
      years.add("changes");
      return term === "收生異動" ? " " : " " + (term === "已停收" || term === "停收" ? "不收新生" : term) + " ";
    })
    .replace(/\bjs[ -]+(?=\d{4}\b)/gi,"JS")
    .replace(/\b([a-z]+)(?=20\d{2}\b)/gi,(word)=>schools.has(word.toLowerCase())||funding.has(word.toLowerCase())?word+" ":word);
  const withoutYear = normalized.replace(
    /學年待核實|(?<![a-z0-9])((?:20)?\d{2})\s*[/–-]\s*((?:20)?\d{2})(?![a-z0-9])(?:\s*學年)?|(?<![a-z0-9])(20\d{2})(?![a-z0-9])(?:\s*學年)?/gi,
    (raw,start,end,single) => {
      if (single) years.add(single + "/" + String(Number(single) + 1).slice(-2));
      else if (start) years.add((start.length === 2 ? "20" : "") + start + "/" + end.slice(-2));
      else years.add("unknown");
      return " ";
    }).trim().replace(/\s+/g," ");
  const [year = ""] = years;
  const unsupported = [...years].some(y => y !== "unknown" && y !== "changes" && !searchYears.includes(y));
  const terms=courseTerms(withoutYear);
  return {year,years:[...years],unsupported,withoutYear,terms};
}

export function matchesQuery(row, query) {
  if (query.unsupported || query.years.length > 1 || (query.year && !inYear(row,query.year))) return false;
  return query.terms.every(term => {
    if (term.negative) return false;
    if (term.coursePattern) return term.coursePattern.test(row.title.replace(/社會工作[）)]?除外/g,""));
    if (term.label) return row.schedule.label === term.label;
    if (term.change) return row.intake?.label.includes(term.change) ?? false;
    if (term.school) return row.institution === term.school;
    if (term.level) return row.level === term.level;
    if (term.funding) return row.fundingInfo.type === term.funding;
    if (term.interview) return matchesInterview(row,term.interview);
    if (term.practice === "group") return true;
    // A programme may only mention social work as an excluded major.
    if (term.title) return row.title.includes(term.title) && !/社會工作[）)]?除外/.test(row.title);
    if (term.pattern) return term.pattern.test(row.searchText);
    return row.searchText.includes(term.text);
  });
}

export function groupQueryNote(query){
  if(query.terms.some(term=>term.negative))return negativeHint;
  const notes=[];
  const direction=query.terms.find(term=>term.interest);
  if(direction)notes.push((direction.career?"按職業方向":"按興趣")+"「"+direction.interest+"」搜尋相關課程名稱，請再核對課程內容和入職資格。");
  if(query.terms.some(term=>term.group))
    notes.push("現有名錄以 VTC 為開辦機構整理。IVE、HKDI 等成員院校未逐項分拆。實際開辦院校及校舍須查官方課程頁。");
  return notes.join(" ");
}

export function queryIssue(query,year=""){
  if(query.unsupported)return "名錄未收錄搜尋中的學年，請核對學年或移除學年字眼。";
  if(query.years.length>1)return "每次只可搜尋一個學年，請保留一個學年。";
  if(year&&query.year&&query.year!==year)return "搜尋中的學年與已選學年不一致，請調整搜尋或學年篩選。";
  return "";
}

export function groupSearch(text,practice) {
  const choice = practice ? "練習小組討論" : "小組面試";
  return text.normalize("NFKC").replace(/練習小組討論|設小組面試|小組面試|小組討論|\bgroup[ -]+(?:discussion|interview)\b/gi,choice);
}

// Keep the most compatible criteria after a change of year. Tie-break in key order.
export function compatibleFilters(rows, filters, year) {
  const keys = ["funding","institution","subject","level","interview"].filter(key => filters[key]);
  if (!keys.length) return {};
  let kept = [], best = -1;
  for (const row of rows) {
    if (!inYear(row,year)) continue;
    const matches = keys.filter(key => {
      const value = filters[key];
      if (key === "subject") return value === "area:" + row.area || value === "subject:" + row.subject;
      if (key === "interview") return matchesInterview(row,value);
      return (key === "funding" ? row.fundingInfo.type : row[key]) === value;
    });
    const score = matches.length * (2 ** keys.length) + keys.reduce((n,key) => n*2 + Number(matches.includes(key)),0);
    if (score > best) { best = score; kept = matches; }
    if (kept.length === keys.length) break;
  }
  return Object.fromEntries(keys.map(key => [key,kept.includes(key) ? filters[key] : ""]));
}
