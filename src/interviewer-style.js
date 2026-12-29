// Training instructions are separate from the institution's published arrangements.
export const interviewerStyles = {
  standard: ["標準面試","保留原有提問、提示和自選計時。"],
  friendly: ["親切型","老師會鼓勵你從日常例子開始，追問時給你整理思路的提示。"],
  rigorous: ["嚴謹型","老師會請你交代資料來源、核對辦法及證據的限制。"],
  probing: ["追問型","追問時會請你拆解一個具體步驟，講清楚做法和結果。"],
  challenge: ["質疑型","老師會在追問或小組題加入不同意見或新限制，讓你即場調整。"],
  timed: ["時間限制型","每題自動開始 45 秒倒數。時間到會停錄並保留片段供回聽，仍可編輯或重試，不會自動交卷。"],
  quiet: ["沉默型","老師直接提問，收起額外提示，提交後不點頭。仍可隨時要求澄清或看資料。"]
};

// This selects a simulated teaching/assessment approach, not the personality
// of a real lecturer. Keep the resolved style stable for the whole interview,
// so reports, retries and previously saved training references stay compatible.
export function autoInterviewer(row) {
  const tags=["unknown","conflict","none"].includes(row?.schedule?.kind)?[]:row?.schedule?.tags??[];
  if(tags.includes("group"))return {style:"challenge",reason:"名錄列有小組評核形式，練習回應不同意見及調整方案。"};
  if(tags.includes("portfolio")||tags.includes("audition"))return {style:"probing",reason:"名錄列有作品或試演形式，練習解釋選擇及具體做法。"};
  if(tags.some(tag=>["test","written","physical"].includes(tag)))return {style:"rigorous",reason:"名錄列有測試或實作形式，練習講清楚根據及核對方法。"};
  const field=row?.area;
  if(["教育及社會服務","人文、語言及社會科學"].includes(field))return {style:"friendly",reason:"按學科範疇練習以經歷和反思展開討論。"};
  if(["醫療及健康","資訊科技","工程","理學及環境","商業及金融","建築及物業"].includes(field))return {style:"rigorous",reason:"按學科範疇練習證據、準確性及具體判斷。"};
  if(["設計、媒體及表演","航空、物流及旅遊","跨學科及通識"].includes(field))return {style:"probing",reason:"按學科範疇練習說明過程、決定及下一步。"};
  return {style:"standard",reason:"未有足夠學科或評核形式可選擇其他模擬風格。"};
}

export function styleDescription(choice,row) {
  if(choice==="auto"){
    const {style,reason}=autoInterviewer(row);
    const focus=courseFocus(row);
    return "自動 · "+interviewerStyles[style][0]+"。"+reason+(focus?" 追問重點為"+focus[1]+"。":"")+" 只屬模擬練習，不代表真實教授的個人風格或院校面試安排。";
  }
  return interviewerStyles[choice]?.[1]??interviewerStyles.standard[1];
}

const prompts = {
  friendly:{
    intro:["慢慢講，可以從一件日常小事開始。","Take your time. You can start with an everyday experience."],
    experience:["課堂習作或一次幫助同學的經歷也可以。","A class project or a time you helped someone will do."],
    follow:["先講最有把握的一點，再補充一個細節。","Start with the point you know best, then add one detail."],
  },
  rigorous:{
    motive:["請指出一項具體課程內容作例子。","Refer to one specific element of the programme."],
    experience:["請分清楚你親自做過和觀察到的事。","Distinguish what you did from what you observed."],
    "course-case":["請說明哪一項資料仍需核對。","Name one detail that still needs verification."],
    follow:["請分開講已有證據和仍待確認的部分。","Separate the evidence you have from what still needs checking."],
  },
  probing:{
    "motive-follow":["請具體描述你下一步會做的事。","Be specific about your next step."],
    "experience-follow":["請把第一步拆成兩個具體動作。","Break your first step into two concrete actions."],
    "scenario-follow":["做完這一步，怎樣知道值得繼續？","After this step, how will you decide whether to continue?"],
    "evidence-follow":["再說明你會請誰核對結果，以及原因。","Also explain who could check the result and why."],
    collaboration:["請說清楚誰先做甚麼，以及如何交接。","Explain who goes first and how they hand over."],
  },
  challenge:{
    "motive-follow":["假如第一年未能選修最感興趣的單元，你會怎樣調整學習計劃？","What if your favourite module is unavailable in year one? How would you adapt?"],
    "experience-follow":["如果同伴提出另一種看法，你會怎樣聆聽和回應？","How would you respond if a teammate saw things differently?"],
    "scenario-follow":["現在可用時間減半。請調整做法，保留最重要的一步。","Your available time has just been halved. Adapt your plan and keep the most important step."],
    "evidence-follow":["另一組得到相反結果。請說明如何處理這項分歧。","Another group found the opposite. Explain how to handle the discrepancy."],
    collaboration:["假設組員未能達成共識，請加一個公平的決定方法。","Assume the team cannot agree. Include a fair way to decide."],
  },
  timed:{all:["請先講重點，再用一項細節補充。","Lead with your main point, then add one detail."]},
};

