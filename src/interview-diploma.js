// Local applicants, 2027/28. The catalogue also contains older awards and
// similarly named streams. Match only the institution and the relevant award.
const ordinaryHkccCodes = new Set([
  "8C108-BM", "8C111-PSY", "8C110-CLL", "8C110-EPC", "8C110-PR", "8C110-TI",
  "8C110-AA", "8C112-ENG", "8C112-IT", "8C112-SDS", "8C112-AS", "8C111-NS",
  "8C111-SPA", "8C108-NS", "8C108-ACC", "8C108-FIN", "8C108-HM", "8C108-HR",
  "8C108-IB", "8C108-LM", "8C108-MK", "8C108-TM", "8C106", "8C126",
])

function hkccDetails(code) {
  const sources = [["HKCC 2027/28 本地文憑試申請須知（第 1、3、4、6 頁）", "https://www.hkcc-polyu.edu.hk/admission/doc/Info_for_Applicants_hkdse.pdf"]]
  if (ordinaryHkccCodes.has(code)) {
    return {
      kind: "exception",
      note: "2027/28 本地應屆文憑試考生一般毋須面試。非本地生、年長生或需進一步審核者，仍可能獲邀面試、筆試或參加能力傾向測試。",
      sources,
    }
  }

  const design = /^8C113-(ADV|EI|MID|VC)$/.test(code)
  if (!design && code !== "8C123") return
  const requirement = design
    ? "首輪以設計學副學士組合為首志願，須面試並交個人作品集。院方有需要時會加設能力傾向測試。"
    : "首輪以社會工作高級文憑為首志願，經甄選者須參加面試及筆試。"
  return {
    kind: design ? "required" : "invited",
    tags: [design ? "portfolio" : "written"],
    note: "2027/28 本地應屆文憑試考生" + requirement + "優先處理申請截至 1 月 3 日。院方約於面試前一星期以電郵通知所屬場次。次輪或之後申請只在有需要時安排評核。",
    dates: [
      { date: "2027-01-03", label: "首輪優先處理申請截止" },
      { date: "2027-01-16", label: "首輪優先處理面試（按電郵安排）" },
      { date: "2027-02-20", label: "首輪一般處理面試（按電郵安排）" },
      { date: "2027-03-20", label: "首輪一般處理面試（按電郵安排）" },
      { date: "2027-06-01", end: "2027-06-02", label: "首輪一般處理面試（按電郵安排）" },
    ],
    sources,
  }
}

const vtcProgramme = new Map([
  ["CE114303", "tc/programme/ce114303-higher-diploma-in-social-work/"],
  ["AS114218", "tc/programme/as114218-higher-diploma-in-general-nursing-for-enrolled-nurse/"],
  ["HT114105", "tc/programme/ht114105-higher-diploma-in-sports-coaching/"],
  ["HT114114", "tc/programme/ht114114-higher-diploma-in-sports-management/"],
  ["HT114120", "en/programme/ht114120-higher-diploma-in-sports-performance-with-applied-technology-and-media/"],
])

function vtcDetails({ code, title, year }) {
  const base = "https://www.vtc.edu.hk/admission/"
  const path = vtcProgramme.get(code)
  if (!path) {
    if (year !== "2027/28" || !title?.includes("高級文憑") || !/^[A-Z]{2}11\d{4}[JK]?$/.test(code)) return
    return {
      kind: "unknown",
      note: "VTC 的 2027 年 5 月面試只適用於部分中六全日制課程。此課程未確認有面試，請登入中六入學申請平台查看個人通知。",
      sources: [["VTC 中六全日制課程申請流程", base + "e-flipbook/FTS6-Prospectus-2027/154/"]],
    }
  }

  const sources = [["VTC 課程入學條件", base + path]]
  if (code.startsWith("HT")) {
    return {
      kind: "assessment",
      tags: ["physical"],
      note: "申請人須通過基本體能測試。課程頁未列明另設入學面試，請按院方通知準備。",
      sources,
    }
  }
  return {
    kind: "required",
    note: "須通過面試。2027 年 2 月 28 日或以前交表並繳費，才有機會獲邀參加 5 月面試。一般於面試前兩天收到通知。其後申請者請參加 7 月統一收生計劃。",
    dates: [{ date: "2027-02-28", label: "爭取 5 月面試的交表及繳費限期" }],
    sources,
  }
}

