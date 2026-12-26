// Fictional practice handouts selected by the course catalogue's subject area.
function item(id,zh,en,aliases,followZh,followEn) {
  return {id,zh,en,aliases,follow:{zh:followZh,en:followEn}};
}
function handout(title,context,task,records) {
  return {title,context,task,records};
}

const handouts = {
  "資訊科技":handout(
    ["報名系統試用記錄","Sign-up system usability notes"],
    ["下星期報名大多由手機完成，小組只足夠時間優先修正一個問題。","Most applicants will sign up on a phone next week. The team has time to prioritise one fix."],
    ["你會優先跟進哪個測試發現？","Which finding would you follow up first?"],
    [
      item("A","電腦組有 18/20 人成功提交，主要卡在找「下一步」。","On desktop, 18/20 completed sign-up. The main difficulty was finding Next.",["18/20","finding next","找下一步","找「下一步」","搵下一步","搵「下一步」"],
        "手機用戶較多，你會如何驗證電腦組找按鈕的問題在手機上同樣出現？","Since most users are on phones, how would you test whether the desktop navigation issue affects them too?"),
      item("B","手機組有 9/20 人成功提交；表格清除了部分已填資料。","On mobile, 9/20 completed sign-up. The form cleared some entered data.",["9/20","cleared some entered data","清除了部分已填資料","清除咗部分已填資料"],
        "你會如何設計重測，確認修正表格後手機組的完成率有提高？","How would you design a retest to check whether fixing the form improves mobile completion?")
    ]),
  "工程":handout(
    ["橋樑模型試驗摘錄","Bridge model test notes"],
    ["小組想比較兩個紙製橋樑模型，選一款進一步測試。","Your team wants to compare two paper bridge models and choose one for further testing."],
    ["你會建議先複核哪個結果？","Which result would you check again first?"],
    [
      item("A","甲模型放上同一砝碼試 3 次，中段平均下移 4 mm。","Model A sagged by an average of 4 mm over three trials with the same test weight.",["4 mm","4毫米","4mm"],
        "如果每次量度位置有少少偏差，你會如何讓 4 mm 的量度可以重做？","If the measuring point shifted slightly between trials, how would you make the 4 mm result repeatable?"),
      item("B","乙模型錄得下移 2 mm，但只試過一次，砝碼亦較輕。","Model B sagged 2 mm in one trial with a lighter weight.",["2 mm","2毫米","2mm","lighter weight","砝碼亦較輕"],
        "如果要用乙模型的結果和甲模型比較，你會先統一哪項測試條件？","What condition would you standardise first before comparing the result for Model B with Model A?")
    ]),
  "建築及物業":handout(
    ["物業巡查摘要","Property inspection brief"],
    ["管理處今朝只得一隊人巡查，需要排先後。","The building office has one inspection team available this morning and needs to set a priority."],
    ["你會先安排巡查哪個位置？","Which location would you arrange to inspect first?"],
    [
      item("A","升降機大堂照明偏暗，管理處收到 6 宗報告，全部來自同一層。","Six reports mention poor lighting at the lift lobby. All six are from the same floor.",["6 宗","6宗","six reports","同一層","same floor"],
        "你會如何核對 6 宗報告是同一盞燈的問題，定係涉及多個位置？","How would you check whether the six reports refer to the same light or to several locations?"),
      item("B","走廊地面積水有 2 宗報告；這條走廊是通往出口的唯一通道。","Two reports mention water on the floor of the only corridor leading to the exit.",["2 宗","2宗","two reports","only corridor","唯一通道"],
        "知道該度係唯一通道之後，你想即場再核實哪一項資料先定優先次序？","Given that it is the only route, what would you verify on site before confirming your priority?")
    ]),
  "理學及環境":handout(
    ["校園水質觀察表","Campus water observation notes"],
    ["課堂小組想判斷兩個觀察點的水有沒有同樣清澈。","A class wants to check whether water appears equally clear at two observation points."],
    ["你會用哪份記錄定下一輪觀察的方法？","Which record would you use to plan the next round of observations?"],
    [
      item("A","西面觀察點連續 3 日下午記錄，清晰度都標成「可見杯底」。","The west point was logged on three afternoons. The bottom of the sample cup was visible each time.",["3 日","3日","three afternoons","可見杯底","bottom of the sample cup"],
        "如果東面只在早上觀察過，你會如何安排重看才可以公平比較兩個位置？","If the east point was observed only in the morning, how would you arrange a fair comparison?"),
      item("B","東面觀察點只記錄 1 次，當日剛下過雨，杯底看不清。","The east point was logged once, just after rain. The bottom of the sample cup was hard to see.",["1 次","1次","logged once","下過雨","after rain"],
        "你會加哪一項記錄，才可以分辨雨後變化與位置差異？","What additional observation would help distinguish an effect of rain from a difference between the sites?")
    ]),
  "醫療及健康":handout(
    ["模擬照顧交接記錄","Simulated care handover notes"],
    ["兩組同學試用唔同交接方式，導師想選一個方法再試。","Two student groups tried different handover methods. Their instructor wants to choose a method for a further trial."],
    ["你會建議先跟進哪個方法？","Which method would you suggest following up first?"],
    [
      item("A","書面清單交代了 6/8 個重點，沒有記下覆診時間。","The written checklist covered 6/8 items and omitted the follow-up appointment time.",["6/8","覆診時間","appointment time"],
        "如果保留書面清單，你會如何核對遺漏了的覆診時間有沒有補上？","If you keep the written checklist, how would you check that the missing appointment time is added?"),
      item("B","接手同學用自己的話覆述，交代了 8/8 個重點；只試過一次。","When the receiving student repeated the handover in their own words, 8/8 items were covered. This was tried once.",["8/8","in their own words","自己說話"],
        "如果換另一組同學試，你會記錄哪項結果先知道 8/8 可唔可以重現？","What would you record with another group to check whether the 8/8 result can be repeated?")
    ]),
  "商業及金融":handout(
    ["校園活動試辦預算","Campus event pilot budget"],
    ["活動試辦有 HK$450 預算，至少要預備 30 份物資。","The event pilot has a budget of HK$450 and needs at least 30 sets of supplies."],
    ["你會向活動小組推薦哪個方案？","Which option would you recommend to the event team?"],
    [
      item("A","方案甲報價 HK$420，足夠 30 份，報價包括送貨。","Option A costs HK$420 for 30 sets, including delivery.",["420","30 份","30份","30 sets","包括送貨","including delivery"],
        "如果最終要增加 5 份物資，你會向供應商查證哪個價錢先決定？","If you need five extra sets, what would you confirm with the supplier before finalising the order?"),
      item("B","方案乙報價 HK$480，足夠 40 份，報價未包括送貨。","Option B costs HK$480 for 40 sets, excluding delivery.",["480","40 份","40份","40 sets","未包括送貨","excluding delivery"],
        "如果想保留方案乙，你會如何確認實際總額可唔可以回到預算之內？","If you want to keep Option B, how would you check whether its full cost could fit within the budget?")
    ]),
  "航空、物流及旅遊":handout(
    ["兩條接駁路線試行記錄","Shuttle route trial notes"],
    ["活動接駁車需要準時到站，營運小組想選一條較穩定的路線。","The event shuttle needs to arrive on time. The operations team wants the more reliable route."],
    ["你會向營運小組推薦哪條路線？","Which route would you recommend to the operations team?"],
    [
      item("A","甲線平均需時 28 分鐘，5 次中有 4 次準時。","Route A averaged 28 minutes and was on time on 4/5 runs.",["28 分鐘","28分鐘","28 minutes","4/5","5 次中有 4 次","5次中有4次"],
        "如果甲線第一次遲到，你會核對哪項交接記錄去找出延誤原因？","If Route A runs late on its next trip, which handover record would you check to locate the delay?"),
      item("B","乙線平均需時 24 分鐘，5 次中只有 2 次準時。","Route B averaged 24 minutes and was on time on only 2/5 runs.",["24 分鐘","24分鐘","24 minutes","2/5","5 次中只有 2 次","5次中只有2次"],
        "如果要了解乙線為甚麼平均快但準時率低，你會再睇哪一項行程資料？","What additional journey data would help explain why Route B is quicker on average but less punctual?")
    ]),
  "設計、媒體及表演":handout(
    ["活動導向圖示試閱記錄","Event wayfinding prototype notes"],
    ["設計小組想選一款圖示畀第一次入場的參加者用。","A design team needs a sign for visitors arriving at the venue for the first time."],
    ["你會推薦哪款圖示再試？","Which sign would you recommend for the next trial?"],
    [
      item("A","圖示甲有 9/12 人一次就找到出口，但兩位表示細字難讀。","With Sign A, 9/12 found the exit on the first try, but two reported that the small print was hard to read.",["9/12","細字","small print"],
        "如果你放大細字，你會如何驗證可讀性改善之餘，指示仍然容易跟？","If you enlarge the small print, how would you check that the sign is both easier to read and still easy to follow?"),
      item("B","圖示乙有 6/12 人一次就找到出口，更多人說文字易讀，但有幾位轉錯轉角。","With Sign B, 6/12 found the exit on the first try. More found the text readable, but several missed a turn.",["6/12","轉角","missed a turn"],
        "如果你只可以調整一個設計元素，你會改哪一項去處理轉錯轉角的問題？","If you could change just one design element, what would you adjust to address the missed turn?")
    ]),
  "教育及社會服務":handout(
    ["小組活動試行觀察","Group activity pilot observations"],
    ["小組想改良活動，令初次參加的同學比較容易完成。","The team wants to make an activity easier for first-time participants to complete."],
    ["你會保留哪一項做法再試？","Which approach would you keep for a further trial?"],
    [
      item("A","有示範組有 16/20 人完成活動，但完成前可以問導師。","With a demonstration, 16/20 finished. Participants were allowed to ask the tutor questions.",["16/20","問導師","ask the tutor"],
        "你會如何區分完成率受示範影響，定係受導師即場提示影響？","How would you separate the effect of the demonstration from the tutor's in-session help?"),
      item("B","只睇圖卡組有 13/16 人完成活動，過程沒有額外提示。","With picture cards alone, 13/16 finished without extra hints.",["13/16","圖卡","picture cards"],
        "你會記下哪項具體行為，去了解圖卡在哪一步幫到參加者？","What specific behaviour would you record to identify where the cards helped participants?")
    ]),
  "人文、語言及社會科學":handout(
    ["社區歷史資料摘錄","Community history source extracts"],
    ["小組想了解街市搬遷前後，小販如何看待生意變化。","The team wants to understand how traders saw changes to their business around a market relocation."],
    ["你會先翻查哪份資料去了解小販當時的觀點？","Which source would you examine first for traders' views at the time?"],
    [
      item("A","1987 年社區訪談記下搬遷前 5 位小販的意見，全屬同一條街。","Interviews from 1987 record the pre-move views of five traders, all from the same street.",["1987","同一條街","same street"],
        "如果訪談只來自一條街，你會去邊度補找不同小販的說法？","If the interviews cover only one street, where would you look for other traders' views?"),
      item("B","1994 年報章回顧列出搬遷前後 12 間舖的數字，但沒有直接引述小販。","A 1994 newspaper review gives figures for 12 shops before and after the move, without quoting any traders.",["1994","12 間","12間","12 shops","沒有直接引述","without quoting"],
        "知道報章有數字但無小販原話，你會如何使用這份資料同訪談互相核對？","How would you cross-check the newspaper's figures against interview evidence when the article gives no direct quotes?")
    ]),
  "跨學科及通識":handout(
    ["開放日入場流程記錄","Open-day entry observations"],
    ["小組想縮短開放日入場隊伍，手上有兩次試行記錄。","The team wants to reduce the open-day entry queue and has records from two trials."],
    ["你會優先核對哪份記錄，再決定是否需要改流程？","Which record would you check first before deciding whether to change the process?"],
    [
      item("A","舊流程在中午量度，平均等候 13 分鐘。","The old process was measured at noon, with an average wait of 13 minutes.",["13 分鐘","13分鐘","13 minutes","中午","at noon"],
        "如果要用 13 分鐘做比較基準，下次你會點選量度時段？","If you use 13 minutes as a baseline, how would you choose the next time window?"),
      item("B","新流程在早上量度，平均等候 7 分鐘。","The new process was measured in the morning, with an average wait of 7 minutes.",["7 分鐘","7分鐘","7 minutes","早上","in the morning"],
        "你會收集甚麼相同條件下的資料，核實 7 分鐘是否真的反映流程改善？","What would you collect under comparable conditions to check whether the seven-minute wait reflects a real improvement?")
    ])
};

