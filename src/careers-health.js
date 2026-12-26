// Occupations are exploratory paths. The flag covers registration, additional
// training and specialist qualifications, not accreditation of a particular award.
const edb = (title,id) => ["教育局生涯規劃｜"+title,"https://lifeplanning.edb.gov.hk/tc/career/career-information/"+id+".html"];
const medical = edb("醫療及護理",18);
const education = edb("教育",16);
const community = edb("社會及公共服務",17);
const sport = edb("體育及康樂職業",19);
const teaching = ["教育局｜教師註冊","https://www.edb.gov.hk/tc/teacher/qualification-training-development/qualification/teacher-registration/index.html"];
const childcare = ["社會福利署｜幼兒工作員註冊","https://www.swd.gov.hk/tc/pubsvc/lr/childcare/cc_ccsccw/"];
const nursing = ["香港護士管理局｜註冊及登記規定","https://www.nchk.org.hk/tc/the_nursing_council_of_hong_kong/registration_and_enrolment_requirements/"];
const allied = ["專職醫療業管理局","https://www.ahp-council.org.hk/"];
const accredited = ["衞生署｜認可醫療專業註冊計劃","https://www.ars.gov.hk/tc/"];
const herbs = ["香港中醫藥管理委員會","https://www.cmchk.org.hk/"];
const coaching = ["香港教練培訓委員會","https://www.hkcoaching.com/tc/about-us/background/index.html"];
const role = (title,en,alias,task,gated=false) => ({title,aliases:[en,...alias.split("|")],task,gated});
const path = (field,roles,skill,...sources) => ({field,roles,skill,sources});

const clinic = role("診所助理","Clinic Assistant","診所文員|醫務助理","核對預約時間和登記資料，通知求診者下一步到哪個櫃位。");
const records = role("病歷文員","Medical Records Clerk","病歷助理|醫療紀錄","按授權整理病歷索引，核對檔案編號和借還紀錄。");
const programme = role("健康推廣助理","Health Promotion Assistant","健康教育助理|健康推廣","按專業人員審閱的資料製作圖卡，收集參加者看不明白的地方。");
const project = role("醫療項目助理","Healthcare Project Assistant","醫療計劃助理","整理服務進度和會議紀錄，跟進各部門承諾的改善事項。");
const research = role("健康研究助理","Health Research Assistant","研究助理|Research Assistant","整理已移除身份資料的問卷，把遺漏和互相矛盾的答案列出來。");
const care = role("病人服務助理","Patient Care Assistant","病人護理助理|PCA","按護理團隊指示協助病人日常起居，發現需要時向護士報告。",true);
const rehab = role("復康助理","Rehabilitation Assistant","康復助理|復康治療助理","按治療師指示準備活動用品，記下參加者需要協助的步驟。",true);
const outreach = role("社區健康服務助理","Community Health Assistant","社康助理","聯絡地區中心安排健康講座，核對場地及參加者的無障礙需要。");
const lab = role("實驗室助理","Laboratory Assistant","化驗室助理|Lab Assistant","核對物資清單和儀器使用紀錄，把缺漏交給實驗室主管跟進。",true);
const quality = role("品質保證助理","Quality Assurance Assistant","品質管理助理|QA Assistant","對照產品批次和文件版本，把資料不一致的項目交給主管查核。");
const elderly = role("長者服務助理","Elderly Services Assistant","安老服務助理|長者中心助理","安排中心活動和接送時間，整理長者對服務的意見。");
const medicalSkill = "畫出虛構診所由預約到離開的流程，標出兩個容易走錯的地方，再寫一句指引。";