export function styleCue(style,key,lang) {
  const set=prompts[style];
  if(!set) return "";
  const line=set[key] ?? (key.endsWith("-follow") ? set.follow : undefined) ?? set.all;
  return line?.[lang==="en"?1:0] || "";
}

export function stylePicker(style="auto",row) {
  const current=style==="auto"||Object.hasOwn(interviewerStyles,style) ? style : "standard";
  return `<section class="style-picker"><label for="interviewer-style">面試官風格 <span>練習設定</span></label>
    <select class="select" id="interviewer-style" aria-describedby="style-description">
    <option value="auto"${current==="auto"?" selected":""}>自動（按課程情境）</option>
    ${Object.entries(interviewerStyles).map(([id,[name]])=>`<option value="${id}"${id===current ? " selected" : ""}>${name}</option>`).join("")}
    </select><p class="hint" id="style-description" role="status">${styleDescription(current,row)}</p></section>`;
}

// Use the existing subject classification before the broader area. The first
// turn and saved exercise identifiers stay unchanged. Only follow-ups in an
// automatic interview receive these bilingual cues.
const focuses = [
  [/護理及助產|醫學及獸醫|牙科及口腔健康|復康、視光/, "照顧與溝通",
    ["你會怎樣確認對方明白並願意接受安排？","How would you check that the person understands and agrees?"],
    ["請說明哪些個人資料不應在小組中公開。","Which personal details would you keep out of a group discussion?"]],
  [/社會工作|心理及輔導/, "聆聽與反思",
    ["可以示範一句讓當事人表達自己意願的說話嗎？","What could you say to let the person express their own wishes?"],
    ["哪個判斷可能受自己的經歷影響？","Which judgement might reflect your own experience?"]],
  [/教育|教師培訓/, "學習差異",
    ["如果學生未能跟上，你會怎樣換個方式解釋？","How would you explain it differently to a learner who is struggling?"],
    ["你會觀察甚麼來判斷學生是否理解？","What would you look for to check understanding?"]],
  [/人工智能|數據科學|統計/, "數據與偏差",
    ["如果樣本只來自一個群組，你會怎樣調整？","How would you adapt if the sample came from just one group?"],
    ["你會用哪些獨立資料驗證推論？","What independent data would you use to test the inference?"]],
  [/網絡安全|雲端/, "權限與私隱",
    ["哪些人確實需要使用這些資料？","Who actually needs access to the data?"],
    ["如何在不披露個人資料下驗證結果？","How could you verify the result without disclosing personal data?"]],
  [/軟件工程|電腦科學|資訊系統|資訊科技|遊戲及互動科技/, "測試與除錯",
    ["哪個邊界情況最值得先測試？","Which edge case would you test first?"],
    ["如何重現問題，確認修改確實有效？","How would you reproduce the problem and verify the fix?"]],
  [/新聞|傳理|媒體/, "查證與受眾",
    ["若消息來源要求匿名，你會怎樣核實內容？","How would you check information from a source who requests anonymity?"],
    ["哪些細節最容易令受眾誤解？","Which detail could most easily mislead the audience?"]],
  [/音樂|戲劇|表演/, "演繹與排練",
    ["如果換一批觀眾，你會怎樣調整演繹？","How would you adapt your performance for a different audience?"],
    ["你會怎樣從排練記錄判斷改動是否奏效？","How would you use rehearsal notes to judge whether a change worked?"]],
  [/物流|供應鏈|航空及海運營運/, "調度與風險",
    ["若交接出現延誤，你會先通知誰？","Who would you notify first if a handover was delayed?"],
    ["哪項紀錄最能幫你找出延誤的原因？","Which record could help you identify the cause of a delay?"]],
  [/體育|運動及康樂/, "參與與安全",
    ["能力不同的參加者如何安全參與？","How could participants of different abilities take part safely?"],
    ["怎樣分辨短期表現和持續進步？","How would you distinguish short-term performance from lasting progress?"]],
  [/法律|司法|政治|公共政策|社會學/, "立場與依據",
    ["換作受影響的一方，你會提出甚麼疑問？","What question might an affected party raise?"],
    ["哪部分是可核對的事實，哪部分是價值判斷？","Which part is verifiable fact and which is a value judgement?"]],
  [/翻譯|語言|人文|歷史|哲學|文化研究/, "語境與詮釋",
    ["換個文化背景，這個說法可能有甚麼不同理解？","How might a different cultural context change the interpretation?"],
    ["哪些原文或背景資料可支持另一種解讀？","Which source or detail could support another reading?"]],
  [/實驗科學|科研|化驗|藥劑|生物科技|營養|公共衞生|保育/, "觀察與驗證",
    ["你會先排除哪個可能影響觀察的因素？","Which factor could affect your observation and how would you control it?"],
    ["還欠哪項觀察才可以作出較可靠的結論？","What further observation would make the conclusion more reliable?"]],
  [/跨學科及通識/, "跨學科思考",
    ["另一個學科會怎樣處理同一問題？","How might another discipline approach this problem?"],
    ["兩種方法的結論不同時，你會核對哪項假設？","If two methods disagree, which assumption would you check?"]],
  [/人力資源/, "團隊與分工",
    ["如果組員的工作量不平均，你會怎樣處理？","What would you do if the workload was uneven?"],
    ["你會怎樣確認評估方式對各人公平？","How would you check that the assessment was fair to everyone?"]],
  [/設計|動畫|時裝/, "設計取捨",
    ["如果使用者不接受初稿，你會先改哪一處？","If users rejected the draft, what would you revise first?"],
    ["哪些使用者回饋會令你改變設計？","What user feedback would change your design?"]],
  [/工程|建造|建築|測量|職業安全/, "安全與可行性",
    ["資源有限時，哪一項安全檢查仍要保留？","Which safety check would you retain under resource constraints?"],
    ["你會量度甚麼來確認方案可行？","What would you measure to establish feasibility?"]],
  [/金融|會計|商業|市場|零售/, "成本與風險",
    ["如果成本上升，你會重新考慮哪項決定？","Which decision would you reconsider if costs rose?"],
    ["哪項假設最影響你的成本估算？","Which assumption most affects your cost estimate?"]],
  [/款待|旅遊|餐飲|酒店/, "服務應變",
    ["請示範你會怎樣向客人解釋臨時改動。","How would you explain a last-minute change to a guest?"],
    ["如何確認客人的需要已獲處理？","How would you check that the guest’s needs have been met?"]],
];
function courseFocus(row){
  for(const text of [row?.subject,row?.title]){
    if(!text)continue;
    const focus=focuses.find(([pattern])=>pattern.test(text));
    if(focus)return focus;
  }
}
export function interviewCue(state,row,key,lang){
  if(state.styleChoice==="auto" && !state.short && ["scenario-follow","evidence-follow"].includes(key)){
    const focus=courseFocus(row);
    if(focus){
      const cue=focus[key==="scenario-follow"?2:3][lang==="en"?1:0];
      if(state.style==="challenge")return (lang==="en"?"A teammate disagrees. ":"有組員提出異議。")+cue;
      return cue;
    }
  }
  return styleCue(state.style,key,lang);
}

