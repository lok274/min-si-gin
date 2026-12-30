import {gradeAim} from "./grade-practice.js";
import { isUncertain } from "./report-feedback.js";
import {isSecondProbe} from "./interview-turns.js";

// One home per question. A missing conditional follow-up is never counted as a skip.
const areas = [
  ["自我認識", ["intro", "experience", "experience-follow"], "揀一次經歷，講出自己做過嘅一步，再講你從中認識到自己邊個特點。"],
  ["課程認識", ["motive", "motive-follow", "study-plan"], "揀一項課程內容，講清楚點解想學，同埋你打算點樣練習。"],
  ["邏輯思維", ["evidence", "evidence-follow"], "指出一項數字或觀察，講清楚佢點樣影響你嘅判斷，再諗一項要核對嘅資料。"],
  ["解難能力", ["scenario", "scenario-follow", "course-case"], "先講一個限制，再提出可行嘅第一步，同埋點樣知道有冇改善。"],
  ["溝通表達", ["practical", "closing", "final-remarks"], "先用一句話講重點，再按聽眾需要示範、補充或者提問。"],
  ["團隊協作", ["collaboration"], "先回應一位組員嘅具體意見，再提議點分工、試行或者核對結果。"]
];

const criteria = {
  intro: ["我講出自己一個特點。", "我用親身經歷說明呢個特點。"],
  experience: ["我交代咗自己喺件事入面嘅角色。", "我講出自己做過嘅一步同結果。"],
  "experience-follow": ["我用原本嘅經歷回應追問。", "我講出一項觀察或者可以改善嘅地方。"],
  motive: ["我指出一項課程內容或想學嘅技能。", "我解釋咗呢一點同報讀原因嘅關係。"],
  "motive-follow": ["我直接回應老師追問嘅細節。", "我講清楚呢點對我學習嘅意義。"],
  "study-plan": ["我提出一個具體學習目標。", "我交代咗實際練習或者檢查進度嘅方法。"],
  evidence: ["我引用咗材料入面嘅數字或觀察。", "我解釋咗呢項資料點樣影響結論。"],
  "evidence-follow": ["我沿用材料入面一項具體資料。", "我解釋咗要再核對乜嘢，或乜嘢會改變判斷。"],
  scenario: ["我指出呢個處境最需要處理嘅問題。", "我提出第一步同選擇呢一步嘅原因。"],
  "scenario-follow": ["我回應咗新條件。", "我解釋咗點樣調整原來嘅做法。"],
  "course-case": ["我提出一個符合情境嘅做法。", "我交代咗點樣檢查成效或者處理限制。"],
  practical: ["我用聽眾容易明白嘅方式介紹重點。", "我用例子或者實際步驟示範。"],
  closing: ["我清楚提出一個問題，或者表明冇補充。", "我用合適嘅語氣回應老師。"],
  "final-remarks": ["我簡明咁補充重點，或者禮貌道謝。", "我用完整嘅句子結束面試。"],
  collaboration: ["我指出一位組員嘅意見或需要。", "我提出全組可以試行嘅下一步。"]
};

