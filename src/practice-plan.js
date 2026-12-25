export const languages = {
  mixed: "廣東話及英文",
  yue: "廣東話",
  en: "英文",
  cmn: "普通話",
};

export function practiceLanguage(course) {
  const medium = course.englishTitle?.split(/medium of instruction\s*[:：]\s*/i)[1]?.split(/\)\s*[（(]/u)[0] ?? "";
  const matches = [
    [/Cantonese|廣東話|粵語/iu, "yue"],
    [/Putonghua|Mandarin|普通話/iu, "cmn"],
    [/English|英語|英文/iu, "en"],
  ].filter(([pattern]) => pattern.test(medium));
  return matches.length === 1 ? matches[0][1] : "mixed";
}

export const standardQuestions = [
  "intro", "motive", "motive-follow", "experience", "experience-follow",
  "study-plan", "scenario", "scenario-follow", "course-case", "evidence", "collaboration", "closing",
];

function prompt(zh, en, next, modelZh, modelEn) {
  return { zh, en, answer: { next, zh: modelZh, en: modelEn } };
}

export function additionalQuestions(course, info, set) {
  const [topic, topicEn] = info.modules?.[set] ?? [
    info.subjects[set] || info.subjects[0],
    info.subjectsEn[set] || info.subjectsEn[0],
  ];
  const { title, englishTitle } = course;
  return {
    "study-plan": set === 0
      ? prompt(
        `入讀「${title}」後，假設你第一次接觸「${topic}」。你會點安排首兩星期嘅練習，睇得出自己有冇進步？`,
        `You are new to ${topicEn} when you enter ${englishTitle}. How would you plan your first two weeks of practice and check your progress?`,
        "講一個兩星期內做到嘅目標，再講你會用咩成果比較。",
        `我會先試做一項同「${topic}」有關嘅小任務，記低一個卡住嘅位置。第二星期用相近任務再試，睇自己可唔可以解釋返做法。`,
        `I'd try a small task in ${topicEn} and note one place I got stuck. In week two, I'd repeat a comparable task and check whether I can explain my approach.`,
      )
      : prompt(
        `如果學「${title}」嘅「${topic}」途中連續兩次做唔到目標，你會改邊一項練習，同埋幾時向人請教？`,
        `If you miss the same learning goal twice in ${topicEn} while studying ${englishTitle}, what would you change in your practice, and when would you ask for help?`,
        "由一個可觀察嘅困難出發，解釋改練習同求助嘅時機。",
        "我會將任務拆細，用例子檢查自己係概念未清楚定係操作出錯。下次仍卡喺同一步，就帶埋兩次紀錄向老師請教。",
        "I'd break the task into smaller steps to tell whether the issue is a concept or a procedure. If I get stuck at the same step again, I'd show a teacher both attempts.",
      ),
    evidence: set === 0
      ? prompt(
        `做「${topic}」嘅練習時，兩個來源俾咗矛盾嘅資料。你會先核對邊樣，最後點交代仍然未肯定嘅地方？`,
        `Two sources disagree during a practice task in ${topicEn}. What would you verify first, and how would you communicate anything still uncertain?`,
        "指出具體要核對嘅原始資料，同埋將發現同推論分開。",
        "我會先睇原始資料嘅日期、收集方式同涵蓋範圍，再清楚標示邊個結論有足夠支持，邊個要等多一項證據。",
        "I'd check when and how the original data were collected and who or what they cover. I'd separate the supported conclusion from the claim that still needs another source.",
      )
      : prompt(
        `有人用一次成功結果，話「${topic}」嘅新做法一定有效。要判斷應唔應該繼續用，你會補收集咩資料？`,
        `Someone says a new approach in ${topicEn} must work because it succeeded once. What else would you collect before deciding whether to keep using it?`,
        "講清楚比較方法、結果指標，同咩結果會令你改主意。",
        "我會喺相近條件下多試幾次，同原有做法比較同一項指標。如果新做法只係一種情況下有效，我會限制使用範圍。",
        "I'd repeat the trial under comparable conditions and compare the same measure with the existing approach. If the gain only appears in one setting, I'd limit its use to that setting.",
      ),
    collaboration: set === 0
      ? prompt(
        `「${title}」嘅小組要交一份關於「${topic}」嘅習作。有組員同你對優先次序有分歧，仲有一日就交。你會點帶小組作決定？`,
        `Your ${englishTitle} group has one day left on a task about ${topicEn}, and a teammate disagrees about priorities. How would you help the group decide?`,
        "講出你會點令大家有共識、點分工，同埋點確認交付。",
        "我會先請大家對照交功課嘅要求，揀今日必要完成嘅部分，然後按每人可以用嘅時間分工，約埋一個合併檢查時間。",
        "I'd ask the group to use the submission requirements to identify today's essentials, divide work by availability, and agree on a time to merge and check it.",
      )
      : prompt(
        `喺「${title}」嘅小組習作，有人負責整理「${topic}」嘅資料，但臨交前發現大家對佢嘅結論理解唔同。你會點處理？`,
        `Your ${englishTitle} group reads a conclusion about ${topicEn} differently just before submission. How would you help resolve that?`,
        "講清楚你會點確認分歧、點引用共同證據，同埋點交代結論。",
        "我會請每人指返支持自己理解嘅一條資料，再用同一份證據核對可以共同接受嘅結論。如果仍有分歧，我會將限制寫入報告。",
        "I'd ask each person to identify the evidence behind their reading. We'd agree what the evidence supports and record the limitation if the readings still differ.",
      ),
  };
}

