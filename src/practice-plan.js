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

export function practiceQuestionLanguage(mode, key) {
  const topic = key.replace(/-follow$/, "");
  if (mode === "en" || (mode === "mixed" && ["scenario", "course-case", "evidence", "collaboration", "closing"].includes(topic))) return "en";
  return mode === "cmn" ? "cmn-Hant" : "zh-HK";
}

export const practiceSlots = standardQuestions.filter(key => !key.endsWith("-follow"));

// Compare the displayed texts, including the possible follow-ups for a selected
// main question. Two different IDs can still have a question in common.
export function drawPractice(variants, previous, mode, random = Math.random) {
  function visiblePrompts(variant, key) {
    const language = practiceQuestionLanguage(mode, key) === "en" ? "en" : "zh";
    const {questions} = variant;
    const main = questions[key];
    return [
      main[language], questions[key + "-follow"]?.[language], main.openFollow?.[language],
      ...main.choices.map(choice => choice.follow?.[language]),
    ].filter(Boolean);
  }

  return Object.fromEntries(practiceSlots.map(key => {
    const prior = variants.find(variant => variant.id === previous?.[key]);
    const seen = new Set(prior ? visiblePrompts(prior, key) : []);
    const fresh = variants.filter(variant => visiblePrompts(variant, key).every(text => !seen.has(text)));
    const different = variants.filter(variant => variant !== prior);
    const pool = fresh.length ? fresh : different.length ? different : variants;
    return [key, pool[Math.floor(random() * pool.length)]];
  }));
}