// Use current programme links. Older catalogue links can point to a previous
// host, a redirect or a different award with the same subject name.
const ciePaths = new Map([
  ["健康科學高級文憑", "higher-diploma-health-sciences"],
  ["傳理學（副學士專修）", "associate-communication-creative-communication"],
  ["創意數碼媒體設計（副學士專修）", "associate-communication-creative-digital-media-design"],
  ["地理及資源管理（副學士專修）", "associate-science-geography-and-resources-management"],
  ["媒體傳播（副學士專修）", "associate-communication-media-communication"],
  ["實踐哲學（副學士專修）", "associate-social-sciences-practical-philosophy"],
  ["專業中文（副學士專修）", "associate-arts-chinese-professional-purposes"],
  ["專業傳意及英語研究（副學士專修）", "associate-arts-professional-communication-and-english-studies"],
  ["工商管理（副學士專修）", "associate-business-business-administration"],
  ["市場學（副學士專修）", "associate-business-marketing"],
  ["心理學（副學士專修）", "associate-social-sciences-psychology"],
  ["文化研究（副學士專修）", "associate-arts-cultural-studies"],
  ["新聞與文化傳播（副學士專修）", "associate-communication-news-and-cultural-communications"],
  ["旅遊及款待業管理高級文憑", "higher-diploma-tourism-and-hospitality-management"],
  ["會計學高級文憑", "higher-diploma-accounting"],
  ["歷史及香港研究（副學士專修）", "associate-social-sciences-history-and-hong-kong-studies"],
  ["營養與食物管理高級文憑", "higher-diploma-nutrition-and-food-management"],
  ["環境保育學（副學士專修）", "associate-science-environmental-conservation-studies"],
  ["生命科學（副學士專修）", "associate-science-life-science"],
  ["社會學與數碼社會（副學士專修）", "associate-social-sciences-sociology-and-digital-society"],
  ["社會工作高級文憑", "higher-diploma-social-work"],
  ["社會與健康研究（副學士專修）", "associate-social-sciences-society-and-wellness-studies"],
  ["藝術科技設計高級文憑", "higher-diploma-art-tech-design"],
  ["視覺藝術（副學士專修）", "associate-arts-visual-arts"],
  ["財務管理（副學士專修）", "associate-business-financial-management"],
  ["運動及康樂學（副學士專修）", "associate-social-sciences-sport-and-recreation-studies"],
  ["運動教練學及運動行政學高級文憑", "higher-diploma-sports-coaching-and-sports-administration"],
  ["電影、電視及數碼媒體學（副學士專修）", "associate-communication-film-television-and-digital-media-studies"],
  ["音樂學（副學士專修）", "associate-arts-music-studies"],
])

const unconfirmedCieSubjects = new Set([
  "金融科技", "健康科學", "營養與食物管理", "專業會計學", "旅遊及款待業管理",
  "創意媒體寫作", "新聞學", "應用社會服務", "社會及公共政策研究",
].map(subject => subject + "（副學士專修）"))

function cieDetails(title) {
  const guide = ["2027/28 副學士及高級文憑招生指引", "https://www.hkbucie.edu.hk/tc/admissions/associate-degree-higher-diploma-programme-admissions"]
  if (unconfirmedCieSubjects.has(title)) {
    return {
      kind: "unknown",
      note: "2027/28 招生清單未見同名副學士專修。請先向學院確認招生及面試安排，勿套用名稱相近的高級文憑或學士課程要求。",
      sources: [guide],
    }
  }
  const path = ciePaths.get(title)
  if (!path) return
  const sources = [
    ["浸大國際學院課程入學要求", "https://www.hkbucie.edu.hk/tc/programmes/" + path],
    guide,
  ]
  switch (title) {
    case "音樂學（副學士專修）":
      return {
        kind: "required", tags: ["audition"], sources,
        note: "須通過演奏面試。請先核對可選樂器或聲樂，以及英國皇家音樂學院八級術科或演奏等級、五級樂理或同等資歷要求。",
      }
    case "視覺藝術（副學士專修）":
      return {
        kind: "invited", tags: ["group", "portfolio"], sources,
        note: "入選者獲邀參加 3 至 6 人小組面試，面試時須提交個人作品。",
      }
    case "運動及康樂學（副學士專修）":
    case "運動教練學及運動行政學高級文憑":
      return { kind: "invited", sources, note: "以此課程或專修為首選，須在學院申請系統申報運動資歷及上傳證明。入選者獲邀面試。" }
    case "社會工作高級文憑":
      return { kind: "invited", sources, note: "入選者獲邀面試，日期及形式以個人通知為準。" }
    default:
      return { kind: "unknown", sources, note: "課程頁未列明本地文憑試申請人是否須面試。學院仍可能個別邀請，請留意通知。" }
  }
}

