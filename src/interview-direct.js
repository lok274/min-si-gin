// The catalogue also contains prior-year iPASS records. Keep their context
// visible without assigning the current intake's status or calendar to them.
const intake = "2027/28";
const sfu = ["聖方濟各大學 · 本地生入學面試", "https://sfu.edu.hk/tc/admission/admission/index.html"];
const sfuSub = ["副學位入學要求及面試", "https://www.sfu.edu.hk/tc/admission/admission/sub-degree/index.html"];
const sfuDegree = ["自資學士一年級入學要求", "https://www.sfu.edu.hk/tc/admission/admission/ug-first-year/index.html"];
const sfuForms = ["社會科學面試附加資料表", "https://sfu.edu.hk/en/admission/admission/download-additional-information-sheet/index.html"];
const chuList = ["珠海 · 2027/28 可供申請學士課程", encodeURI("https://www.chuhai.edu.hk/榮譽學士學位")];
const chuDse = ["珠海 · 文憑試入學常見問題 4、13", encodeURI("https://www.chuhai.edu.hk/香港中學文憑-0")];
const twc = ["東華學院 · 直接申請面試時間表", "https://www.twc.edu.hk/en/Administration_Units/reg/our_service/prospective_students/application_procedure"];
const twcFaq = code => ["東華學院 · 課程面試問答", "https://www.twc.edu.hk/tc/Programmes/" + code + "/faq_and_other_information"];

function details(kind, note, ...sources) {
  return {kind, note, sources};
}

function francis(title) {
  if (title === "音樂研習高級文憑")
    return {...details("assessment", "音樂程度可用英國皇家音樂學院聯合委員會術科六級或以上、認可同等成績，或通過校內試音面試證明。文憑試音樂科成績良好者亦可獲考慮。", sfuSub, sfu), tags:["audition"]};
  if (title === "社會工作高級文憑" || title === "社會科學學士") {
    const form = title === "社會工作高級文憑"
      ? "一般申請人用表格 1C，成年申請人用 2C。"
      : "心理學、社會工作及社會關懷的一般申請人分別用表格 1B、1C 及 1D，成年申請人用 2B、2C 及 2D。";
    return details("invited", "獲邀者須於面試當日在入學申請系統上載已填妥的附加資料表。" + form, sfuForms, sfu);
  }
  if (title === "數碼娛樂科技理學士")
    return details("unknown", "自資一年級入學頁只列人工智能及數碼娛樂兼讀制。未確認原名全日制直接申請的面試安排。", sfuDegree, sfu);
  if (title === "犯罪及安保科學學士")
    return details("invited", "自資學士一年級按甄選通知。循成年申請途徑者必須通過面試，並提交個人自述、僱主推薦信及工作證明。", sfuDegree, sfu);

  const degree = ["工商管理學士","幼兒教育學士","語言及文化文學士"].includes(title);
  const sub = ["設計學","普通科護理學","電影與媒體製作","健康護理","款待管理學","配藥","人工智能及資訊通訊科技",
    "翻譯科技與現代語言","犯罪及安保科學","人本服務","幼兒教育"].some(name => title === name + "高級文憑");
  if (degree || sub || title === "商務學副學士") {
    const scope = title === "普通科護理學高級文憑" ? "適用於 SSSDP 普通科護理學 HDEN。" : "";
    return details("invited", scope + "直接申請獲甄選者會收到電郵、短訊或電話通知，來電一般以 3702 或 3653 開首。請按時出席，缺席者不獲考慮。", degree ? sfuDegree : sfuSub, sfu);
  }
}