function nursingProfile({title,level}) {
  const mental = /精神/.test(title);
  const rn = level === "學士" && /護理學/.test(title);
  const en = level === "高級文憑" && /登記護士|^(?:普通科|精神科)?護理學高級文憑/.test(title);
  if (!rn && !en) {
    if (/康復/.test(title)) return path("復康護理支援",[rehab,care,elderly],
      "用紙卡排出一次復康中心活動的流程，標示哪兩步應由治療師確認。",medical);
    return path(/社會/.test(title) ? "社區照顧與護理支援" : "健康照顧與護理支援",
      [care,/社會/.test(title) ? elderly : clinic,outreach],
      "把一段虛構院舍交接內容分成已觀察到的事實、住客要求和待護士跟進事項。",medical,community);
  }
  const status = rn ? "註冊" : "登記";
  const type = status+"護士";
  const name = mental ? "精神科" : "普通科";
  const english = rn ? "Registered Nurse" : "Enrolled Nurse";
  const branch = mental ? "Psychiatric" : "General";
  const short = rn ? "RN" : "EN";
  // Keep both Chinese word orders, without mixing branches or credentials.
  const aliases = [
    "護士","護理","Nurse","Nursing",type,english,short,
    name+"護士",name+type,status+name+"護士",type+name,name+"護理",
    branch+" Nurse",branch+" Nursing",short+"("+branch[0]+")",short+" ("+branch+")",
    ...(mental ? ["精神健康護士","精神健康護理",status+"精神健康護士","精神健康"+type,
      "Mental Health Nurse","Mental Health Nursing",short+" (Mental Health)"] : [])
  ];
  const primary = role(type+"（"+name+"）",english+" ("+branch+")",aliases.join("|"),
    mental ? "觀察服務使用者的情緒和日常活動，把重要變化交接給護理團隊。"
      : rn ? "評估病人的護理需要，訂立護理計劃並向接班同事交代進度。"
        : "在註冊護士督導下按護理計劃照顧病人，記錄反應並報告變化。",true);
  return path(name+type+"與照顧服務",[primary,mental ? outreach : programme,rn ? project : care],
    mental ? "把虛構個案中的「他很不合作」改寫成兩項可見行為，再擬一句不帶批判的提問。"
      : "讀一張模擬覆診通知，用三十秒轉述時間、地點和待確認事項，請同學重述。",nursing,medical);
}

function medicine({title}) {
  if (/寵物/.test(title)) return path("寵物照顧與動物服務",[
    role("寵物護理員","Pet Care Assistant","動物護理員|寵物照顧員","依照照顧清單安排寵物日常活動，記錄進食和行為變化。",true),
    role("獸醫助理","Veterinary Assistant","動物診所助理|Vet Assistant","在獸醫指示下準備診室用品，協助核對動物的就診紀錄。",true),
    role("寵物服務接待員","Pet Services Receptionist","寵物店接待員","核對寄宿預約和照顧要求，把飼主提出的特別需要交給當值同事。")
  ],"用一段公開動物影片寫三句觀察紀錄，圈出哪些字眼是你對動物心情的猜測。",
  ["職業訓練局｜寵物護理及保健就業方向","https://www.vtc.edu.hk/admission/tc/programme/as114113-higher-diploma-in-pet-care-and-wellness/"]);
  if (/獸醫/.test(title)) return path("獸醫與動物健康",[
    role("獸醫","Veterinary Surgeon","註冊獸醫|Veterinarian|Vet","檢查動物的健康狀況，向飼主說明檢查結果和跟進方案。",true),
    role("動物福利項目主任","Animal Welfare Project Officer","動物福利主任","統籌領養教育活動，追蹤飼主對照顧資訊的疑問。"),
    role("動物健康研究助理","Animal Health Research Assistant","獸醫研究助理","整理動物健康調查的匿名資料，核對不同地區的統計口徑。")
  ],"選一份動物福利機構的公開年報，比較兩年領養數字，列出一項仍需查證的背景。",["香港獸醫管理局","https://www.vsbhk.org.hk/"]);
  return path("臨床醫學與醫學研究",[
    role("醫生","Medical Practitioner","註冊醫生|醫師|Doctor|Physician","向病人了解症狀和病歷，綜合檢查結果後解釋處理方案。",true),
    role("臨床研究統籌員","Clinical Research Coordinator","臨床研究助理|CRC","協調研究訪視日程，核對同意文件和研究紀錄是否齊備。",true),
    role("醫學教育項目助理","Medical Education Assistant","醫學培訓助理","為模擬診症課安排場地和教材，整理導師對學員溝通表現的意見。")
  ],"從公開病人資訊單張選兩個專有名詞，改寫成日常用語，請同學說出理解。",["香港醫務委員會｜醫生註冊","https://www.mchk.org.hk/tc_chi/registration/registration_requirement.html"],medical);
}