const subjectHandouts = {
  "人工智能及數據科學":handout(
    ["報名查詢分類測試","Enquiry classifier test notes"],
    ["同一個分類器要整理活動查詢，測試組按入件方式分開記錄。","The same classifier sorts event enquiries. The test team recorded results by submission channel."],
    ["你會先處理哪組的錯誤？","Which group of errors would you investigate first?"],
    [
      item("A","表格查詢分類正確 19/20 次，每則查詢都有完整類別可供核對。","Form enquiries were classified correctly in 19/20 cases. Each had a complete category label to check against.",["19/20","完整類別","complete category label"],
        "你會怎樣確認標籤齊全的測試結果亦適用於資料較少的查詢？","How would you test whether this result also applies when enquiries have less information?"),
      item("B","短訊查詢分類正確 11/20 次，其中有些訊息只寫一兩個字。","Text-message enquiries were classified correctly in 11/20 cases. Some messages consisted of just one or two words.",["11/20","一兩個字","one or two words"],
        "你會如何分辨錯誤是因為訊息太短，還是測試分類本身不一致？","How would you distinguish errors caused by short messages from inconsistent reference labels?")
    ]),
  "會計及審計":handout(
    ["學生義賣結算摘錄","Student fundraiser reconciliation notes"],
    ["小組打算提交結算表，交表前只夠時間先查一項差異。","A team is about to submit its reconciliation and has time to investigate one discrepancy first."],
    ["你會先追查哪項差異？","Which discrepancy would you investigate first?"],
    [
      item("A","入賬現金 HK$360，點算時只有 HK$340。","Cash recorded was HK$360; the cash count was HK$340.",["360","340","cash count","點算"],
        "你會對照哪份原始記錄來解釋現金與表格的差額？","What original record would you compare with the cash count to explain the discrepancy?"),
      item("B","電子付款表合計 HK$520，其中有一筆交易編號重複。","The electronic payment sheet totals HK$520 and contains one duplicate transaction ID.",["520","交易編號重複","duplicate transaction id"],
        "在更改合計之前，你會怎樣核實重複的交易編號是否重覆入賬？","Before changing the total, how would you check whether the duplicate ID represents a double entry?")
    ]),
  "新聞、傳理及數碼媒體":handout(
    ["校園告示來源摘錄","School announcement source notes"],
    ["採訪小組要發一則場地改動消息，讀者會按貼文安排出發。","A reporting team needs to announce a venue change. Readers will use the post to plan their journey."],
    ["刊出前你會優先核對哪個來源？","Which source would you verify first before publishing?"],
    [
      item("A","主辦方上午 9:15 發出場地通知，寫明活動移至禮堂。","At 09:15 the organiser issued a notice saying the event had moved to the hall.",["9:15","09:15","禮堂","the hall"],
        "如果主辦方稍後再更新通知，你會怎樣確保讀者看到的是最新版本？","If the organiser updates the notice again, how would you make sure readers receive the latest version?"),
      item("B","中午有帳號轉發舊場地圖片，貼文已獲 120 次分享。","At noon an account reposted an image of the former venue. The post has 120 shares.",["120","舊場地圖片","former venue"],
        "面對已廣傳的舊圖片，你會怎樣向讀者交代自己核實過的資料？","Given the widely shared old image, how would you communicate what you verified to readers?")
    ])
};