const hkuCourses = new Set([
  "文學副學士(英國語言及文學)", "雙語傳意研究（副學士專修）", "中國語言、文學及文化（副學士專修）",
  "英文及英語文學研究（副學士專修）", "人文學科（副學士專修）", "日本語及日本文化（副學士專修）",
  "韓語及韓國文化（副學士專修）", "工商管理副學士", "經濟學副學士",
  "中醫學副學士", "營養及食品科學副學士", "護理學副學士",
  "生物醫學科學副學士", "生物科學（副學士專修）", "化學（副學士專修）",
  "地球與環境科學（副學士專修）", "環境管理學（副學士專修）", "健康科學（副學士專修）",
  "物理學（副學士專修）", "統計學（副學士專修）", "檢測及認證（副學士專修）",
  "工程學副學士", "計算機工程學（副學士專修）", "計算機科學（副學士專修）",
  "電子工程學（副學士專修）", "文學副學士 (應用傳理)", "文學副學士 (法律學)",
  "地理副學士", "廣告及傳意（副學士專修）", "創意媒體及產業（副學士專修）",
  "公共場域的文化發展（副學士專修）", "媒體及文化研究（副學士專修）", "音樂（副學士專修）",
  "國際與公共事務（副學士專修）", "心理及全人健康（副學士專修）", "社會福利及社會行政（副學士專修）",
  "社會學（副學士專修）", "建築學高級文憑", "牙科衞生護理高級文憑",
  "航空及飛行高級文憑", "工程學高級文憑", "資訊科技高級文憑",
  "新媒體與傳播高級文憑",
])

function hkuDetails(title) {
  const base = "https://www2.hkuspace.hku.hk/cc/cht/"
  const sources = [["港大附屬學院申請程序", base + "admission/application-procedures/"]]
  if (["商業學高級文憑", "財務學（高級文憑專修）", "經濟學（高級文憑專修）", "市場學高級文憑"].includes(title)) {
    return {
      kind: "unknown",
      note: "2027/28 本地新生學費表未列出此高級文憑。請先核對當屆招生情況，再確認面試安排。",
      sources: [["港大附屬學院本地新生課程及學費表", base + "admission/tuition-fee-and-other-fees"], ...sources],
    }
  }
  if (title === "室內設計高級文憑" || title === "視像傳意高級文憑") {
    const slug = title === "室內設計高級文憑" ? "interior-design" : "visual-communication"
    return {
      kind: "required",
      tags: ["portfolio"],
      note: "課程頁要求合資格者帶簡單個人作品集出席入學面試，可包括素描、繪畫或相片。頁面未註明面試學年，請按當屆電郵確認。",
      sources: [["課程入學面試要求", base + "higher-diploma/" + slug], ...sources],
    }
  }
  if (hkuCourses.has(title)) {
    return {
      kind: "unknown", sources,
      note: "課程頁未明列入學面試要求。如有面試，學院會以電郵通知。2027 年 7 月及 8 月招生日有需要時可即日面試。",
    }
  }
}

