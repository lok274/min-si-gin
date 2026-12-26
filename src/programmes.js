// Frozen source rows + annual subsidy lists. Never infer the current year from a provider's name.
import { snapshot } from "./programme-source.js";
import sources from "../data/sources.json" with { type: "json" };
import list26 from "../data/sssdp-2026.json" with { type: "json" };
import list27 from "../data/sssdp-2027.json" with { type: "json" };

const prior = "2026/27", current = "2027/28";
export const annexes = [
  {year:prior, entries:list26, url:"https://gia.info.gov.hk/general/202511/20/P2025112000183_520980_1_1763609982236.pdf"},
  {year:current, entries:list27, url:"https://gia.info.gov.hk/general/202611/19/P2026111900216_557666_1_1795062020867.pdf"},
];
export const catalogueCoverage = [...sources,...annexes.map(({year,entries,url}) => ({
  title:"教育局 · SSSDP 副學位（" + year + "）", detail:entries.length + " 個指定課程，按當年教育局附件列出。", url
}))];
const hkmu = "香港都會大學", lipace = "香港都會大學李嘉誠專業進修學院";
const college = "港專學院", school = "香港專業進修學校";
const civil = "土木工程及可持續發展高級文憑";
const food = "食物科學及食品安全高級文憑";
const plk = "香港大學專業進修學院保良局何鴻燊社區書院";
const transfer = new Set(["電腦學高級文憑（流動應用程式及遊戲開發）","創意設計及媒體高級文憑（數碼影像／視覺傳達）"]);
const normalize = text => text.normalize("NFKC").replace(/[\s\u200e]/gu,"");

function awardKey(institution,title) {
  if (institution === lipace) institution = hkmu;
  if (institution === hkmu && title === civil) title = "工程學高級文憑（土木工程）";
  if (institution === college && transfer.has(title)) institution = school;
  if (institution === plk && title === food) title = "食品科學及安全高級文憑";
  return institution + "·" + normalize(title);
}

// Key the duplicate exception by provider AND award. Preserve both source links.
export function assembleProgrammes(rows = snapshot, lists = annexes) {
  const awards = new Map();
  for (const {year,entries,url} of lists) {
    for (const [institution,title] of entries) {
      const key = awardKey(institution,title);
      if (!awards.has(key)) awards.set(key, {years:new Map(), sources:[]});
      const item = awards.get(key);
      if (item.years.has(year)) throw new Error("重複資助項目 " + year + " " + key);
      item.years.set(year,{institution,title,url,year});
    }
  }
  const out = [];
  for (const row of rows) {
    const match = row.level === "高級文憑" && awards.get(awardKey(row.institution,row.title));
    if (match) match.sources.push(row);
    else if (row.registry === "sssdpsd") throw new Error("資助清單欠缺此項 " + row.title);
    else out.push(row);
  }
  for (const [key,{years,sources:originals}] of awards) {
    const base = originals.find(r=>r.registry !== "sssdpsd") || originals[0];
    if (!base) throw new Error("找不到院校資料 " + key);
    if (originals.length > 1 && !(originals.length === 2 && base.institution === lipace &&
        originals.some(r=>r.institution === hkmu && r.registry === "sssdpsd"))) throw new Error("學額來源重疊 " + key);
    // Keep the original self-financed option for its own year (or unknown date).
    if (!years.has(prior)) out.push({...base, series:key, archived:true,
      fundingNote:"舊名錄列為一般自資。2027/28 獲列入 SSSDP，請切換學年查看。"});
    for (const {institution,title,year,url} of years.values()) {
      const notes = [];
      const isTransfer = institution === college && transfer.has(title);
      if (isTransfer) notes.push("教育局列明由香港專業進修學校轉至港專學院須獲評審批准。報讀前請向院校確認營辦機構。");
      if (title === civil) notes.push("原名工程學高級文憑（土木工程），2027/28 起改名。");
      if (title === food) notes.push("院校課程頁名稱為「食品科學及安全高級文憑」（HP819），教育局資助名單採用上方名稱。");
      if (base.institution === lipace) notes.push("教育局以香港都會大學（包括李嘉誠專業進修學院）合列，兩項來源只計一次。");
      if (year === prior && institution === college && title.includes("旅遊業管理")) notes.push("2026/27 名單所列改名及轉辦須獲評審批准。");
      if (base.year !== year) notes.push("已核對此學年資助清單，其他收生條件、年期及面試安排請向院校查詢。");
      const aliases = [...new Set([...originals.flatMap(r=>[r.institution,r.title]),...Array.from(years.values(),r=>r.title)])];
      if(title === food) aliases.push("HP819");
      const extraLinks = originals.filter(r=>r!==base).map(r=>["相關來源 · "+r.route,r.source]);
      out.push({
        ...base, institution, title, year, series:key, archived:year!==current, aliases, extraLinks,
        englishTitle:title===civil ? "Higher Diploma in Civil Engineering and Sustainable Development" : base.englishTitle,
        funding:"SSSDP", fundingSource:url, fundingNote:notes.join(" "),
        route:"SSSDP 副學位 · 向院校直接申請", sourceLabel:base.registry==="ipass" ? "iPASS 原記錄（"+base.year+"）" : "原課程資料",
        ...(base.year===year ? {} : {requirements:[], officialNote:null, duration:"", interview:null,history:null}),
      });
    }
  }
  return out;
}

export const officialProgrammeRecords = assembleProgrammes();
export const cohortLabel = row => row.year ? row.year + " 學年" : "學年待核實";
export function inYear(row,year) {
  if (year === "changes") return Boolean(row.intake);
  if (!year) return !row.archived && !row.intake;
  return year === "unknown" ? !row.year : row.year === year;
}

export function interviewStatus(text = "") {
  if (/「No」/i.test(text)) return "名錄列明無面試，僅供模擬練習";
  if (text.includes("所有申請人均須面試")) return "須面試";
  if (text.includes("小組面試") || text.includes("小組形式")) return "設小組面試";
  if (text.includes("個別情況")) return "個別情況安排面試";
  if (/按甄選邀請|選擇性|可獲邀/.test(text)) return "按甄選邀請面試";
  if (/有機會安排|可包括面試/.test(text)) return "或有面試或測試";
  return "面試安排待核實";
}