function materialPrompt(material,zh,en,next,guideZh,guideEn) {
  return {material,zh,en,meaning:zh,choices:[],answer:{next,zh:guideZh,en:guideEn}};
}

export function materialQuestions({area,subject},set) {
  const material = subjectHandouts[subject] ?? handouts[area] ?? handouts["跨學科及通識"];
  const alternate = set % 2 === 1;
  const [zh,en] = alternate ? [
    "你會用哪一項資料支持一個初步判斷？請說明你引用的細節，以及這個判斷有甚麼限制。",
    "Which detail would you use to support a provisional judgement? Cite it and explain one limitation."
  ] : [
    material.task[0] + "請引用資料 A 或 B 的一個具體數字或觀察，解釋你的判斷。",
    material.task[1] + " Cite one specific figure or observation from record A or B to explain your judgement."
  ];
  const clarification = alternate
    ? ["選資料 A 或 B 中的一個細節，用它提出一個初步判斷，再指出這項資料有甚麼限制。",
      "Choose one detail from record A or B. Use it to make a provisional judgement and name one limitation."]
    : ["回應老師剛才要求你作的選擇，再用資料 A 或 B 的一個數字或觀察解釋原因。",
      "Make the choice the question asks for, then support it with one figure or observation from record A or B."];
  const evidence = materialPrompt(material,zh,en,"引用材料中的一項具體資料，再說明它如何支持你的判斷。",
    "指出資料 A 或 B 的一個數字或觀察，連到你的選擇，再交代資料的限制。",
    "Name one figure or observation from A or B, link it to your choice and explain a limitation.");
  return {
    evidence:{...evidence,clarification},
    "evidence-follow":materialFollowUp(material,undefined,alternate)
  };
}