function biomedical({title,level}) {
  if (/醫療化驗科學/.test(title)) return path("醫務化驗與品質管理",[
    role("醫務化驗師","Medical Laboratory Technologist","醫療化驗師|化驗師|MLT","按專業規範核對化驗報告和品質紀錄，向臨床團隊交代需要覆核的結果。",true),quality,research
  ],"比較兩份虛構報告的日期、單位及編號，列出發出前必須覆核的差異。",allied,medical);
  const forensic=/法證/.test(title);
  const analyst=forensic ? role("法證科學助理","Forensic Science Assistant","法證助理|鑑證助理","按案件編號整理證物交收文件，核對每次移交的時間和簽收紀錄。",true)
    : role("生物醫學研究助理","Biomedical Research Assistant","科研助理|生物科技研究助理","整理公開研究文獻，製表比較研究問題、樣本數和作者指出的限制。");
  return path(forensic ? "法證生物醫學" : /分子檢測/.test(title) ? "檢測支援與品質管理" : "生物醫學與科研支援",
    level==="學士" ? [analyst,lab,quality] : [lab,quality,role("科研行政助理","Research Administration Assistant","科研文員","更新研究項目文件清單，追蹤報告和經費紀錄的提交日期。")],
    forensic ? "用三張虛構物品交收單排出時間線，標示欠簽收的環節。" : "閱讀一篇公開科研摘要，把研究問題、資料來源和限制各寫成一句。",medical);
}

function pharmacy({title,level}) {
  const stock=role("藥房庫務助理","Pharmacy Store Assistant","藥房倉務員","按庫存系統核對批號和有效日期，列出需要主管處理的差異。");
  const dispensary=role("配藥員","Dispenser","配藥助理|Pharmacy Technician","在藥劑師督導下按處方準備藥物和標籤，交由藥劑師核對。",true);
  const chinese=role("中醫診所助理","Chinese Medicine Clinic Assistant","中醫助理","安排覆診和登記，按診所程序整理病歷及診室用品。");
  if (/中醫學|中醫全科/.test(title) && level==="學士") return path("中醫臨床服務",[
    role("註冊中醫","Chinese Medicine Practitioner","中醫師|中醫|中醫生","問診及評估病人的情況，解釋診療安排並記錄覆診進度。",true),research,programme
  ],"查閱中醫專業團體的公開資料，畫出病人首次求診時的溝通流程。",herbs,medical);
  if (/中藥|中醫/.test(title)) {
    const products = /中藥/.test(title);
    return path(products ? "中藥品質與產品管理" : "中醫診所與營運支援",
      [products ? quality : chinese,stock,products ? role("中藥產品事務助理","Chinese Medicines Regulatory Affairs Assistant","中成藥文件助理","整理中藥產品標籤和申報文件，提醒團隊核實版本及期限。") : programme],
      products ? "設計一份虛構產品的文件清單，列出版本、批號及負責覆核的人員。" : medicalSkill,herbs,medical);
  }
  if (level==="學士" && /藥劑學/.test(title)) return path("藥劑專業與藥物資訊",[
    role("藥劑師","Pharmacist","註冊藥劑師|藥師","審核處方，向病人解釋用藥安排，並與醫護團隊核實疑問。",true),
    role("藥物資訊助理","Drug Information Assistant","藥物資料助理","在專業人員指導下整理藥物資訊來源和更新日期。"),quality
  ],"比較兩份公開藥物資訊單張的標題及版面，指出哪一項資訊最容易被讀者忽略。",["香港藥劑業及毒藥管理局｜註冊要求","https://www.ppbhk.org.hk/tc_chi/registration_pharmacists/qualifications.html"],medical);
  return path("配藥與藥房支援",[dispensary,stock,quality],"用虛構貨品清單模擬兩人覆核，找出一個重複編號和一個過期批次。",medical);
}