// Applied exercises use published module names where available. A scenario is
// paired with a method and model answer so the report matches the actual draw.
export function appliedQuestions(context, projectContext, topic, set) {
  const [zh, en] = topic;
  const [caseZh, caseEn] = context.case;
  const [stepZh, stepEn] = context.step;
  const intro = [
    ["從一件你做過的作品或習作開始。哪個細節最能介紹你，以及你對這個範疇的興趣？","Introduce yourself through something you have made or a task you have done. Which detail best shows who you are and why this area interests you?"],
    ["以一次取得意外結果的經歷介紹自己。你當時留意到甚麼，又如何應對？","Introduce yourself through a time you got an unexpected result. What did you notice and how did you respond?"],
    ["用一次自學經歷介紹自己。你曾如何把陌生的概念變成一項實際練習？","Introduce yourself through something you taught yourself. How did you turn an unfamiliar idea into a practical exercise?"],
  ][set];
  const motive = [
    [`你對「${zh}」哪個問題最想深入了解？哪一次親身經歷令你有這個興趣？`,`What question about ${en} would you most like to explore, and what experience sparked your interest?`],
    [`你曾在哪個實際情況見到「${zh}」的用途？那次經歷令你想在這門課程練習甚麼？`,`When have you seen an application of ${en}, and what did that experience make you want to practise in this programme?`],
    [`報讀這門課程前，你本來對「${zh}」有甚麼看法？講一個改變你看法、令你想學下去的經歷。`,`What did you used to think about ${en}? Describe an experience that changed your view and made you want to study it further.`],
  ][set];
  const experience = [
    [`講一次需要你記錄過程的習作或活動。哪項記錄可以幫你處理「${zh}」一類問題？`,`Describe a task or activity where you had to keep a record. Which part of it could help with a problem in ${en}?`],
    [`講一件你收到意見後有作修改的事。如果把這個經驗用於「${zh}」，你會保留哪個做法？`,`Describe a change you made after feedback. Which part of your approach would you carry into a task in ${en}?`],
    [`講一次你需要在有限時間內作選擇的經歷。如果這是「${zh}」的練習，你會怎樣交代當時的取捨？`,`Describe a decision you made under time pressure. If it were in a ${en} exercise, how would you explain the trade-off?`],
  ][set];
  const study = [
    [`要掌握「${zh}」的一項基本技巧，你會設計甚麼入門練習，以及用哪項成果判斷自己可以進入下一步？`,`Design a beginner exercise for one skill in ${en}. What would show you are ready to move on?`],
    [`一份「${zh}」的入門練習結果同你預期不同。你會怎樣將下一週的學習時間分配給重做、查證及問老師？`,`A first exercise in ${en} gives an unexpected result. How would you divide next week's study time between retrying, checking sources and asking a tutor?`],
    [`如果只能帶一份「${zh}」的習作去見導師，你會帶甚麼，想導師針對哪一步給你意見？`,`If you could bring one piece of ${en} work to a tutor, what would you bring and which step would you ask about?`],
  ][set];
  const scenario = [
    ["如果你是負責記錄的同學，會先核對甚麼，為甚麼？","You are responsible for the notes. What would you check first and why?"],
    ["小組只有十分鐘可試一個改善方法。你會試甚麼，怎樣判斷有沒有用？","Your group has ten minutes to test one change. What would you try and how would you judge whether it helped?"],
    ["你要向沒有看過現場的同伴交接。哪些資料應該先講，哪些要標明仍未確認？","You are handing over to someone who did not see the situation. What would you tell them first and what would you mark as unconfirmed?"],
  ][set];
  const project = [
    ["如果要把這情況變成小組習作，你會控制哪一項條件，又會如何安排第二次比較？","Turn this situation into a group project. What condition would you control and how would you arrange a second comparison?"],
    ["如果要向導師交一頁小組方案，你會交代哪項限制、以及用甚麼結果驗證方案？","For a one-page project proposal, what limitation would you report and what result would you use to test the plan?"],
    ["初步試行後同伴建議同時改兩樣做法。你會先改哪一樣，又會留下甚麼讓下一組可以重做？","After a pilot, a teammate suggests changing two things. What would you change first and what would you document so another group can repeat it?"],
  ][set];
  const evidence = [
    ["如果有兩份說法互相矛盾，你會對照哪項原始紀錄，並如何交代未能核實的部分？","If two accounts conflict, what original records would you compare and how would you report anything you cannot verify?"],
    ["如果有人只用第一次結果支持一個結論，甚麼補充資料最可能令你改變判斷？","Someone draws a conclusion from the first result alone. What additional evidence would be most likely to change your judgement?"],
    ["如果兩組交來的結果用不同尺度或分類，你會怎樣判斷是否可以直接比較？","If two groups submit results measured or classified differently, how would you decide whether the results are comparable?"],
  ][set];
  const group = [
    ["同伴想即時交結果，你認為仍要查證。交付時間不變，你會如何安排取捨和分工？","A teammate wants to submit now and you want to verify the result. How would you agree on priorities and split the work with the deadline fixed?"],
    ["兩個組員提出不同做法，且只能試一次。你會用甚麼方式令兩人的理據都獲考慮？","Two teammates suggest different approaches and there is time for only one trial. How would you make sure both arguments were considered?"],
    ["你接手另一組的紀錄，但組內對成功標準有分歧。你會如何令兩組使用同一準則？","You take over another group's records, but the teams disagree on success criteria. How would you arrive at a common standard?"],
  ][set];
  const closing = [
    [`臨完面試，你會怎樣向老師了解「${zh}」的首個實務活動或習作？`,`Before we finish, what would you ask about an early practical task or assignment in ${en}?`],
    [`你想預早適應「${zh}」的學習。你會問老師哪項具體準備最值得先做？`,`To prepare for studying ${en}, what specific question would you ask the panel about where to start?`],
    [`你較想了解自己如何改進「${zh}」的實作。你會怎麼問這課程如何安排示範或回饋？`,`What would you ask about demonstrations or feedback to help you improve in ${en}?`],
  ][set];
  const methodAnswer = [
    `我會先${stepZh}，留下可以由其他組員核對的記錄。`,
    `I'd first ${stepEn} and leave a record another teammate could verify.`,
  ];
  const inCase = ([zh, en]) => [`假設${caseZh}。${zh}`,`Suppose this happens: ${caseEn}. ${en}`];

  return {
    intro: prompt(...intro, "用自己做過的一步引入，交代觀察或結果。", `我會談一次和「${zh}」有關的學習經歷，講清自己做過的一步及驗證方法。`, `I would describe one learning experience relevant to ${en}, give a specific action I took and explain how I checked the result.`),
    motive: prompt(...motive, "用一個親身細節解釋學習動機。", `我曾發現同伴對同一份結果有不同理解。我想在「${zh}」練習用更清晰的記錄來檢查自己的判斷。`, `I saw teammates read the same result differently. In ${en}, I would like to practise keeping clearer records to check my own judgement.`),
    "motive-follow": prompt(
      ["哪個具體細節令你確定想深入研究這個問題？","你當時親手做過哪一步？那一步如何連到你想學的能力？","你之後做過甚麼去核對自己改變了的看法？"][set],
      ["What specific detail convinced you to look into this question?", "What did you do yourself and how does it connect to what you want to learn?", "What did you do afterwards to check your changed view?"][set],
      "回應剛才的例子，說清楚一項可觀察的細節。", "我會講出當時看到甚麼、自己做了甚麼，然後連到一項想繼續練習的能力。", "I'd say what I saw and what I did, then connect it to one skill I want to practise."),
    experience: prompt(...experience, "交代情況、自己的行動及結果。", "有次小組合併資料時，兩人的分類不同。我記低兩份表的定義，和組員先用一項記錄試做，再更新整份表。", "While combining group records, I noticed we used different categories. I documented both definitions and tested one record with my teammate before revising the table."),
    "experience-follow": prompt(
      ["另一個組員怎樣核對你留下的記錄？","收到意見後，你怎樣確認自己的修改真的有幫助？","你會保留哪一項當時未能驗證的假設，等下次再試？"][set],
      ["How could another teammate verify your record?", "How did you check whether the change you made after feedback helped?", "Which assumption would you carry forward to check the next time?"][set],
      "說明可以用甚麼記錄或比較方法求證。", "我會給另一組看當時的記錄及統一準則，用一個沒有參與過的例子確認他們可以獨立核對。", "I'd give another team our record and criteria and use an example they haven't seen to check that they can verify it independently."),
    "study-plan": prompt(...study, "定一個具體練習成果，交代如何獲得回饋。", `我會按「${zh}」選一個小任務，先留下初稿和一個卡住的位置，再用導師的回饋重做，對照兩次紀錄。`, `I'd pick one task in ${en}, keep the first attempt and note where I got stuck, then use feedback to retry and compare.`),
    scenario: prompt(...inCase(scenario), "提出優先行動及一項可核實的理由。", ...methodAnswer),
    "scenario-follow": prompt(
      ["如果第一項資料找不到，你會改查哪個替代來源？","如果十分鐘後結果仍不清楚，下一次測試你會調整哪一個條件？","如果接手的組員不同意你的優先次序，你會用哪條記錄說明？"][set],
      ["If the first record is unavailable, what alternative source would you check?", "If the result after ten minutes is inconclusive, what single condition would you change in the next test?", "If your teammate disagrees with your priority, what record would you use to explain it?"][set],
      "用另一項可查到的紀錄支持你的下一步。", ...methodAnswer),
    "course-case": prompt(
      `假設${projectContext.case[0]}。${project[0]}`,`Suppose this happens: ${projectContext.case[1]}. ${project[1]}`,
      "定出可以重做的試行方法和指標。",
      `我會先${projectContext.step[0]}，再用相同準則重做，記低兩次結果和未能控制的因素。`,
      `I'd first ${projectContext.step[1]}, then repeat using the same criteria and log both results and anything I couldn't control.`),
    evidence: prompt(
      `有同學交來一份關於「${zh}」的實習記錄，當中混合了觀察和推論。${evidence[0]}`,
      `A classmate submits a practice record about ${en} that mixes observations and interpretation. ${evidence[1]}`,
      "分清原始證據、測量條件和仍須查證的推論。", "我會逐項列出用來支持結論的原始資料，對照它們的時間、記錄方法和限制，再標示還需查證的地方。",
      "I'd list the records behind the conclusion, compare their dates, methods and limitations, then flag any gaps that still need checking."),
    collaboration: prompt(
      `你在「${zh}」的小組習作負責整合每位組員交來的結果。${group[0]}`,
      `You are combining your teammates' results for a group assignment on ${en}. ${group[1]}`,
      "提出分工、共同準則和最後確認的時間。", "我會請每人說明優先次序背後的理據，定出一項共同指標，一人核對記錄，一人整理，交付前一起複核。", "I'd ask each person to explain their priority, agree on a shared measure, divide verification and documentation, and review together before submitting."),
    closing: prompt(...closing, "問一項和課程實作或練習有關的具體問題。", `想請問「${zh}」的入門習作通常會給甚麼回饋，讓學生知道下一步應練習甚麼？`, `What feedback do students get on early ${en} assignments to help them decide what to practise next?`),
  };
}
