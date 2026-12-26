// Preserve the year in which a guide applies, independently of the catalogue row.
const guidance = [
  ["香港理工大學專業進修學院",[],"未列明","SPEED 入學常見問題指初選後可能獲邀面試或筆試。應分清銜接學位及四年全日制課程，不能按同名學位推定相同要求。","https://speed-polyu.edu.hk/tc/faqs"],
  ["香港專業進修學校",[],"未列明","全日制課程申請可能包括面試或筆試，以電話或電郵通知。請確認當屆課程及頒授機構，勿混用港專學院的另一學年資料。","https://www.hkct.edu.hk/tc/admission/application"],
  ["香港專業進修學校",["社會工作高級文憑"],"2027/28","港專同名課程頁所列 2027 年 9 月入學須通過面試。原名錄是上一學年，報名前須核實當屆開辦機構和申請途徑。","https://www.hkct.edu.hk/index.php/tc/programmes/humanities-and-social-sciences/higher-diploma-social-work"],
  ["香港專業進修學校",["語言及企業傳訊高級文憑 (韓語)"],"2027/28","港專同名課程頁所列 2027 年 9 月入學須通過面試。原名錄是上一學年，報名前須核實當屆開辦機構和申請途徑。","https://www.hkct.edu.hk/tc/programmes/languages-and-communication/higher-diploma-korean-corporate-communication"],
  ["香港專業進修學校",["語言及企業傳訊高級文憑 (日語)"],"2026/27","課程頁所列 2026 年 9 月入學須通過面試。未能憑此確認 2027 年安排。","https://www.hkct.edu.hk/tc/programmes/languages-and-communication/higher-diploma-japanese-corporate-communication"],
  ["香港專業進修學校",["創意產業音樂製作高級文憑"],"2027/28","港專同名課程頁所列 2027 年 9 月入學須通過面試。原名錄是上一學年，報名前須核實當屆開辦機構和申請途徑。","https://www.hkct.edu.hk/tc/programmes/design-and-media-production/higher-diploma-in-music-production-for-creative-industries"],
  ["香港專業進修學校",["室內設計高級文憑"],"2026/27","課程頁所列 2026 年 9 月入學須通過面試。未能憑此確認 2027 年安排。","https://www.hkct.edu.hk/tc/programmes/design-and-media-production/higher-diploma-interior-design"],
  ["香港專業進修學校",["物聯網工程高級文憑"],"2027/28","港專同名課程頁所列 2027 年 9 月入學須通過面試。原名錄是上一學年，報名前須核實當屆開辦機構和申請途徑。","https://www.hkct.edu.hk/tc/programmes/information-technology/higher-diploma-industrial-internet-of-things"],
  ["香港三育書院",["健康與復康服務高級文憑"],"未列明","健康與復康服務課程要求通過入學面試，並展示粵語及英語能力。核對面試語言及當屆時段。","https://www.hkac.edu/hd-in-health-and-rehabilitation"],
  ["香港三育書院",["登記護士（普通科）高級文憑"],"未列明","普通科登記護士課程列明須通過入學面試。個人場次和招生年度須另查。","https://www.hkac.edu/hd-in-enrolled-nursing-general"],
  ["香港科技專上書院",[],"未列明","HKIT 招生頁未能確認所有課程的面試安排。合作大學及銜接學位須向課程部查核，不沿用高級文憑安排。","https://www.hkit.edu.hk/en/admission/"],
  ["香港科技專上書院",["工商管理高級文憑"],"未列明","申請程序提及面試或註冊時核對文件，未明訂每名申請人均須面試。","https://www.hkit.edu.hk/en/programmes/hd/HDBA/index.php?info=applynow"],
  ["青年會專業書院",["社會工作高級文憑"],"2026/27","2026 年 9 月全日制社會工作高級文憑須通過入學面試，有社會服務經驗者優先獲面試機會。","https://coc.cymca.edu.hk/portfolio-posts/%E7%A4%BE%E6%9C%83%E5%B7%A5%E4%BD%9C%E9%AB%98%E7%B4%9A%E6%96%87%E6%86%91-%E5%85%A8%E6%97%A5%E5%88%B6/"],
  ["青年會專業書院",["精品咖啡及咖啡店管理高級文憑"],"未列明","咖啡課程舊章程曾列須通過入學面試，但其所載資歷有效期只至 2026 年 8 月。現屆開辦狀況和面試均須再查。","https://coc.cymca.edu.hk/wp-content/uploads/2024/04/hdsccbm_final_gold.pdf#page=2"],
  ["香港藝術學院",["藝術高級文憑"],"未列明","藝術高級文憑的舊版課程冊未能確認本屆面試要求。請向學院核對，勿套用藝術學士的作品集規定。","https://www.hkas.edu.hk/wp-content/uploads/HDFA-Catalogue-2025.pdf#page=7"],
  ["香港藝術學院",["藝術文學士 [皇家墨爾本理工大學]"],"未列明","藝術學士課程冊要求面試並展示作品集。申請前請核對 RMIT 當屆作品規格及面試安排。","https://www.hkas.edu.hk/wp-content/uploads/BAFA-Booklet.pdf#page=7"],
  ["香港浸會大學持續教育學院",["數據科學高級文憑"],"2026/27","2026 年入學或需面試、數理能力測試或兩者，以電郵或電話通知。","https://www.sce.hkbu.edu.hk/tc/programme/higher-diploma-in-data-science/"],
  ["香港浸會大學持續教育學院",["管理學高級文憑(運動與健康生活)","管理學高級文憑(司法行政與執法)","管理學高級文憑(航空行政管理)"],"2026/27","2026 年管理學高級文憑涵蓋三個專修。學院會舉行面試，詳情以電郵或電話通知，未列明人人獲邀。","https://www.sce.hkbu.edu.hk/tc/programme/higher-diploma-in-management/"],
  ["香港浸會大學持續教育學院",["幼兒教育學教育學士(榮譽)學位課程"],"2026/27","幼兒教育學士一年級 2026 年 3 至 8 月分階段面試。未公布本屆日期，不可直接沿用。","https://www.sce.hkbu.edu.hk/tc/programme/bachelor-education-honours-early-childhood-education/"],
  ["香港浸會大學持續教育學院",["護理學學士（榮譽）學位課程"],"2026/27","護理學士 2026 年入學頁列 3 至 7 月面試，以電話或電郵通知。勿套用至 2027 年或浸大其他課程。","https://www.sce.hkbu.edu.hk/tc/programme/bachelor-of-nursing-honours/"],
  ["香港浸會大學持續教育學院",["幼兒教育高級文憑"],"2026/27","幼兒教育高級文憑 2026 年 3 至 7 月分階段面試。此頁不作 2027 年當屆確認。","https://www.sce.hkbu.edu.hk/tc/programme/higher-diploma-in-early-childhood-education/"],
  ["香港能仁專上學院",["社會工作(榮譽)學士"],"未列明","社會工作學士課程頁列明須通過面試。具體形式和學年以院方通知為準。","https://www.ny.edu.hk/home/bachelor-of-social-work-honours-cht/"],
  ["香港能仁專上學院",[],"未列明","學院一般入學程序列出須出席面試，取錄考慮成績與面試表現。仍須核對課程及適用年度。","https://www.ny.edu.hk/home/en/application-procedures-eng/"],
  ["耀中幼教學院",[],"未列明","申請流程包括獲邀出席入學面試及出示相關學歷文件。個別課程須核實當屆日期。","https://www.yccece.edu.hk/en/admissions/apply-now?enquiry=open"],
  ["耀中幼教學院",["幼兒教育高級文憑"],"未列明","幼兒教育高級文憑入學要求列明須通過面試，未核實 2027/28 個人安排。","https://www.yccece.edu.hk/en/higher-diploma-in-early-childhood-education?category=admission-requirement"],
  ["耀中幼教學院",["幼兒教育榮譽學士"],"未列明","幼兒教育學士入學要求列明須通過面試，請另查一年級及高年級途徑。","https://www.yccece.edu.hk/en/bachelor-of-education-honours-in-early-childhood-education?category=admission-requirement"],
  ["嶺南大學持續進修學院",[],"2027/28","LIFE 2027/28 申請頁列有 E-APP、網上申請及招生日程，未列出這四項課程的個別面試安排。活動日期不能當作面試日期。","https://www.ln.edu.hk/life/admissions/ad-hd-diploma-programmes/key-dates"],
  ["宏恩基督教學院",[],"未列明","合資格申請人獲邀，表現影響取錄。部分課程列明須通過面試，頁面未明示適用學年。","https://www.gcc.edu.hk/application-procedure/"],
  ["港專學院",[],"2027/28","按課程安排面試或筆試，電話或電郵通知，或設第二輪。請分清港專學院、香港專業進修學校及銜接學位。","https://www.hkct.edu.hk/tc/admission/application"],
  ["香港大學專業進修學院",[],"未列明","國際學院列出倫敦大學四項學士可設甄選面試，以郵件、電郵或電話通知。未明示適用學年。","https://ic.hkuspace.hku.hk/apply/"],
  ["香港都會大學李嘉誠專業進修學院",[],"2026/27","已查的面試及諮詢日屬 2026 年。2027/28 個別要求待核。另查都大名下的 SSSDP 副學位。","https://www.hkmu.edu.hk/lipace/tc/important-dates-for-application-diploma-sub-degree-programmes/"]
];