// Simple hypothetical tasks for an automatic interview. These are classroom
// examples, never statements about an institution or a student's background.
const practiceTasks = {
  "照顧與溝通":["向長者解釋活動安排","explain an activity to an older person"],
  "聆聽與反思":["聆聽同學的煩惱","listen to a classmate who is worried"],
  "學習差異":["教同學一道難題","help a classmate with a difficult question"],
  "數據與偏差":["分析班內的問卷結果","analyse a class survey"],
  "權限與私隱":["保護報名表上的個人資料","protect personal details on a sign-up form"],
  "測試與除錯":["幫學校測試一個報名系統","test a school registration system"],
  "查證與受眾":["核實一則校園消息","verify a story for the school newspaper"],
  "演繹與排練":["準備一次校內演出","prepare for a school performance"],
  "調度與風險":["安排活動物資送到學校","arrange a delivery of supplies for a school event"],
  "參與與安全":["帶領同學安全熱身","lead a safe warm-up for your class"],
  "立場與依據":["了解同學對校規的意見","find out what students think about a school rule"],
  "語境與詮釋":["向交流生解釋一句本地俗語","explain a local saying to an exchange student"],
  "觀察與驗證":["比較兩株植物的生長情況","compare the growth of two plants"],
  "跨學科思考":["研究校園的廚餘問題","study food waste at school"],
  "團隊與分工":["為班會活動分配工作","assign roles for a class event"],
  "設計取捨":["設計一張活動海報","design a poster for a school event"],
  "安全與可行性":["檢查模型橋是否穩固","check the stability of a model bridge"],
  "成本與風險":["估算班會活動的開支","estimate the cost of a class event"],
  "服務應變":["接待提早到場的訪客","welcome visitors who arrive early"]
};

export function starterTask(row) {
  return practiceTasks[courseFocus(row)?.[1]];
}