function metropolitan(title, code) {
  const mental = code === "HDNMF1" || (!code && title === "精神科護理學高級文憑");
  if (mental || code === "HDNGF1" || (!code && title === "普通科護理學高級文憑")) {
    const scope = mental ? "精神科護理學 SSSDP 學額（HDNMF1）" : "普通科護理學自資學額（HDNGF1）";
    return details("none", "都大護理學高級文憑招生頁列明毋須面試。此項適用於直接申請" + scope + "。",
      ["都大護理學高級文憑 · Admission Interview", "https://admissions.hkmu.edu.hk/sd-nhs/"]);
  }
  if (["創意文化及藝術實踐","土木工程及可持續發展","健康及分子檢測","醫療護理","度假區及主題樂園管理",
    "旅遊及航空業","旅遊及款待業"].some(name => title === name + "高級文憑"))
    return details("unknown", "2027/28 資助名單只確認副學位資助學額。請向都大李嘉誠專業進修學院（LiPACE）確認此課程是否需要面試及面試日期。",
      ["都大 · 2027/28 副學位資助及申請途徑","https://admissions.hkmu.edu.hk/tc/ug/student-finance/government-subsidies/"]);
  if (title === "雙語研究及應用戲劇語言研究榮譽學士")
    return details("unknown", "都大本科直接申請指引列明獲甄選者會收到電郵及短訊。此課程的招生學年及個別面試要求尚待核實。",
      ["都大本科直接申請指引","https://admissions.hkmu.edu.hk/ug/online-application/"]);
}

function chuHai(title) {
  if (title === "建築學高級文憑")
    return details("invited", "2027/28 建築學高級文憑只接受本地生申請，合適者須面試，安排由學院以電郵通知。",
      ["珠海 · 建築學高級文憑", encodeURI("https://chuhai.edu.hk/建築學高級文憑")]);
  if (title === "建築學理學士")
    return details("unknown", "本地建築學 SSSDP 一年級須經聯招 JSSC02 報讀。未核實另設自資直接申請面試。", chuDse);
  if (["資訊科學理學士","中文文藝創作文學士","英國語文文學士"].includes(title))
    return details("unknown", "未見此課程名稱列於 2027/28 可供申請學士名單，請先向學院確認開班及面試安排。", chuList);
  if (["土木工程工學士","建造工程及管理工學士","中國文學文學士","傳播及數碼媒體文學士","犯罪學及刑事司法文學士",
    "工商管理學學士","會計及銀行商學士","金融及資訊管理工商管理學士","金融及資訊管理學工商管理學士","財務金融學工商管理學士"].includes(title))
    return details("invited", "2027/28 文憑試自資學士一年級按甄選安排面試，獲選者須出席。日期及形式以學院電郵為準。", chuDse, chuList);
}

function tungWah(title) {
  if (["健康科學高級文憑","護理學高級文憑"].includes(title)) {
    const window = title === "護理學高級文憑" ? "3 至 5 月" : "12 月至翌年 7 月";
    return details("invited", "直接申請可憑文件及成績獲取錄。獲甄選面試者會收到電郵，院校時間表暫列每年 " + window + "，實際場次以通知為準。",
      ["東華學院 · 2027/28 招生章程第 17 題","https://www.twc.edu.hk/uploads/files/admission/2027-28_Prospectus.pdf#page=34"], twc);
  }
  if (["幼兒教育教育學士","幼兒教育高級文憑"].includes(title))
    return details("unknown", "幼兒教育課程問答未標明學年。學士及高級文憑均列明須面試，合資格同時報讀兩者只須面試一次，請確認本屆安排。", twcFaq("beece"), twcFaq("hdece"));
  if (["應用心理學社會科學學士","心理學高級文憑"].includes(title))
    return details("unknown", "課程問答未標明學年。如獲邀面試，可準備例子說明對心理學的興趣、學習熱誠、成熟度和溝通能力。", twcFaq(title.startsWith("應用") ? "bssap" : "hdpsy"), twc);
  if (["生物醫學理學士","法證生物醫學理學士","社商企業持續發展管理學學士"].includes(title))
    return details("unknown", "學院直接申請指引未列此課程的指定學年及場次。一般按成績及個人陳述審核，獲甄選者會收到面試電郵。", twc);
}