function therapies({title}) {
  const teams=[
    [/物理治療/,"物理治療","物理治療師","Physiotherapist","註冊物理治療師|PT|Physical Therapist","評估活動能力，與服務使用者訂立復康目標並追蹤進展。","挑選一段公開的無障礙設施介紹，標記三處影響通行的環境因素。"],
    [/職業治療/,"職業治療","職業治療師","Occupational Therapist","職治師|OT","觀察服務使用者完成日常活動的困難，調整工具或工作環境。","把收拾書包拆成五步，設計一個方便單手操作的工具草圖。"],
    [/言語/,"言語及溝通復康","言語治療師","Speech Therapist","言語及語言治療師|Speech Language Pathologist|SLP","評估溝通需要，與家庭或學校商討合適的日常溝通活動。","把一段校園廣播改成三張順序圖卡，請同學試着用圖卡講出內容。"],
    [/視光/,"眼科視光與視覺保健","視光師","Optometrist","眼科視光師|驗光師","評估視力及視覺需要，說明視力矯正選項和轉介安排。","比較兩張不同字體和對比度的通告，記錄同學找日期所需的時間。"],
    [/放射治療/,"腫瘤放射治療","放射技師（治療）","Therapeutic Radiographer","放射治療師|Radiation Therapist","依照治療計劃核實病人資料及治療安排，記錄每次療程的進度。","用虛構療程日曆設計一張覆診提示卡，把時間和查詢方法分開列明。"],
    [/影像|放射/,"醫療影像與放射診斷","放射技師（診斷）","Diagnostic Radiographer","放射技師|Radiographer","按轉介資料向病人解釋影像檢查程序，核對影像紀錄是否完整。","把公開影像檢查流程改寫成三句易懂的到診提示，請同學試讀。"]
  ];
  const match=teams.find(([pattern])=>pattern.test(title));
  if (!match) return path(/運動/.test(title)?"運動復康支援":"復康服務支援",[rehab,care,outreach],
    "在校園平面圖上畫出一條無障礙路線，記錄一處需要補充指示的位置。",medical);
  const [,field,job,en,alias,task,skill]=match;
  const speech=/言語/.test(title);
  const extra=speech && /及復康/.test(title) ? [["香港教育大學｜課程認證說明","https://www.apply.eduhk.hk/ug/zh-hant/programmes/spr"]] : [];
  return path(field,[role(job,en,alias,task,true),/治療|言語/.test(title)&&!/放射/.test(title) ? rehab : clinic,research],
    skill,speech ? accredited : allied,...extra,medical);
}

function dental({title}) {
  const doctor=/牙醫學/.test(title);
  const primary=doctor ? role("牙醫","Dentist","牙科醫生|Dental Surgeon","檢查口腔狀況，向病人解釋治療選項和跟進需要。",true)
    : role("牙科衞生員","Dental Hygienist","牙科衛生員|牙齒衞生員|牙齒衛生員","按專業範圍提供口腔清潔服務，示範日常口腔護理方法。",true);
  return path(doctor ? "牙科診療" : "牙科衞生與口腔保健",[primary,programme,doctor ? research : clinic],
    "根據衞生署公開口腔健康教材，設計一張適合小學生閱讀的問答卡。",
    ["香港牙醫管理委員會｜"+primary.title+"註冊","https://www.dchk.org.hk/tc/"+(doctor?"registration":"dental_hygienists")+"/registration_requirements.html"],medical);
}

