import { subjects } from "./dse.js";
import { jupasRule } from "./dse-rules.js";

// These programmes have additional checks in evaluateDse. A subject list
// alone cannot resolve them, even when all the ordinary slots are filled.
const conditions = {
  JS4238: "數學必修達第 3 或 4 級時，另須 M1 或 M2 達第 5 級。",
  JS4468: "數學必修通常須達第 5 級，第 4 級而其他科目成績良好者可獲個別考慮。",
  JS4502: "另須六科總分高於 40，至少四科達 5**。六科的計法須向中大確認。",
  JS4824: "中大與清華雙學位另有附加要求，請查閱學系網頁。",
  JS6365: "指定科與一般選修要求如何合併計算，須向港大確認。"
};

function names(slot) {
  return slot.split(" ").map(id => {
    if (id === "M") return "M1／M2";
    return id === "bafs" ? "「" + subjects[id] + "」" : subjects[id];
  }).join("、");
}

function describe({slots, allowM}) {
  const specified = slots.filter(slot => slot !== "*");
  const free = slots.length - specified.length;
  let text;
  if (!specified.length) {
    text = "沒有指定科目，任選 " + free + " 科認可選修。";
  } else if (specified.length === 2 && specified.every(slot => !slot.includes(" "))) {
    text = "須同時修讀" + specified.map(names).join("和") + "。";
  } else {
    const same = specified.every(slot => slot === specified[0]);
    const groups = same ? specified.slice(0, 1) : specified;
    text = groups.map(slot => slot.includes(" ")
      ? "從" + names(slot) + "中選 " + (same ? specified.length : 1) + " 科"
      : slot === "M" ? "必須選 M1 或 M2" : "必須選" + names(slot)).join("，並") + (free ? "，另選 " + free + " 科認可選修" : "") + "。";
  }
  const namedM = specified.some(slot => slot.split(" ").includes("M"));
  if (!allowM || (!namedM && !free)) return text + "這個組合不計 M1／M2。";
  if (!namedM && specified.length) return text + "M1／M2 可作另選的 1 科。";
  return text + "M1／M2 最多計 1 科。";
}

// Try distinct assignments, preferring to fill named subjects before free
// choices. Both technology and living options belong to a single subject.
function missingSlots([first, ...rest], keys) {
  if (!first) return [];
  let best = [first, ...rest];
  for (const key of keys) {
    if (first !== "*" && !first.split(" ").includes(key)) continue;
    const left = keys.filter(other => key === "living" || key === "food"
      ? other !== "living" && other !== "food" : other !== key);
    const missing = missingSlots(rest, left);
    if (missing.length < best.length) best = missing;
    if (!best.length) return best;
  }
  const skip = [first, ...missingSlots(rest, keys)];
  return skip.length < best.length ? skip : best;
}

function feedback(missing) {
  if (!missing.length) return "已選齊列出的科目組合。";
  const named = missing.filter(slot => slot !== "*");
  if (!named.length) return "還需另選 " + missing.length + " 科不同的認可選修。";
  if (named.length === 1) {
    const subject = named[0] === "M" ? " M1 或 M2" : names(named[0]);
    return "還需選" + subject + (named[0].includes(" ") ? "其中 1 科" : "") +
      (missing.length > 1 ? "，另選 1 科認可選修" : "") + "。";
  }
  return "還需選 " + named.length + " 科不同的指定選修。";
}

export function referenceFor(row, ids = [], ext = "") {
  if (row?.year !== "2027/28" || row.route !== "大學聯招（JUPAS）" || !row.code ||
      row.archived || row.intake || !row.requirements?.length || !Array.isArray(row.sources)) return null;
  const url = row.sources.map(source => source?.[1]).find(link => typeof link === "string" &&
    /^https:\/\/www\.jupas\.edu\.hk\/tc\/programme\/[a-z]+\/JS[A-Z0-9]{4}\/$/.test(link) &&
    link.endsWith("/" + row.code + "/"));
  if (!url) return null;

  // JS1202 has two branches. Use both thresholds from the existing rule,
  // without attributing either grade to the student.
  const conditional = row.code === "JS1202";
  const rule = jupasRule(row, conditional ? {math: 3} : {});
  if (!rule) return null;
  const other = conditional ? jupasRule(row, {math: 2}) : null;
  const extra = conditions[row.code];
  const open = rule.slots.every(slot => slot === "*");
  const requirement = conditional
    ? "數學必修達第 3 級或以上時，" + describe(rule) + "數學必修為第 2 級時，" + describe(other)
    : describe(rule) + (extra || "");

  const keys = [...new Set(ids.filter(id => Object.hasOwn(subjects, id)))];
  const extension = ext === "M1" || ext === "M2";
  if (extension && rule.allowM) keys.push("M");
  const empty = !keys.length && !extension;
  const missing = missingSlots(rule.slots, keys);
  let explanation = empty ? "尚未選科，可先參考列出的要求。" : feedback(missing);
  if (conditional && !empty) {
    explanation = "數學必修第 3 級或以上時，" + feedback(missing) +
      "第 2 級時，" + feedback(missingSlots(other.slots, keys));
  }
  if (empty && ids.length) explanation = "未選可供對照的科目，可先參考列出的要求。";
  if (row.code === "JS4238" && !extension && !empty) {
    explanation += "若數學必修為第 3 或 4 級，還須選 M1 或 M2。";
  }
  if (ids.includes("apl") || ids.includes("lang")) explanation += "本次對照不計應用學習及其他語言。";
  if (ids.includes("food") && ids.includes("living")) explanation += "科技與生活的兩個選項只計 1 科。";
  if (conditional || extra) explanation += "另有條件須核實。";
  explanation += "只對照選科，不能判斷入學資格。";
  const status = conditional || extra ? "review" : open ? "open"
    : empty ? "review" : missing.length ? "missing" : "covered";
  return {status, requirement, explanation, url, slotsFilled:!missing.length, conditional:Boolean(conditional||extra)};
}