function hangSeng(title) {
  let arrangement;
  if (title === "英國語文學士") arrangement = "英國語文設筆試及面試。";
  else if (title === "商務翻譯學士") arrangement = "商務翻譯的筆試和面試均按個別情況安排。";
  else if (["新聞及傳播學士","融合媒體及傳播科技文學士","中文文學士","亞洲研究社會科學學士","哲學、政治與經濟社會科學學士"].includes(title))
    arrangement = "獲甄選者須參加面試。";
  else if (["藝術及文化傳播文學士","文化及創意產業文學士","心理學文學士","綜合工商管理學士"].includes(title) ||
    ["企業管治與合規","經濟學","金融及銀行學","金融分析及金融科技","環球商業管理","人力資源管理","管理學","市場學","專業會計學"].some(name => title === name + "工商管理學士"))
    arrangement = "面試按個別情況安排。";
  if (arrangement)
    return details("unknown", "文憑試自資學士一年級評核表未標明學年。" + arrangement + "請查閱電郵及恒生大學本科入學申請系統。",
      ["恒生大學 · 自資學士一年級評核表","https://admission.hsu.edu.hk/undergraduate-admissions/year-1-entry/hkdse-self-financing/assessment/"]);
}

function lingnan(title) {
  if (title === "工商管理學士-風險及保險管理")
    return details("unknown", "自資課程頁未註明適用學年。初步獲選者可能按個別情況獲安排面試。",
      ["嶺大 · 自資風險及保險管理入學要求","https://www.ln.edu.hk/cht/orm/rim-sf/admission"]);
  if (title === "商業心理學社會科學學士")
    return details("unknown", "2026/27 直接申請獲初步甄選者須面試，2027/28 面試安排仍待核實。",
      ["嶺大 · 商業心理學入學要求","https://www.ln.edu.hk/psy/bpsy/adm/requirements"]);
  if (title === "環球經濟與銀行社會科學學士")
    return details("unknown", "環球經濟與銀行課程頁列出 2026 年的申請期限，未確認新學年的個別面試安排。",
      ["嶺大 · 環球經濟與銀行招生頁","https://www.ln.edu.hk/econ/bgeb/admission/admission-information"]);
  if (title === "工商管理學士")
    return details("unknown", "高年級申請指引提及可能舉行面試，未能確認本課程的入學年級及面試要求。請先核對申請途徑。",
      ["嶺大 · 高年級入學問答","https://www.ln.edu.hk/admissions/ug/page/detail/274"]);
}

function shueYan(title) {
  if (!["社會學社會科學學士","社會工作學士","心理學社會科學學士","法證及偵緝心理學社會科學學士","輔導及心理學社會科學學士",
    "藝術、文化及科技社會科學學士","法律與商業商學士","會計學商學士","工商管理學學士-人力資源管理與應用心理學",
    "工商管理學學士-數碼市場學","工商管理學學士","媒體設計與虛擬實境科技文學士","新聞與傳播文學士","英國語言文學文學士",
    "歷史學文學士","經濟及金融學文學士","中國語言文學文學士"].includes(title)) return;
  const language = ["社會工作學士","歷史學文學士","中國語言文學文學士","輔導及心理學社會科學學士"].includes(title);
  return details("unknown", "樹仁 2026/27 本科一般毋須面試，個別申請人另獲通知。" +
    (language ? "有華語元素的課程或會要求非華語或非粵語申請人參加面試或筆試。" : "") + "2027/28 安排待核實。",
    ["樹仁 · 入學問答第 32 題","https://uao.hksyu.edu/zh/application/FAQ"],
    ["樹仁 · 本地學生語文要求","https://uao.hksyu.edu/zh/student-admission/local"]);
}