function publicHealth({title,level}) {
  if (/老年|社康照顧/.test(title)) return path("安老服務與社區照顧",[elderly,outreach,level==="學士"?project:care],
    "把一張長者活動通告改成大字版，請讀者找出集合地點和求助電話。",community,medical);
  if (/營養/.test(title)) return path("營養與健康教育",[
    role("營養教育助理","Nutrition Education Assistant","營養助理","協助製作食物標籤教材，整理參加者想向專業人員查詢的問題。"),
    programme,role("營養師","Dietitian","註冊營養師|Dietician","評估個人營養需要，訂立膳食計劃並跟進執行情況。",true)
  ],"挑兩款包裝食品，將標籤資料換算至相同份量，說明直接比較每份數字的限制。",accredited,medical);
  if (/產品/.test(title) && !/服務$/.test(title)) return path("醫療及保健產品營運",[
    role("醫療產品助理","Medical Product Assistant","醫療器材助理","核對產品說明書的型號和版本，跟進客戶提出的使用查詢。"),quality,project
  ],"為一件模擬產品建立型號、文件版本和到貨日期的核對表。",medical);
  if (/行政|營運|服務管理|醫療管理|保健服務/.test(title)) {
    const digital=/資訊/.test(title);
    const lead = digital ? role("醫療資訊系統支援員","Health Informatics Assistant","醫療資訊助理|Health IT|醫療資訊科技","整理用戶回報的系統問題，用模擬帳戶確認修正後的流程。")
      : role("醫務行政助理","Healthcare Administration Assistant","醫療行政助理|醫院行政助理","協調診症時段、場地及值班表，整理每周預約與出席數字。");
    return path(digital?"醫療資訊與紀錄管理":"醫務行政與服務營運",[lead,records,level==="學士"?project:clinic],
      digital?"用虛構預約資料畫一張流程圖，標明哪些職員需要看見哪些欄位。":medicalSkill,medical);
  }
  if (/公共衞生|環球衞生|社會與健康|社會健康/.test(title)) return path("公共衞生與社區健康研究",[research,programme,outreach],
    "利用兩區公開人口數字和活動出席人次，說明比較總人次和人均參與率的分別。",medical,community);
  if (/社區|基層/.test(title)) return path("基層醫療與地區健康服務",[outreach,clinic,programme],
    "找一間地區康健中心的公開服務時間表，把預約途徑整理成三步。",community,medical);
  return path("健康科學與醫療支援",[programme,clinic,/健康科學/.test(title)?lab:records],medicalSkill,medical);
}

const activities = role("活動助理","Programme Assistant","活動幹事|活動統籌助理","準備活動物資和分組名單，活動後整理參加者意見。");
const liaison = role("社區幹事","Community Officer","社區聯絡員","收集街坊的服務需要，聯絡地區團體安排活動或轉介資訊。");
const services = role("社會服務助理","Social Services Assistant","福利服務助理|社福助理","協助服務登記和預約，把需要專業判斷的查詢轉交負責同事。");
const ta = role("教學助理","Teaching Assistant","教助|助教|TA","按教師安排準備教材，在小組練習時記下學生常遇到的困難。");
const learning = role("學習支援助理","Learning Support Assistant","特殊教育需要支援助理|SEN助理","按教師設計的支援計劃調整圖卡，記錄學生參與課堂活動的情況。",true);
const child = role("幼兒工作員","Child Care Worker","幼兒照顧員|CCW","在幼兒中心安排日常照顧和遊戲，記錄幼兒的參與情況。",true);
const admin = role("學校行政助理","School Administrative Assistant","校務助理|校務文員","整理校務通告和報名紀錄，核對活動的場地與時間。");
const editor = role("教材編輯助理","Educational Editorial Assistant","教育出版助理|教材編輯","查核教材例子的來源，請試讀者指出指示不清的地方。");