function normalizeCitation(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/\b(?:out of|of)\b\s*(?=\d)/gu,"/")
    .replace(/\s*\/\s*/gu,"/").replace(/\s+/gu," ");
}

export function citeMaterial(material,text,selected) {
  const answer = normalizeCitation(text);
  const references = [];
  const explicit = /(?:資料|記錄|紀錄|方案|選項|圖示|(?:^|\b)(?:record|source|row|option|entry|model|route|sign)\b)\s*[:：]?\s*([ab甲乙])(?![a-z0-9])/gu;
  for (const match of answer.matchAll(explicit)) {
    const id = match[1] === "a" || match[1] === "甲" ? "A" : "B";
    references.push({id,index:match.index});
  }
  for (const record of material.records) {
    for (const alias of record.aliases) {
      const escaped = normalizeCitation(alias).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
      const match = new RegExp(`(?<![a-z0-9/])${escaped}(?![a-z0-9/])`,"u").exec(answer);
      if (match) references.push({id:record.id,index:match.index,detail:alias});
    }
  }
  references.sort((left,right) => left.index - right.index);
  const cited = references[0];
  if (!cited) return material.records.some(record => record.id === selected) ? {id:selected} : undefined;
  const detail = references.find(reference => reference.id === cited.id && reference.detail)?.detail;
  return {id:cited.id,detail};
}