const plkCourses = new Set([
  "應用社會科學副學士（商業心理學）", "應用社會科學副學士（輔導學）", "應用社會科學副學士（刑事司法及執法）",
  "應用社會科學副學士（數碼傳訊、公關及媒體實務）", "應用社會科學副學士（家庭與兒童福利服務）", "應用社會科學副學士（心理學）",
  "應用社會科學副學士（心理學及健康）", "應用社會科學副學士（青年與社會服務）", "會計學高級文憑 - 會計及銀行學",
  "會計學高級文憑 - 會計及財務策劃學", "會計學高級文憑 - 會計學", "人工智能驅動營銷與數碼媒體高級文憑",
  "商業管理學高級文憑 - 金融科技學", "商業管理學高級文憑 - 人力資源管理學", "商業管理學高級文憑 - 管理及電子商務學",
  "商業管理學高級文憑 - 管理及心理學", "商業管理學高級文憑 - 管理學", "商業管理學高級文憑 - 管理及商業法律學",
  "商業管理學高級文憑 - 管理及生成式人工智能學", "英語專業傳意高級文憑", "社區營養高級文憑",
  "食品健康及商業管理學高級文憑", "食物科學及食品安全高級文憑", "社區及基層醫療高級文憑",
  "應用健康及康復護理高級文憑", "社康照顧高級文憑", "醫療及保健產品管理高級文憑 - 醫療及保健產品",
  "醫療及保健產品管理高級文憑 - 醫療及保健服務", "酒店管理高級文憑", "旅遊、會展及節目管理高級文憑",
  "旅遊及酒店管理高級文憑", "應用智能科技高級文憑", "資訊科技及數據分析高級文憑",
  "職業安全、健康及環境高級文憑", "測量學高級文憑", "體育及康樂管理高級文憑",
  "運動教練學及運動表現高級文憑", "運動科學及復康高級文憑", "醫療及保健產品管理高級文憑",
])

function plkDetails(title) {
  if (!plkCourses.has(title)) return
  const sources = [["港大保良局何鴻燊社區書院申請程序", "https://hkuspace-plk.hku.hk/cht/applications-and-admissions/application-procedures"]]
  let note = "書院審核申請後，可能邀請申請人參加面試、筆試或兩者。課程頁未列明必須面試，請以個別通知為準。"
  if (title === "人工智能驅動營銷與數碼媒體高級文憑") {
    note = "課程頁提及的面試用於工作實習配對。" + note
    sources.unshift(["課程及工作實習安排", "https://hkuspace-plk.hku.hk/cht/programme/detail/higher-diploma-in-ai-powered-marketing-and-digital-media"])
  }
  return { kind: "possible", note, sources }
}

const cuscsPaths = new Map([
  ["公關及廣告高級文憑", "management-communication/public-relations-and-advertising/"],
  ["多媒體及創意廣告高級文憑", "multimedia-it/multimedia-and-creative-advertising/"],
  ["專業傳意 — 中文專業高級文憑", "languages-history/professional-communication---chinese-stream/"],
  ["專業傳意 — 日文專業高級文憑", "languages-history/professional-communication---japanese-stream/"],
  ["專業傳意 — 英文專業高級文憑", "languages-history/professional-communication---english-stream/"],
  ["幼兒教育高級文憑", "health-social-services/early-childhood-education/"],
  ["康樂及休閒事務管理高級文憑", "management-communication/recreation-and-leisure-management/"],
  ["教育服務與行政高級文憑", "management-communication/educational-services-and-administration/"],
  ["社區健康與服務高級文憑", "health-social-services/community-health-and-services/"],
  ["社會工作高級文憑", "health-social-services/social-work/"],
  ["電腦遊戲開發高級文憑", "multimedia-it/computer-game-development/"],
  ["健康護理高級文憑", "health-social-services/health-care/"],
])

function cuscsDetails(title) {
  const path = cuscsPaths.get(title)
  const form = ["CUSCS 2027/28 高級文憑報名表", "https://www.scs.cuhk.edu.hk/cuscs/commfiles/HDP.pdf"]
  if (!path && title !== "專業傳意高級文憑課程") return
  const sources = [["CUSCS 本地申請人入學要求", "https://scs-hd.scs.cuhk.edu.hk/tc/admission/local-applicants/index.html"], form]
  if (path) sources.unshift(["CUSCS 課程入學要求", "https://scs-hd.scs.cuhk.edu.hk/tc/programmes/" + path])
  let note = "2027/28 本地申請人須面試。應屆文憑試考生經 E-APP 報名後，請留意學院的面試電郵。"
  if (title === "多媒體及創意廣告高級文憑") note += "如有個人作品集，可在面試時呈交，並非強制。"
  if (title === "健康護理高級文憑") note += "課程正進行檢討，院方計劃於 2027 年 9 月開辦新課程，詳情待公布。"
  return { kind: "required", note, sources }
}