function social({title,level}) {
  if (/社會工作/.test(title)) return path(/社會政策/.test(title)?"社會政策與社會工作（社工方向須核對主修）":"社會工作與社區支援",[
    role("註冊社會工作者","Registered Social Worker","社工|社會工作者|RSW|Social Worker","與服務使用者商討支援目標，協調轉介並跟進服務成效。",true),
    level==="學士"?liaison:services,activities
  ],"以一名虛構的新來港學生為例，找兩項公開社區資源，寫出轉介前要先問的問題。",
  ["社會工作者註冊局｜香港認可學歷","https://www.swrb.org.hk/tc/hk.asp"],community);
  if (/銀髮/.test(title)) return path("銀齡及長者社區服務",[elderly,activities,liaison],
    "設計一次長者中心活動，另列一個適合行動不便參加者的參與方法。",community);
  if (/健康及社會服務管理/.test(title)) return path("社福機構營運管理",[project,liaison,services],
    "用模擬服務預約表統計繁忙時段，提出一個改善輪候的方法。",community,medical);
  if (/家庭|青年|輔導/.test(title)) {
    const youth=/青年/.test(title);
    return path(youth?"青年及社區服務":"家庭與輔導服務支援",[
      youth?role("青年活動幹事","Youth Programme Worker","青年服務助理","和青年共同設計活動，整理出席情況及參加者回饋。")
        :role("家庭服務中心助理","Family Services Assistant","家庭服務助理","接聽服務查詢，按中心流程為家庭安排合適的會面時間。"),services,activities
    ],"設計三條開放式問題，了解一位虛構參加者為何難以出席中心活動。",community);
  }
  return path("社區服務及福利行政",[services,liaison,activities],
    "比較兩間社福機構的服務對象和報名條件，整理成一頁社區資源表。",community);
}

function earlyYears({title}) {
  if (/遊戲為本/.test(title)) return path("遊戲學習與活動設計",[activities,ta,editor],
    "用三張顏色卡設計一個輪流配對遊戲，再寫出兩種難度的規則。",education);
  if (/特殊/.test(title)&&!/幼兒教育/.test(title)) return path("融合教育與學習支援",[learning,ta,/幼兒/.test(title)?child:activities],
    "把一則三步課堂指示改成圖卡，讓同學按圖排序，記錄哪一步最容易混淆。",education,...(/幼兒/.test(title)?[childcare]:[]));
  return path(/融合|特殊/.test(title)?"幼兒教育與融合支援":"幼兒教育及照顧",[
    role("幼稚園教師","Kindergarten Teacher","幼師|幼稚園老師|幼兒教師","以遊戲帶領幼兒探索新概念，觀察他們的表達方式並與家長溝通。",true),
    child,/融合|特殊/.test(title)?learning:ta
  ],"用日常物件設計一個五分鐘分類遊戲，說明如何讓不想說話的幼兒也能參與。",teaching,childcare);
}

const subjects = [
  [/中國歷史/,"中國歷史","Chinese History","中史","比較同一事件的兩份記述"],
  [/普通話/,"普通話及中文","Putonghua and Chinese","普通話","比較兩句說話的語氣"],
  [/中文教育|中國語文/,"中文","Chinese Language","中文科","從一段短文找出支持推論的字句"],
  [/英國語文|英文教育|英語教學/,"英文","English Language","英文科","用兩個英文例句說明時態的分別"],
  [/數學/,"數學","Mathematics","數學科","用紙條說明等值分數"],
  [/音樂/,"音樂","Music","音樂科","用拍手示範兩種節奏"],
  [/視覺藝術/,"視覺藝術","Visual Arts","視藝","比較兩種構圖如何引導視線"],
  [/企業、會計/,"企業、會計與財務概論","Business, Accounting and Financial Studies","BAFS","用班會預算區分固定和可變成本"],
  [/資訊及通訊科技/,"資訊及通訊科技","Information and Communication Technology","ICT","將一個日常程序畫成流程圖"],
  [/體育教育/,"體育","Physical Education","PE","用場地圖說明接力賽的分工"],
  [/地理/,"地理","Geography","地理科","從兩張地圖比較土地用途"],
  [/小學人文/,"小學人文科","Primary Humanities","人文科","用舊照片比較社區的變化"],
  [/科學教育|及理學士/,"科學","Science","科學科","用兩幅觀察圖解釋公平比較"]
];

