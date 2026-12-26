// Review overlays are independent of the frozen catalogue and subsidy lists.
// Match provider + award + year. Never carry an entry condition across cohorts.
const hkct = {
  "網絡安全高級文憑（檢測及合規）":[["檢測及合規","information-technology/higher-diploma-cybersecurity-testing-compliance"]],
  "體適能、教練及運動管理高級文憑":[["體適能、教練及運動管理","sports/higher-diploma-fitness-sports-management-coaching"]],
  "旅遊業管理高級文憑（航空及機場營運／西式廚藝／酒店款待）":[
    ["航空及機場營運","tourism-aviation-hospitality/higher-diploma-tourism-management-airline"],
    ["西式廚藝","culinary-and-food-beverage-services/higher-diploma-tourism-management-culinary"],
    ["酒店款待","tourism-aviation-hospitality/higher-diploma-tourism-management-hospitality"]],
  "電腦學高級文憑（流動應用程式及遊戲開發）":[["流動應用程式及遊戲開發","information-technology/higher-diploma-information-technology-computer-science"]],
  "創意設計及媒體高級文憑（數碼影像／視覺傳達）":[
    ["數碼影像","design-and-media-production/higher-diploma-design-media-production"],
    ["視覺傳達","design-and-media-production/higher-diploma-design-visual-communication-art"]],
  "應用人工智能高級文憑":[["應用人工智能","information-technology/higher-diploma-applied-artificial-intelligence"]]
};
const hps = {
  "應用智能科技":"applied-intelligent-technologies","社區營養":"community-nutrition",
  "食品健康及商業管理學":"food-health-and-business-management","食物科學及食品安全":"food-science-and-safety",
  "社康照顧":"health-and-social-care","酒店管理":"hotel-management/",
  "醫療及保健產品管理":"medical-and-health-products-management-medical-and-health-products/",
  "體育及康樂管理":"sport-and-recreation-management","運動教練學及運動表現":"sport-coaching-and-sport-performance",
  "旅遊、會展及節目管理":"tourism-and-events-management","旅遊及酒店管理":"tourism-and-hospitality-management",
  "資訊科技及數據分析":"it-and-data-analytics"
};
const reviewed="2026-12-26";
const basic=[["中文、英文","各第 2 級或以上"],["其餘三科","各第 2 級或以上，可計公民科達標"]];
const mathematics=[["中文、英文、數學必修部分","各第 2 級或以上"],["其餘兩科","各第 2 級或以上，可計公民科達標"]];
const sfu=["設計學","普通科護理學","電影與媒體製作","健康護理","款待管理學","配藥","人工智能及資訊通訊科技"];
const mu=["創意文化及藝術實踐","土木工程及可持續發展","健康及分子檢測","醫療護理","精神科護理學","度假區及主題樂園管理","旅遊及航空業","旅遊及款待業"];
const uow=["日本研究（榮譽）文學士","中國語言文學及傳意（榮譽）文學士","金融學(榮譽)工商管理學士","社會工作 (榮譽) 社會科學學士"];