function academyDetails(title) {
  const source = path => [["香港演藝學院學士課程遴選要求", "https://www.hkapa.edu/tch/" + path + "/study-with-us/admission"]]
  switch (title) {
    case "戲曲藝術(榮譽)學士":
      return {
        kind: "invited", tags: ["audition"], sources: source("co"),
        note: "先交演出錄影片段，通過初選者獲邀遴選或面試。表演主修準備粵語演出，音樂主修準備約 2 至 5 分鐘粵曲或中樂演奏。頁面未列明面試學年，請核對當屆通知。",
      }
    case "舞蹈藝術(榮譽)學士":
      return {
        kind: "invited", tags: ["audition"], sources: source("dance"),
        note: "本地申請者獲選後會收到電郵，須親身參加首次甄選。舞蹈表演或編舞主修另設第二次甄選，個人場次以通知為準。",
        dates: [
          { date: "2027-01-16", end: "2027-01-17", label: "舞蹈首次甄選（獲邀者）" },
          { date: "2027-01-23", end: "2027-01-24", label: "舞蹈表演或編舞主修第二次甄選" },
        ],
      }
    case "戲劇藝術(榮譽)學士":
      return {
        kind: "invited", tags: ["test"], sources: source("drama"),
        note: "2027/28 第一階段入學試入選名單於 2026 年 12 月 22 日更新。學院已向入選考生發出電郵，請查閱個人應試安排。",
      }
    case "電影電視藝術(榮譽)學士":
      return {
        kind: "possible", tags: ["portfolio"], sources: source("ftv"),
        note: "未交作品不獲安排面試。最多交三件作品，至少一件為電影短片，每段不超過五分鐘。附中英文簡介並註明負責崗位。學士課程頁未列明面試學年及語言。",
      }
    case "音樂(榮譽)學士":
      return {
        kind: "invited", tags: ["audition", "written"],
        note: "初選須交近期演奏錄影，每曲連續錄製、不可剪輯。作曲申請者交作品集。入選者按專修參加複試、樂理和聽音筆試及面試。",
        dates: [{ date: "2027-01-09", end: "2027-01-17", label: "音樂筆試及複試（獲邀者）" }],
        sources: [["音樂學院 2027/28 學士及大專課程遴選", "https://www.hkapa.edu/tch/music/study-with-us/admission/undergraduate-and-post-secondary"]],
      }
    case "舞台及製作藝術(榮譽)學士":
      return {
        kind: "invited", tags: ["portfolio"], sources: source("tea"),
        note: "按專修提交作品集或參考資料，例如製作檔案或排練記錄。初選通過者獲邀一次或多次面試。頁面未列明面試學年，請核對當屆通知。",
      }
  }
}

export function diplomaDetails(row) {
  if (!row || row.archived || row.intake) return
  if (row.year === "2026/27") {
    if (row.institution === "香港大學附屬學院")
      return {kind:"unknown",note:"這是 2026/27 名錄。報讀 2027/28 前請確認專修名稱及面試要求。若需面試，學院會個別通知。",sources:[["本屆入學申請程序","https://www2.hkuspace.hku.hk/cc/cht/admission/application-procedures/"]]}
    if (row.institution === "香港中文大學專業進修學院" && row.title === "專業傳意高級文憑課程")
      return {kind:"unknown",note:"舊名錄未區分專業。2027/28 本地申請人須面試，請在報名表確認中文、英文或日文專業。",sources:cuscsDetails(row.title).sources}
  }
  if (row.year && row.year !== "2027/28") return
  switch (row.institution) {
    case "理大香港專上學院（HKCC）": return hkccDetails(row.code)
    case "職業訓練局（VTC）": return vtcDetails(row)
    case "香港浸會大學國際學院": return cieDetails(row.title)
    case "香港大學附屬學院": return hkuDetails(row.title)
    case "香港大學專業進修學院保良局何鴻燊社區書院": return plkDetails(row.title)
    case "香港中文大學專業進修學院": return cuscsDetails(row.title)
    case "香港演藝學院": return academyDetails(row.title)
  }
}