function wollongong(title, row) {
  if (!["文學副學士(應用中文)","文學副學士(雙語傳意)(日語及中文)","文學副學士(雙語傳意)(韓語及中文)","文學副學士(專業英語傳意)",
    "工商管理副學士(會計學)","工商管理副學士(金融服務)","工商管理副學士(工商管理)","工商管理副學士(市場學)","文學副學士(視覺設計)",
    "工程學副學士","理學副學士(機場營運及航空物流)","理學副學士(航空及飛行)","理學副學士(媒體創作)","理學副學士(創意媒體)",
    "理學副學士(環境與永續發展)","理學副學士(人工智能系統)","理學副學士(雲端系統管理)","社會科學副學士","社會科學副學士(應用心理學)",
    "創意媒體製作高級文憑","社會工作高級文憑","日本研究文學士","中國語言文學及傳意文學士","金融學工商管理學士","社會工作社會科學學士"].includes(title)) return;
  const course = row.sources?.find(([,url]) => url.startsWith("https://www.uowchk.edu.hk/") && url.includes("/find-programmes/"));
  return details("unknown", "直接申請的面試由學院以電郵通知，獲邀時才須繳交報名費。課程頁未註明是否人人須面試，也未列明日期及形式。",
    ["伍倫貢 · 直接申請及面試通知","https://www.uowchk.edu.hk/s-21476/s-21868/s-21538/"],
    ...(course ? [["課程頁 · 報名費及面試通知", course[1]]] : []));
}

function thei(title, row) {
  if (!["ST125104","ST125111K","ST125206","DS125115","DS125108","DS125109","DS125113K","DS125116","ST125204",
    "ST125205","ST125207J","MH125104","MH125108","MH125109K","MH125110K"].includes(row.code) &&
    !["中藥藥劑學理學士[教學語言:中文(廣東話)]","酒店營運管理文學士[教學語言:中文(普通話)]","音樂科技文學士[教學語言:中文(普通話)]",
      "公共關係及國際項目管理文學士[教學語言:中文(普通話)]","數碼廣告文學士","檢測和認證理學士"].includes(title)) return;
  const page = row.sources?.find(([,url]) => url.startsWith("https://www.vtc.edu.hk/admission/tc/programme/"));
  return details("unknown", "VTC 中六直接申請如設面試，暫定於 2027 年 5 月舉行。2 月 28 日或之前申請並繳費者有機會獲邀，尚未確認本課程是否設面試。",
    ["VTC · 2027/28 中六申請及面試安排","https://www.vtc.edu.hk/admission/e-flipbook/FTS6-Prospectus-2027/154/"],
    ...(page ? [["VTC · 課程及入學要求", page[1]]] : []));
}

function lookup(row, title) {
  switch (row.institution) {
    case "聖方濟各大學": return francis(title);
    case "香港都會大學": return metropolitan(title, row.code);
    case "香港珠海學院": return chuHai(title);
    case "東華學院": return tungWah(title);
    case "香港恒生大學": return hangSeng(title);
    case "香港樹仁大學": return shueYan(title);
    case "香港伍倫貢學院": return wollongong(title, row);
    case "香港高等教育科技學院": return thei(title, row);
    case "嶺南大學": return lingnan(title);
    case "香港科技大學":
      if (row.code === "WBB" || (!row.code && title === "工商管理學士(全球商業管理)"))
        return details("possible", "2027/28 全球商業管理（WBB）經 Common App 申請，須把 WBB 列為首選主修。招生委員會或會要求個人面試或補充資料。",
          ["科大 · WBB 申請及面試安排","https://wbb.hkust.edu.hk/admissions.html"],
          ["科大 · 全球商業管理課程名稱及代號","https://prog-crs.hkust.edu.hk/ugprog/2026-27/WBB"]);
  }
}

export function directDetails(row) {
  if (!row || row.archived || row.intake || /^JS/i.test(row.code ?? "")) return;
  const route = (row.route ?? "").replace(/非聯招|non[- ]?jupas/ig, "");
  if (/聯招|jupas/i.test(route)) return;
  const title = (row.title ?? "").normalize("NFKC").replace(/\s+|\(榮譽\)|課程$/g, "")
    .replace(/[–—]/g, "-").replace("缉","緝");
  const result = lookup(row, title);
  if (!result) return;
  // HDNGF1 has no catalogue year, but the nursing page explicitly identifies
  // the route and states that an admission interview is not required.
  if (row.year === intake || (!row.year && result.kind === "none")) return result;
  const scope = row.year ? "此項名錄屬 " + row.year + " 學年。" : "名錄未標明學年。";
  return {kind:"unknown", note:scope + result.note, sources:result.sources};
}