export function materialFollowUp(material,citation,alternate = false) {
  const record = material.records.find(item => item.id === citation?.id);
  const next = record
    ? "承接剛才引用的資料，交代一個可以核實判斷的具體做法。"
    : "先指出資料 A 或 B 的一個數字或觀察，再解釋它與判斷的關係。";
  if (!record) return materialPrompt(material,
    alternate ? "請選一個你想先核對的材料細節，說明核對結果會如何影響你的判斷。"
      : "你可以指出資料 A 或 B 的一個具體數字或觀察，解釋它如何支持你的判斷嗎？",
    alternate ? "Choose one detail you would verify first. How would the result change your judgement?"
      : "Which specific figure or observation in record A or B supports your judgement, and why?",next,
    "選一項看得見的資料，說明你用它來作甚麼判斷。",
    "Pick one figure or observation from the handout and explain the judgement it supports.");
  const {detail} = citation;
  const contextOnly = detail && !/\d|six reports|two reports|three afternoons|logged once/u.test(detail);
  const zh = detail ? `你引用了資料 ${record.id} 的「${detail}」。` : `你引用了資料 ${record.id}。`;
  const en = detail ? `You cited “${detail}” from record ${record.id}. ` : `You referred to record ${record.id}. `;
  const follow = materialPrompt(material,
    zh + (contextOnly ? "如果這個觀察無法確認，你會如何調整判斷？" : record.follow.zh),
    en + (contextOnly ? "How would your judgement change if that observation could not be confirmed?" : record.follow.en),next,
    "講清楚你想再核對甚麼，以及核對結果會如何影響原本的判斷。",
    "Say what you would check and how the result could change your judgement.");
  return {...follow,personalized:true,clarification:contextOnly
    ? ["假設剛才引用的那項觀察無法核實，說明你會保留、改變還是暫緩原本的判斷，以及原因。",
      "Assume the specific observation you cited cannot be verified. Explain whether you would keep, change or suspend your judgement, and why."]
    : [`只需回到你引用的資料 ${record.id}，說明你會採取哪一項核對或重試步驟，並講清楚想確認甚麼。`,
      `Stay with record ${record.id}. Describe the specific check or retest asked for and what it should confirm.`]};
}