export function collegeDetails(row) {
  if (row.institution === "港專學院" && !row.year && [
    "社會工作（榮譽）社會科學學士","教育行政與管理(榮譽)社會科學學士","運動管理及訓練（榮譽）社會科學學士",
    "計算機科學與人工智能工程（榮譽）理學士","計算機科學及網絡安全（榮譽）理學士","社會工作高級文憑"
  ].includes(row.title)) return {kind:"required",note:"港專學院 2027 年 9 月入學要求列明須通過面試。請依照院方通知出席。",
    sources:[["港專 2027 年入學要求",row.source]]};
  const matches = guidance.filter(([school,names]) => school === row.institution &&
    (!names.length || names.includes(row.title)));
  if (!matches.length) return;
  const details = matches.find(([,names]) => names.length) ?? matches[0];
  const [school, ,year,note] = details;
  const sources = matches.map(([,names,when,,url]) => [
    (names.length ? "課程要求" : "院校指引") + " · " + (when === "未列明" ? "適用學年待核" : when), url
  ]);
  if (school === "嶺南大學持續進修學院") {
    sources.push(["嶺大課程分拆通告","https://www.ln.edu.hk/cht/announcement/20251208/strategic-spin-off-of-lingnan-institute-of-further-education-life-programmes"]);
    return {note:note + "院校另有分拆公告，報名前先核對營辦機構。",sources};
  }
  // Course-level current guidance takes priority over an institution-wide procedure.
  if (school === "港專學院" && row.year === "2027/28" && row.review) return;
  if (school === "港專學院" && row.title === "平面設計（榮譽）文學士")
    return {note:"此為三年級銜接途徑，須提交作品集及參加英語面試。請先確認入學年級及適用學年。",sources:[["港專平面設計入學要求","https://www.hkct.edu.hk/en/programmes/design-and-media-production/Bachelor-Degree-graphic-design"],...sources]};
  if (school === "港專學院" && row.title.includes("融合教育"))
    return {note:"只核實 2026/27 須面試。2027/28 須向院校確認。",sources};
  if (school === "宏恩基督教學院" && /基督教事工|幼兒教育|社會工作|轉化型商業管理/.test(row.title))
    return {note:"課程資料列明須通過面試。請先核實當屆要求及場次。",sources};
  return {note:(year === "2026/27" ? "上屆資料，不能沿用至 2027/28。" : "") + note,sources};
}