// Standard written Chinese prompts for courses explicitly listed as Putonghua-taught.
export function putonghuaQuestions(course, info, set) {
  const topic = info.modules?.[set]?.[0] || course.tab || course.title;
  const title = course.title;
  const make = (zh, next, example) => ({ zh, answer: { next, zh: example } });
  return {
    intro: make(`請用一項親身經歷介紹自己，並說明它和報讀「${title}」有何關係。`, "說明自己的具體行動和學習興趣。", "我在小組專題負責記錄每次試驗的條件。我喜歡把觀察整理成可以比較的資料，也想進一步學習這種方法。"),
    motive: make(`你為甚麼選擇「${title}」？請用${set ? "另一個" : "一個"}親身例子，說明你希望培養的能力。`, "用親身細節連接一項課程內容。", `在一次課堂專題中，我發現只看最後的結果容易忽略過程的差異。我想透過「${title}」學會更有系統地記錄和比較。`),
    "motive-follow": make("在剛才的經歷中，你親自採取了哪一步？那個細節如何影響你的報讀決定？", "指出自己做過的事和它對選擇的影響。", "我把每次試作的條件分開記錄，這讓我看到改動和結果之間的關係，也確定自己想學這類分析。"),
    experience: make(`談一次你做過與「${topic}」有關的工作。你遇到甚麼困難，又如何應對？`, "按情況、行動和結果組織回答。", "小組一開始用不同的方法記錄。我提議先定一份統一表格，再用同一個例子試填一次，減少了後來合併資料的時間。"),
    "experience-follow": make("如果再做一次，你會記錄哪一項資料來檢查自己的做法是否有效？", "選擇一項能比較前後變化的指標。", "我會記錄每次合併時需要重新核對的欄位數量，並用同一標準比較前後。"),
    "study-plan": make(`如果入學後要學習「${topic}」，你會如何安排${set ? "第一個月" : "首兩星期"}的練習？`, "講出一個目標、練習步驟和檢查方法。", "我會先做一項小任務找出薄弱之處，再針對這一步練習，最後用相近的任務檢查自己能否獨立完成。"),
    scenario: make(`假設小組要為「${topic}」提出兩個方案，但時間只夠試一個。你會如何決定先試哪個？`, "指出目標、限制和評估準則。", "我會把兩個方案按時間和預期結果比較，先試成本較低、最能檢驗關鍵假設的方案。"),
    "scenario-follow": make("如果第一次試行的結果和你的預期相反，你會先核對甚麼？", "區分執行偏差和方案本身的問題。", "我會先核對試行條件和記錄方法是否一致，然後重做一項小規模測試再作判斷。"),
    "course-case": make(`為「${topic}」設計一項小規模練習。你會如何事先定下成功標準並記錄結果？`, "具體說明試行對象、指標和複查時間。", "我會先選一個小組試行，定下一項可以觀察的指標，用相同方法記錄前後結果。"),
    evidence: make(set ? "有人以一次成功作為證明。你會增加甚麼資料，才決定是否採用這個方法？" : "兩份資料對同一問題有不同結論。你會先核對甚麼，如何說明不確定之處？", "講清楚證據的來源、限制及比較方法。", "我會比較資料的日期、範圍和收集方法，再說明哪些結論仍需要其他證據支持。"),
    collaboration: make(set ? "組員讀完同一份資料後得出不同結論。你會如何協助大家得出可以共同交代的結果？" : "小組快要交作業，組員對優先次序意見不同。你會如何協助大家決定？", "提出明確的協調步驟和確認方法。", "我會請大家說明最關鍵的理由，一起對照共同目標，再分工並定下最後核對時間。"),
    closing: make(`面試即將結束。你有甚麼關於「${title}」的問題想了解？`, "問一個具體而與學習有關的問題。", "請問第一年的小組實務活動如何安排，學生通常會收到哪方面的回饋？"),
  };
}
