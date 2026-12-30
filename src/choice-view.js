import {fairLabel,missionLabel} from "./study-entry.js";
import {subjectNames} from "./junior-plan.js";
import {juniorOptions} from "./junior-subjects.js";

// These are parallel views of one worksheet, not four required stages.
export const choiceTabs={activity:"探索興趣",pick:"探索科目",compare:"比較組合",school:"校本選科"};
export const topics=["畫畫及設計","做實驗","電腦及遊戲","閱讀及創作","幫助別人","我仲未知道"];
export const topicButtons=()=>`<div class="student-help" data-j-topics>${topics.map(word=>
  `<button class="outline recovery" data-j-topic="${word}">${word}</button>`).join("")}</div>`;

export const mathsBasics=`<p>高中數學有必修部分。按學校安排，可加讀一個延伸單元。</p>
  <ul><li><b>M1 微積分與統計</b>　用數據和概率解釋現象，例如比較兩組調查結果。</li>
  <li><b>M2 代數與微積分</b>　用公式推理和證明，例如分析函數圖像的變化。</li></ul>`;

export function choiceHeader(activity,game){
  if(!activity)return `<details class="jr-basics-toggle"><summary>選科入門 · 高中要讀甚麼？</summary>
    <p>核心科目有中國語文、英國語文、數學及公民與社會發展。</p>
    <p>一般從學校開辦的科目中選 2 至 3 科。科技與生活有兩個範疇，只算一科。應用學習和其他語言的安排要向學校確認。</p>
    ${mathsBasics}</details>`;
  return `<div class="jr-discover">
    <div><h3>你想試做甚麼？</h3>${topicButtons()}</div>
    <details class="jr-carnival"><summary>校園嘉年華</summary>
      <div class="jr-games">
        <button class="cta small" data-fair-open="play">${fairLabel(game)}</button>
        <button class="outline small" data-fair-open="book">探索護照</button>
        <button class="outline small" data-fair-mission>${missionLabel(game)}</button>
        <button class="outline small" data-fair-explore>自由探索</button>
      </div>
    </details></div>`;
}

// Keep the focus on what pupils can actually try, including non-Category-A options.
const practical={
  apl:{learn:"在實際情境中學習，例如設計、媒體製作、商業管理或應用科學。",interest:"你喜歡邊做邊學，把想法變成實物。",tryIt:"為校園開放日設計一段 30 秒短片，畫出開場、介紹和結尾三個鏡頭。"},
  lang:{learn:"按學校安排學習另一種語言，練習聽、講、讀、寫。",interest:"你聽到陌生的語言時，會想試着說幾句。",tryIt:"揀一種想學的語言，試用兩句話打招呼和介紹自己。"}
};
export const choiceSubject=id=>practical[id]??juniorOptions[id];

export function choiceDetails(id,activity,actions){
  const {learn,tryIt,interest}=choiceSubject(id);
  return `${activity?`<p class="jr-try"><b>試一試</b>　${tryIt}</p>
    <button class="outline recovery" data-pair-id="${id}">加入對照</button>`:
    `<p>${learn}</p>${actions}`}
    <details><summary>${activity?"這科學甚麼？":"試做科目活動"}</summary>
      ${activity?`<p>${learn}</p>`:`<p class="jr-try">${tryIt}</p>`}
      <p>${interest}</p>
      ${activity?actions:`<button class="outline recovery" data-try-subject="${id}">用這科比較活動</button>`}
    </details>`;
}

export function choicePair(pair,line){
  return line("試做甚麼",o=>o.tryIt)+line("學些甚麼",o=>o.learn)+line("哪種學習方式更吸引你？",o=>o.interest)+
    `<div class="student-help">${pair.map(id=>`<button class="outline recovery" data-pick-subject="${id}">查看${subjectNames[id]}選科卡</button>`).join("")}
      <button class="back small" data-pair-clear>重新揀兩科</button></div>`;
}