export function admissionReview(row) {
  if(row.year!=="2027/28" || row.archived || row.requirements?.length || row.interview) return;
  const {institution,title}=row;
  const name=title.replace(/高級文憑$/,"");
  if(institution==="香港伍倫貢學院" && uow.includes(title))
    return {reviewed,scope:"待核實",sources:[["院校入學途徑","https://www.uowchk.edu.hk/study-at-uowchk/admission-requirements/"]],
      note:title.startsWith("社會工作")?"課程頁列出認可社工副學士或高級文憑途徑。請先向院校查詢能否用 DSE 直接報讀。":"未能確認此學年課程的入學及面試安排。請查閱課程頁和院校通知。"};
  if(!row.series || !title.includes("高級文憑")) return;
  if(institution==="港專學院" && Object.hasOwn(hkct,title))
    return {reviewed,scope:"2027 年 9 月開課的課程頁",requirements:basic,
      interview:"所有申請人均須面試，通過面試為入學條件之一。形式以通知為準。",
      sources:hkct[title].map(([label,path])=>["港專入學資格 · "+label,"https://www.hkct.edu.hk/tc/programmes/"+path]),
      note:"M1 或 M2 達第 2 級可計一科。亦考慮應用學習。非華語申請人的中文替代資格請核對課程頁。"};
  if(institution==="聖方濟各大學" && sfu.includes(name)) {
    const nursing=name==="普通科護理學";
    return {reviewed,scope:"2027/28 招生頁連結的副學位要求",requirements:nursing?mathematics:basic,
      interview:"院校按甄選邀請面試，獲選者會收到個別通知。面試形式待通知。",
      sources:[["2027/28 入學申請及甄選","https://www.sfu.edu.hk/tc/admission/admission/"],
        ["副學位基本及指定要求","https://www.sfu.edu.hk/tc/admission/admission/sub-degree/index.html"]],
      note:nursing?"只適用於 SSSDP 普通科護理學 HDEN。數學必修須達第 2 級，不計丙類其他語言科。":"M1／M2 可獨立計算。最多計兩科應用學習，其他科目及例外情況請查閱副學位要求。"};
  }
  if(institution==="東華學院" && ["護理學","健康科學"].includes(name))
    return {reviewed,scope:"2027/28 招生章程及直接申請指引",requirements:basic,
      interview:"院校按甄選邀請面試，部分申請人可獲直接取錄。獲邀者會收到電郵。",
      sources:[["東華學院 2027/28 章程 · 第 22、24、26 頁","https://www.twc.edu.hk/uploads/files/admission/2027-28_Prospectus.pdf"],
        ["直接申請指引 · 問題 8、10","https://www.twc.edu.hk/en/Administration_Units/reg/our_service/prospective_students/faq"]],
      note:"M1 或 M2 達第 2 級可計一科。應用學習的換算請參閱章程。"+(name==="護理學"?"SSSDP 護理學另要求能操流利廣東話及熟練書寫中英文。":"")};
  if(institution==="香港大學專業進修學院保良局何鴻燊社區書院" && Object.hasOwn(hps,name)) {
    const en=["體育及康樂管理","旅遊及酒店管理"].includes(name);
    const base="https://hkuspace-plk.hku.hk/";
    const prefix=base+(en?"":"cht/")+"programme/detail/higher-diploma-in-";
    const sources=[["課程入學資格 · "+name,prefix+hps[name]],["書院本地生申請程序",base+"cht/applications-and-admissions/application-procedures"]];
    let extra="";
    if(["應用智能科技","資訊科技及數據分析"].includes(name)) extra="五科中還須包括數學。";
    if(["社區營養","食物科學及食品安全"].includes(name)) extra="生物、化學或科技與生活（食品科學與科技）達第 2 級可獲優先考慮。沒有相關背景須修暑期課程。";
    if(name==="醫療及保健產品管理") {
      extra="醫療及保健產品方向另要求生物、化學、物理、綜合科學或組合科學其中一科達第 2 級。服務方向請另查專修頁。";
      sources.push(["醫療及保健服務專修",prefix+"medical-and-health-products-management-medical-and-health-services"]);
    }
    return {reviewed,scope:"課程頁參考，適用學年待核實",sources,
      note:"資助年份並不確認入學條件。現有課程頁列 DSE 五科第 2 級，包括中英文，公民科達標可計。"+extra+"書院或邀請申請人面試或筆試，個別課程安排待核實。"};
  }
  if(institution==="香港都會大學" && name==="精神科護理學" && row.code==="HDNMF1")
    return {reviewed,scope:"2027/28 都大護理學直接申請",sources:[["都大護理學高級文憑","https://admissions.hkmu.edu.hk/sd-nhs/"]],
      note:"此途徑毋須面試。請核對個別科目、健康及其他入學要求。"};
  if(institution==="香港都會大學" && mu.includes(name))
    return {reviewed,scope:"僅核對資助學年",sources:[["都大 2027/28 副學位資助名單","https://admissions.hkmu.edu.hk/tc/ug/student-finance/government-subsidies/"]],
      note:"學額資料只確認資助年度。入學要求及是否面試仍待院校確認。"};
}