function schools({title}) {
  const digital=role("電子學習支援員","E-learning Support Officer","教育科技助理|EdTech","協助教師測試網上教材，記錄不同裝置上遇到的操作問題。");
  if (/教育行政|教育服務與行政/.test(title)) return path("教育行政與校務支援",[admin,activities,digital],
    "為兩班學生試排一張共用場地的時間表，找出並解決一處時間衝突。",education);
  if (/教育科技榮譽理學士$/.test(title)) return path("教育科技及數碼教材",[digital,editor,
    role("教學設計助理","Instructional Design Assistant","數碼學習設計助理","把教材分成短練習，按學習者的作答紀錄修改提示。")
  ],"做一張可互動的小測題卡，為兩個常見錯誤各寫一句提示。",education);
  const [,subject,en,alias,example]=subjects.find(([pattern])=>pattern.test(title)) ?? [null,"學科","School","學科","用一個生活例子解釋新概念"];
  return path(subject+"教育與教材設計",[
    role(subject+"教師",en+" Teacher",alias+"老師|教師|老師|Teacher","設計課堂讓學生"+example+"，再按作答情況調整教法。",true),
    ta,/資訊|數碼|人工智能/.test(title)?digital:editor
  ],"試用兩分鐘"+example+"，請同學舉一個新例子檢查理解。",teaching,education);
}

function sports({title,level}) {
  const events=role("體育賽事助理","Sports Event Assistant","賽事統籌助理","核對比賽時間表、報到名單和場地安排，協助處理臨時變動。");
  const venue=role("康樂場地助理","Recreation Assistant","康體助理|場館助理","處理場地預訂，按清單檢查器材數量並報告損耗。");
  const coach=role("運動教練","Sports Coach","體育教練|教練|Coach","按學員程度設計分組練習，記錄動作表現並提供回饋。",true);
  const data=role("運動表現分析助理","Assistant Sports Performance Analyst","運動分析員|體育數據分析","從比賽錄影片段標記事件時間，整理不同時段的表現數據。");
  if (/運動治療/.test(title)) return path("運動治療及復康支援",[
    role("運動治療師","Sports Therapist","運動治療員","按專業訓練範圍評估運動需要，與復康團隊協調跟進計劃。",true),rehab,data
  ],"從球隊公開的訓練日誌找出三項記錄欄位，說明哪些變化值得交給專業人員跟進。",sport,medical);
  if (/教練|運動表現|體適能/.test(title)) return path("運動教練與表現分析",[coach,data,events],
    "選一段公開比賽錄影，與同學各自統計傳球次數，再比較你們如何界定一次傳球。",coaching,sport);
  if (/科技|科學/.test(title)) return path("運動科學與科技",[data,
    role("運動科技項目助理","Sports Technology Assistant","運動科技助理","核對計時裝置輸出的數據，記錄不同設備顯示的差異。"),events
  ],"用同一段賽事影片比較手動計時與畫面時間，列出誤差可能來自哪一步。",sport);
  if (/電競/.test(title)) return path("電競及體育賽事營運",[
    role("電競賽事統籌員","Esports Coordinator","電競活動助理","編排對賽表和直播次序，核對參賽隊伍的報到狀態。"),events,venue
  ],"編排八支隊伍的淘汰賽，為其中一場延誤十分鐘預留應變方案。",sport);
  return path("體育、康樂與場地管理",[venue,events,level==="學士"?
    role("康體項目統籌員","Recreation Programme Coordinator","康樂主任|康體活動主任","按參加人數編排康體活動，協調導師、場地和器材預算。"):activities],
    "為一場校園康樂日畫出輪候及活動區，計算每小時可接待多少人。",edb("康樂場地及公共服務",15),sport);
}

const areas = {
  "醫療及健康":{
    "護理及助產":nursingProfile, "醫學及獸醫":medicine, "醫療化驗及生物醫學":biomedical,
    "藥劑及中醫藥":pharmacy, "公共衞生及健康服務":publicHealth, "復康、視光及放射":therapies, "牙科及口腔健康":dental
  },
  "教育及社會服務":{
    "幼兒及特殊教育":earlyYears, "社會工作及社區服務":social, "教育及教師培訓":schools, "體育、運動及康樂":sports
  }
};

export function healthProfile(row) {
  if (!row || !Object.hasOwn(areas,row.area)) return undefined;
  return areas[row.area][row.subject]?.(row);
}