const escape = value => String(value ?? "").replace(/[&<>"']/g, ch =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[ch]);

const probeCriteria = {
  firstTry:["我講出一個可行嘅第一步。","我解釋咗點解會由呢一步開始。"],
  exploreInterest:["我講出一個想了解嘅問題。","我講咗想點探索呢個問題。"],
  observation:["我指出一個親眼見到或聽到嘅細節。","我分開咗實際觀察同自己嘅推測。"],
  teamRole:["我指出小組要完成嘅工作。","我講清楚邊一步由我負責。"],
  personalAction:["我交代自己有冇參與。","我解釋咗自己做過或觀察到嘅一步。"],
  assessAction:["我講出檢查做法有冇幫助嘅方法。","我講出一項前後差異或冇改變嘅地方。"],
  verifyResult:["我指出一項資料來源。","我解釋咗點樣核對結果。"],
  fairComparison:["我指出比較時要保持相同嘅條件。","我解釋咗點解呢個條件重要。"],
  evidenceLimit:["我講出證據嘅一項限制。","我解釋咗可以點樣再核對。"],
  transfer:["我指出下次可以用到嘅經驗。","我講出會點樣實際應用。"],
  testPlan:["我提出一項可以觀察嘅指標。","我講出比較結果嘅方法。"],
  verifyPlan:["我講出打算先核對嘅資料。","我解釋咗佢可以確認邊一點。"],
  addressChallenge:["我講出一個可行嘅第一步。","我解釋咗呢一步可以處理邊個問題。"],
  planLimit:["我指出一項可能影響結果嘅限制。","我講出可以點樣處理。"],
  tradeOff:["我指出有資源限制時會保留嘅部分。","我解釋咗自己嘅取捨。"],
  shortExperience:["我講出一個具體情況。","我指出一個觀察或打算嘗試嘅做法。"],
  shortScenario:["我指出想先了解嘅一件事。","我講出佢點樣影響判斷。"],
  shortMotive:["我講出想學嘅內容。","我講出令我感興趣嘅原因。"],
  courseLink:["我講出一個具體細節。","我解釋咗佢點樣影響我揀課程。"],
  applyLearning:["我指出一個實際問題。","我解釋想學嘅技能可以點樣幫到我。"]
};

function prompts(entry) {
  const previous = entry.preceding?.followUp?.probe;
  const current = entry.followUp?.probe;
  let items = probeCriteria[previous] ?? gradeAim(entry.grade)?.checks ?? criteria[entry.key];
  if(isSecondProbe(entry.key))items=["我有回應第二次追問的新要求。","我用一個具體例子、做法或理由解釋。"];
  if (["firstTry","exploreInterest","observation"].includes(current)) items = probeCriteria[current];
  if (entry.key === "experience" && ["testPlan","planLimit","tradeOff"].includes(current))
    items = ["我分清楚計劃同已做過嘅事。","我提出一個可行嘅做法。"];
  if (entry.mode === "mic" && entry.clip) return ["我已回聽呢段錄音。", ...items];
  if (entry.mode === "type" && !isUncertain(entry)) return items;
  return [];
}

// No automatic marking, transcription or inference from length, keywords or a citation.
// "Demonstrated" means the student confirmed every criterion within a single answer.
export function competencyResults(entries, checks = new Map()) {
  const byKey = new Map(entries.map(entry => [entry.key, entry]));
  return areas.map(([title, keys, tip]) => {
    const questions = keys.flatMap(key => [byKey.get(key),key.endsWith("-follow")&&byKey.get(key+"-follow")]).filter(Boolean);
    const attempted = questions.filter(entry => !["skip", "pending"].includes(entry.mode));
    const demonstrated = attempted.find(entry => {
      const items = prompts(entry);
      return items.length && items.every((_, i) => checks.get(entry.key)?.[i] === true);
    });
    const status = demonstrated ? "已展示" : attempted.length ? "可以加強" : "尚未練習";
    const reason = demonstrated ? "按你嘅自評，以下至少一題已做到該題全部重點。"
      : !attempted.length ? "今局未有提交相關答案。"
      : attempted.some(entry => prompts(entry).length) ? "重讀或回聽原答，再勾選自己有做到嘅重點。"
      : "未有可供自評嘅完整回答。試用自己嘅說話重答一次。";
    const probe = questions.find(entry=>entry.followUp?.probe)?.followUp.probe;
    const suggestion = probe === "firstTry" ? "未試過都可以。提出一個可行嘅第一步，再解釋點解會咁做。"
      : probe === "observation" ? "描述一項你見到嘅細節，講明邊部分仲要確認。"
      : probe === "exploreInterest" ? "諗一個自己想了解嘅問題，再講會點搵答案。" : tip;
    return {title, status, reason, questions, tip:suggestion, retry:questions.find(entry => !entry.key.endsWith("-follow"))?.key};
  });
}

function questionReview(entry, label, checks, audioPlayer) {
  const items = prompts(entry);
  const key = entry.key;
  let answer;
  if (entry.mode === "skip") answer = "你略過咗呢題。";
  else if (entry.mode === "pending") answer = "呢題未作答。";
  else if (entry.mode === "mic") answer = entry.clip ? audioPlayer(entry.clip) : "未有可回聽嘅錄音。";
  else if (entry.mode === "choice") answer = "只揀咗答題方向「" + escape(entry.text) + "」。";
  else answer = '<blockquote lang="' + escape(entry.language) + '">' + escape(entry.text) + '</blockquote>'
      + (isUncertain(entry) ? "可以先請老師澄清，再試答一個具體例子。" : "");
  const boxes = items.map((text, i) => `<label>
    <input type="checkbox" data-competency-check="${key}" data-point="${i}" ${checks.get(key)?.[i] ? "checked" : ""}>
    <span>${text}</span></label>`).join("");
  return `<div class="competency-answer">
    <h4>${escape(label(key))}</h4>
    <p class="hint" lang="${escape(entry.language)}">${escape(entry.prompt)}</p>
    <div class="competency-evidence">${answer}</div>
    ${boxes ? `<fieldset><legend>${escape(label(key))}自評</legend>${boxes}</fieldset>` : ""}
  </div>`;
}

export function competencyReview(entries, label, checks, audioPlayer) {
  return `<section class="panel competency-review" aria-labelledby="competency-title">
    <h2 id="competency-title">六項能力回顧</h2>
    <p class="hint">展開每項睇原答。按你嘅自評，同一題勾齊重點就會標為「已展示」。未完成自評或只揀方向會顯示「可以加強」。呢度唔會按錄音內容評分。自評只留喺今局，唔影響上面嘅摘要。</p>
    ${competencyResults(entries, checks).map((area,i) => `<details data-competency="${i}">
      <summary>${area.title}<span data-competency-status="${area.status}">${area.status}</span></summary>
      <p role="status" class="hint" data-competency-reason>${area.reason}</p>
      ${area.questions.map(entry => questionReview(entry, label, checks, audioPlayer)).join("")}
      <p class="note">${area.tip}</p>
      ${area.retry ? `<button type="button" class="outline" data-retry-topic="${area.retry}">重答「${escape(label(area.retry))}」</button>` : ""}
    </details>`).join("")}
  </section>`;
}

// Only the status text changes. Do not replace a student's focused checkbox or audio player.
export function updateCompetencyReview(target, entries, checks) {
  const box = target.closest("[data-competency]");
  if (!box) return;
  const key = target.dataset.competencyCheck;
  const point = Number(target.dataset.point);
  const entry = entries.find(item => item.key === key);
  if (!entry || !(Object.hasOwn(criteria,key)||isSecondProbe(key)) || !Number.isInteger(point) || point < 0 || point >= prompts(entry).length) return;
  const selected = [...(checks.get(key) || [])];
  selected[point] = target.checked;
  checks.set(key, selected);
  const result = competencyResults(entries, checks)[Number(box.dataset.competency)];
  const badge = box.querySelector("[data-competency-status]");
  badge.dataset.competencyStatus = badge.textContent = result.status;
  box.querySelector("[data-competency-reason]").textContent = result.reason;
}
