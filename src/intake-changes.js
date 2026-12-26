// Keep original records and stable practice IDs. Only explicit official notices
// can move an entry out of the default list. An absent date is not a closure.
const hkcc="理大香港專上學院（HKCC）";
const hkucc="香港大學附屬學院";
const chu="香港珠海學院";
const plk="香港大學專業進修學院保良局何鴻燊社區書院";
const uow="香港伍倫貢學院";
const cuscs="香港中文大學專業進修學院";
const changes = [
  // Provider, original award, original cohort, change, successor, evidence
  [hkcc,"語文及文化副學士",null,"closed",null,"https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=12"],
  [hkcc,"語文及數碼傳意副學士",null,"closed",null,"https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=45"],
  [hkcc,"應用社會科學副學士（社會服務輔導）",null,"closed",null,"https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=40"],
  [hkcc,"應用社會科學副學士（社會學及文化）",null,"closed",null,"https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=21"],
  [hkucc,"中文專業傳意高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/chinese-for-professional-communication"],
  [hkucc,"環球供應鏈管理高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/global-supply-chain-management"],
  [hkucc,"市場學及廣告（高級文憑專修）",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/marketing-and-advertising"],
  [hkucc,"市場學及管理（高級文憑專修）",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/marketing-and-management"],
  [hkucc,"醫護與健保行政高級文憑",null,"closed","醫療保健副學士","https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/healthcare-and-health-plan-administration"],
  [hkucc,"數據科學高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/higher-diploma-in-data-science"],
  [hkucc,"航空公司及機場服務高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/airline-and-airport-services"],
  [hkucc,"航空學高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/aviation-studies"],
  [hkucc,"土力工程高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/higher-diploma-in-geotechnical-engineering"],
  [hkucc,"資訊保安高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/information-security"],
  [hkucc,"法律行政人員高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/higher-diploma-for-legal-executives"],
  [hkucc,"資訊管理高級文憑",null,"closed",null,"https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/higher-diploma-in-information-management"],
  [chu,"新聞及傳播（榮譽）文學士",null,"merged","傳播及數碼媒體（榮譽）文學士課程","https://jcm.chuhai.edu.hk/page_id29/?lang=hk"],
  [chu,"廣告及企業傳播（榮譽）文學士",null,"merged","傳播及數碼媒體（榮譽）文學士課程","https://jcm.chuhai.edu.hk/page_id29/?lang=hk"],
  [chu,"傳播及跨媒體（榮譽）文學士",null,"merged","傳播及數碼媒體（榮譽）文學士課程","https://jcm.chuhai.edu.hk/page_id29/?lang=hk"],
  [hkucc,"公關及企業傳訊高級文憑",null,"renamed","文學副學士 (應用傳理)","https://www2.hkuspace.hku.hk/cc/cht/higher-diploma/prcc"],
  [plk,"測量及物業管理高級文憑","2026/27","renamed","測量學高級文憑","https://hkuspace-plk.hku.hk/cht/programme/detail/higher-diploma-in-surveying"],
  [plk,"應用社會科學副學士(傳理、公關及新聞)","2026/27","renamed","應用社會科學副學士（數碼傳訊、公關及媒體實務）","https://hkuspace-plk.hku.hk/cht/programme/detail/associate-of-applied-social-sciences-in-digital-communication-public-relations-and-media-in-practice"],
  [uow,"理學副學士(資訊系統)",null,"renamed","理學副學士(人工智能系統)","https://www.uowchk.edu.hk/s-21476/s-21868/find-programmes/s-21546/s-21614/s-23177/"],
  [uow,"理學副學士(網絡及系統管理)",null,"renamed","理學副學士(雲端系統管理)","https://www.uowchk.edu.hk/s-21476/s-21868/find-programmes/s-21546/s-21614/s-23178/"],
  [cuscs,"中文高級文憑",null,"renamed","專業傳意 — 中文專業高級文憑","https://scs-hd.scs.cuhk.edu.hk/tc/programmes/languages-history/index.html"],
  [cuscs,"英文高級文憑",null,"renamed","專業傳意 — 英文專業高級文憑","https://scs-hd.scs.cuhk.edu.hk/tc/programmes/languages-history/index.html"],
  [cuscs,"應用日語高級文憑",null,"renamed","專業傳意 — 日文專業高級文憑","https://scs-hd.scs.cuhk.edu.hk/tc/programmes/languages-history/index.html"]
];

export function applyIntakeChanges(courses) {
  for (const [school,title,year,type,successor,url] of changes) {
    const match = course => course.institution === school && !course.archived;
    const row = courses.find(r => match(r) && r.title === title && (r.year ?? null) === year);
    if (!row) continue;
    const replacement = successor && courses.find(r => match(r) && r.title === successor);
    const label = type === "closed" ? "2027/28 不收新生" : type === "merged" ? "已合併" : "已更名";
    const note = type === "closed" ? "院校明列這個課程或專修於 2027/28 學年不接受新生。"
      : "此為舊課程名稱。報讀前請先查閱現行課程的入學要求。";
    row.intake = {type,label,note,successor:replacement?.title,url};
    if (replacement) {
      replacement.aliases = [...(replacement.aliases ?? []),title];
      replacement.formerTitles = [...(replacement.formerTitles ?? []),title];
      if (!replacement.sources.some(([,link]) => link === url))
        replacement.sources.push(["原課程公告 · " + title,url]);
    }
  }
}

export function pendingIntake(row) {
  if (row.institution === hkcc && ["8C110-BC","8C125-EE","8C125-ASE","8C125-ME"].includes(row.code))
    return {kind:"unknown",note:"舊課程頁列明逐步停辦，只能確認過往學年不收新生。2027/28 招生及面試待核實。",
      sources:[["HKCC 2027/28 招生指南","https://www.hkcc-polyu.edu.hk/filemanager/tc/content_91/PolyU%20HKCC%20Guide%20to%20Enrolment%202027-28.pdf"]]};
  if (row.institution === hkucc && ["醫療保健副學士","計算與數據科學副學士","航空服務及管理高級文憑"].includes(row.title))
    return {kind:"unknown",note:"請先核對 2027/28 課程審批及招生狀況，面試安排待核實。",
      sources:[["課程審批備註及學費","https://www2.hkuspace.hku.hk/cc/cht/admission/tuition-fee-and-other-fees"]]};
  if (row.institution === cuscs && ["應用歷史學高級文憑","應用韓語高級文憑"].includes(row.title))
    return {kind:"unknown",note:"2026/27 不開辦，2027/28 報名表未見本課程。請確認是否恢復招生及面試。",
      sources:[["學院課程公告","https://scs-hd.scs.cuhk.edu.hk/tc/programmes/languages-history/index.html"],
        ["本地報名表","https://www.scs.cuhk.edu.hk/cuscs/commfiles/HDP.pdf"]]};
}
