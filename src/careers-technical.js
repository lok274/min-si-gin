// Explore occupations by curriculum. The links explain sectors and pathways, not graduate placement rates.
const edb = (id, name) => ["教育局 · " + name, "https://lifeplanning.edb.gov.hk/tc/career/career-information/" + id + ".html"];
const vtc = (path, name) => ["職訓局 · " + name, "https://www.vtc.edu.hk/admission/tc/programme/" + path + "/"];
const it = edb(4,"創新科技"), built = edb(9,"建築工程及機電維修"), property = edb(7,"地產行業");
const cargo = edb(1,"物流及貿易"), sea = edb(2,"交通運輸"), air = edb(3,"航空");
const travel = edb(14,"旅遊"), service = edb(20,"服務及零售業"), events = edb(10,"市場推廣及公關");
const lab = edb(21,"其他職業及實驗室工作");
const testing = ["香港檢測和認證局 · 職業與教育","https://www.hkctc.gov.hk/tc/career_and_education?section=career_development"];
const geo = ["理大 · 空間數據與智慧城市","https://www.polyu.edu.hk/study/ug/international/2027/js3130"];
const green = ["理大 · 環境工程與可持續發展","https://www.polyu.edu.hk/study/ug/non-jupas/2027/js3375"];
const industry = ["理大 · 工業及系統工程出路","https://www.polyu.edu.hk/ise/study/undergraduate-programmes/higher-diploma-in-industrial-and-systems-engineering/career-prospects/"];
const food = vtc("as114213-higher-diploma-in-food-technology-and-safety","食品科技及安全");
const nutrition = vtc("as114208-higher-diploma-in-applied-nutritional-studies","應用營養學");

function job(title, names, task, gated = false) {
  return {title,aliases:names.split("|"),task,gated};
}
function profile(field, skill, sources, ...roles) {
  return {field,skill,sources,roles};
}

const programmer = job("程式員","Programmer|Software Developer|Software Engineer|軟件工程師|軟體工程師|程序員|程式設計師|軟件開發員","把用戶要求寫成程式，測試輸入錯誤時的提示。");
const mobile = job("手機程式開發員","App Developer|Mobile Developer|應用程式開發員","製作手機介面，檢查不同屏幕上的操作流程。");
const qa = job("軟件測試員","Software Tester|QA Engineer|測試工程師","重現用戶遇到的問題，列出步驟並複查修正版。");
const analyst = job("數據分析師","Data Analyst|資料分析師|數據分析員","整理原始紀錄，分組比較結果並解釋差異。");
const data = job("數據科學家","Data Scientist|資料科學家","用過往數據建立預測模型，再用另一批資料量度誤差。");
const business = job("商業分析師","Business Analyst|業務分析員|商業分析員","訪問使用部門，把現有流程的困難整理成改動要求。");
const systems = job("系統分析員","Systems Analyst|System Analyst|系統分析師","畫出資料流向，說明不同系統要交換哪些欄位。");
const support = job("資訊科技支援員","IT Support|Help Desk|電腦技術員","協助用戶處理連線或軟件問題，記下解決方法。");
const admin = job("系統管理員","System Administrator|系統管理專員|伺服器管理員","管理帳戶權限，定期檢查備份能否還原。");
const network = job("網絡工程師","Network Engineer|網絡管理員|網路工程師","規劃網絡連接，按服務紀錄跟進連線中斷。");
const cloud = job("雲端工程師","Cloud Engineer|雲端系統管理員","安排雲端資源，按用量報表調整容量。");
const cyber = job("資訊保安分析師","Information Security Analyst|Cybersecurity Analyst|網絡安全分析師|網絡保安分析員","審閱保安警報，記錄異常情況並通知負責團隊。");
const ai = job("人工智能工程師","AI Engineer|Machine Learning Engineer|機器學習工程師|AI 工程師","比較模型在不同例子上的表現，分類整理判斷錯誤。");

function computing({title:t, subject:s}) {
  switch (s) {
    case "電腦科學及軟件工程":
      return profile("軟件及應用程式開發","為校隊報名表設計三個測試，包括同一人重複報名。",[it],programmer,qa,mobile);
    case "資訊系統及資訊科技":
      return profile("資訊系統與用戶服務","畫出借用平板電腦的流程，標出誰要更新借還紀錄。",[it],systems,support,/管理|商業/.test(t)?business:admin);
    case "人工智能及數據科學":
      if (/手機/.test(t)) return profile("智能手機應用","畫出相片分類應用程式的三個畫面，加入讓用戶更正分類的步驟。",[it],mobile,programmer,ai);
      if (/語言|新聞/.test(t)) return profile("語言與媒體數據","把十條公開新聞標題按主題分類，找出一句有兩種解讀的標題。",[it],analyst,
        job("自然語言處理工程師","NLP Engineer|語言科技工程師","整理語料，檢查系統能否分辨同音字和語境。"),ai);
      if (/商業|企業管理|工商管理|管理學高級/.test(t)) return profile("商業分析與決策","用模擬小賣部銷量表，說明哪種貨品適合增加存貨及原因。",[it],business,analyst,
        job("商業智能分析師","BI Analyst|Business Intelligence Analyst|商務智能分析師","整合訂單和存貨紀錄，製作供部門查閱的圖表。"));
      if (/政策|社會/.test(t)) return profile("社會數據及政策研究","比較兩區的公共設施數目和每萬人可用數目，解釋排名有何不同。",[it],analyst,statistics,research);
      if (/人工智能|智能科技/.test(t)) return profile("人工智能應用","訂出一套分類校園活動的規則，記下三個規則判斷錯誤的例子。",[it],ai,data,/數據/.test(t)?analyst:programmer);
      return profile("數據科學與分析","用公開天氣數據畫折線圖，指出缺漏日期會怎樣影響結論。",[it],analyst,data,
        job("數據工程師","Data Engineer|資料工程師","把不同來源的紀錄轉成一致格式，安排定期更新。"));
    case "網絡安全及雲端":
      if (/雲端|數據中心/.test(t)) return profile("雲端服務與數據中心","比較兩份模擬儲存方案，估算照片數量倍增後的容量和成本。",[it],cloud,admin,network);
      if (/電訊|網絡科技|系統管理/.test(t)) return profile("電訊與網絡管理","為模擬電腦室畫連接圖，標示每項設備的用途。",[it],network,admin,support);
      return profile("資訊保安及風險管理","為虛構學會的文件夾列出三種角色各自可查看或修改的資料。",[it],cyber,
        job("資訊科技審計助理","IT Audit Assistant|資訊系統審計助理","核對帳戶批准紀錄與實際權限，整理差異供覆核。"),admin);
    case "遊戲及互動科技":
      return profile("遊戲開發與互動設計","用紙卡做一個計分遊戲，請同學試玩後修改一條不清楚的規則。",
        [it,["職訓局 · 遊戲軟件開發","https://www.vtc.edu.hk/admission/e-flipbook/FTS6-Prospectus-2027/122/"]],
        job("遊戲程式員","Game Developer|Game Programmer|遊戲開發員","編寫角色移動和計分功能，檢查畫面反應。"),
        job("遊戲設計師","Game Designer|遊戲策劃","設計關卡難度和獎勵規則，按試玩意見調整。"),qa);
  }
}

const technician = job("工程技術員","Engineering Technician|工程技工","按圖則核對零件尺寸，記錄測試結果。");
const project = job("工程項目助理","Project Assistant|工程統籌助理","整合工序進度和交付日期，追蹤尚待解決的事項。");
const quality = job("品質控制技術員","Quality Control Technician|QC 技術員|品管員","抽查製成品，按規格記錄不合格項目。");
const process = job("生產工程師","Production Engineer|製造工程師","分析生產線各工序的等候時間，調整工序安排。");
const electronics = job("電子工程師","Electronics Engineer|電子設計工程師","設計電子模組，核對測試讀數是否符合規格。");
const mechanical = job("機械工程師","Mechanical Engineer|機械設計工程師","設計機械部件，按負載要求選擇合適物料。",true);
const automation = job("自動化工程師","Automation Engineer|機械人工程師|Robotics Engineer","編排機械臂的動作次序，檢查感應器的回應。");
const env = job("環境工程師","Environmental Engineer|環保工程師","比較處理污水或廢物的方案，評估對周邊環境的影響。",true);
const eco = job("環境項目助理","Environmental Project Assistant|環保助理","整理環境監測紀錄，跟進項目的減廢進度。");
const civil = job("土木工程師","Civil Engineer|土木工程人員","規劃道路或排水工程，核對設計與現場條件。",true);
const bim = job("建築信息模擬技術員","BIM Technician|BIM Modeller|建築資訊模型技術員","更新立體建築模型，標出管道與結構重疊的位置。");
const quantity = job("工料測量師","Quantity Surveyor|QS|工程造價師","按圖則計算工程用料和費用，評估設計修改對預算的影響。",true);
const land = job("土地測量師","Land Surveyor|測量師","量度和核對地形資料，繪製供規劃及工程使用的圖則。",true);
const gis = job("地理資訊系統分析員","GIS Analyst|地理資訊分析師|空間數據分析員","疊加道路、人口和設施圖層，找出服務未覆蓋的範圍。");
const labTech = job("實驗室助理","Laboratory Assistant|Lab Assistant|化驗室助理","核對樣本編號及紀錄，整理儀器使用清單。",true);
const materials = job("材料測試技術員","Materials Testing Technician|物料測試員","按規格量度物料的性能，整理同批樣本的差異。");
const repair = job("飛機維修技術員","Aircraft Maintenance Technician|飛機維修員","依維修手冊檢查指定部件，記錄檢查和更換情況。",true);

function engineering({subject:s,title:t}) {
  switch (s) {
    case "環境及能源工程":
      return profile("環保工程與能源管理","比較兩種課室照明方案的使用時數和標示功率，估算每周用電量。",[green,built],env,
        job("能源工程師","Energy Engineer|可再生能源工程師","分析用電紀錄，評估引入節能設備後的效果。",true),eco);
    case "土木及結構工程":
      return profile("土木、地基與結構設計","用相同數量的紙造兩座模型橋，比較摺法對承托硬幣數目的影響。",[built],civil,
        /土力/.test(t)?job("岩土工程師","Geotechnical Engineer|土力工程師","解讀地質勘察資料，評估地基方案。",true):
        job("結構工程師","Structural Engineer|結構設計工程師","分析樓宇各部件如何承受和傳遞荷載。",true),bim);
    case "電機、電子及電腦工程":
      if (/^電機/.test(t)) return profile("電機及供電系統","用電器能源標籤比較兩款同容量雪櫃的全年耗電量。",[built,it],
        job("電機工程師","Electrical Engineer|電力工程師|電氣工程師","設計配電系統，核算設備的供電需求。",true),electronics,technician);
      return profile("電子、通訊及電腦硬件","畫出智能手錶由接收訊號到顯示結果的流程，標出硬件與軟件的分工。",[it,built],electronics,
        job("電腦硬件工程師","Hardware Engineer|Computer Engineer|硬件工程師","選配處理器及記憶體，測試整機效能。"),/信息|數據/.test(t)?network:technician);
    case "機械、汽車及機電工程":
      if (/汽車/.test(t)) return profile("汽車技術與售後服務","比較兩款車的公開規格，說明載重量和續航距離各適合甚麼用途。",
        [vtc("eg524705-higher-diploma-in-automotive-engineering","汽車工程")],
        job("汽車技術員","Automotive Technician|汽車維修技工","按維修程序檢查車輛，記錄需要跟進的項目。",true),
        job("汽車服務顧問","Service Advisor|汽車維修接待員","了解車主描述的問題，安排檢查並解釋報價。"),mechanical);
      return profile("機械設計與機電整合","畫出摺傘的活動部件，標明開合時各部件的移動方向。",[built,industry],mechanical,technician,automation);
    case "材料、化工及生物工程":
      if (/生物/.test(t)) return profile("生物工程與製程管理","為模擬生產紀錄設計批次表，說明如何追查出現差異的一批。",[industry,testing],
        job("製程工程師","Process Engineer|化工工程師","分析生產批次的數據，追查產量或品質波動。"),quality,labTech);
      return profile("材料研發及性能測試","用相同重量的書本比較兩種包裝紙板的變形程度，列出測試限制。",[testing,industry],
        job("材料工程師","Materials Engineer|物料工程師","比較不同物料的耐用程度和成本，建議產品用料。"),materials,quality);
    case "生物醫學工程":
      return profile("醫療器材與工程支援","比較兩款計步器的顯示介面，為視力較弱的使用者重畫其中一款。",[edb(18,"醫療護理及生物醫學工程")],
        job("生物醫學工程師","Biomedical Engineer|生物醫學工程人員","評估醫療器材的技術規格和維修需要。",true),
        job("醫療儀器技術員","Medical Equipment Technician|醫療器械技術員","跟進儀器的定期檢查和保養紀錄。",true),
        job("醫療產品專員","Medical Product Specialist|醫療器材專員","向使用部門介紹產品功能，整理試用意見。"));
    case "工業工程、製造及機械人":
      if (/機器人|機械人|物聯網/.test(t) && !/智能製造/.test(t)) return profile("機械人及智能控制","用流程圖表示自動門遇到行人時的開關條件，找出遺漏的情況。",[it,industry],automation,electronics,programmer);
      return profile("工業工程及生產管理","記錄模擬包裝線三道工序所需時間，建議如何減少輪候。",[industry],process,quality,
        job("工業工程師","Industrial Engineer|工業及系統工程師","研究工場佈局與人手分配，縮短物料的搬運距離。"));
    case "工程學及綜合工程":
      return profile("工程項目及產品開發","替書包設計一個可摺疊支架，用紙模型展示收納方式。",[industry,built],project,technician,
        job("產品開發工程師","Product Development Engineer|產品工程師","把產品概念製成樣辦，再按測試結果修改設計。"));
    case "建造及屋宇裝備":
      if (/設備|裝備/.test(t)) return profile("屋宇設備及設施工程","在課室平面圖上標示燈具和出風口，提出一項改善舒適度的建議。",[built],
        job("屋宇裝備工程師","Building Services Engineer|屋宇設備工程師","協調樓宇通風、照明及供水系統的設計。",true),bim,project);
      return profile("建造管理及工程預算","按課室尺寸估算地磚用量，解釋如何預留裁切損耗。",[built],quantity,bim,
        job("助理工程監督","Assistant Clerk of Works|工程監督助理","協助對照圖則和施工紀錄，跟進尚待修正的項目。",true));
    case "航空及海事工程":
      if (/海事/.test(t)) return profile("船舶機械與海事技術","按公開船舶資料，畫出一次航程由哪幾個部門分工支援。",[sea,cargo],
        job("輪機員","Marine Engineer Officer|輪機工程師","在船上監察推進和發電設備，填寫值班紀錄。",true),mechanical,technician);
      if (/地球信息/.test(t)) return profile("遙感及地球資訊","比較兩個年份的公開衛星影像，標出海岸線的變化。",[geo,it],gis,analyst,research);
      return profile("飛機工程及維修","按一張客機示意圖標出三個主要部件，用一句話解釋各自用途。",[air,built],repair,
        job("飛機工程師","Aircraft Engineer|航空工程師","評估飛機的維修需要，核對工程文件和適航要求。",true),
        job("飛機維修策劃員","Maintenance Planner|航機維修計劃員","根據航班和保養期限編排維修時段及物料。"));
    case "職業安全及應急管理":
      return profile("職安健與應急策劃","以校園活動為例，列出三項潛在風險及分別由誰跟進。",
        [["勞工處 · 安全主任註冊資格","https://www.labour.gov.hk/tc/osh/rso3rds.htm"],vtc("as114111-higher-diploma-in-occupational-safety-and-emergency-operations","職業安全及緊急應變")],
        job("安全督導員","Safety Supervisor|安全督導","巡查工作場所，記錄並跟進安全措施的落實情況。",true),
        job("註冊安全主任","Registered Safety Officer|職業安全主任","評估工作風險，向僱主建議改善措施並檢討成效。",true),
        job("職安健助理","Safety Assistant|安全助理","整理巡查表和培訓出席紀錄，提示負責人跟進。"));
  }
}

const research = job("研究助理","Research Assistant|科研助理","整理文獻和觀察紀錄，協助研究團隊比較結果。");
const statistics = job("統計助理","Statistical Assistant|統計員","檢查問卷回覆的完整性，按組別編製統計表。");
const nutritionAide = job("營養助理","Nutrition Assistant|營養學助理","協助整理食物成分資料和籌備營養教育活動。");
const product = job("產品研發助理","Product Development Assistant|產品開發助理","整理不同版本的產品規格和試用意見。");
const samples = job("化驗技術員","Laboratory Technician|實驗室技術員","按檢測程序記錄樣本讀數，覆核數據單位。");
const environment = job("可持續發展助理","Sustainability Assistant|ESG 助理","整理機構的能源及廢物數據，協助編寫年度報告。");
function science({subject:s,title:t}) {
  switch (s) {
    case "環境、地理及保育":
      if (/樹|園藝|保育/.test(t)) return profile("自然保育與樹木管理","在公園步道沿途記錄三種植物的位置及樹冠形狀，畫成導賞小圖。",
        [vtc("as114109-higher-diploma-in-conservation-and-tree-management","保育及樹木管理"),edb(21,"樹藝及其他職業")],
        job("保育項目助理","Conservation Assistant|生態助理","整理實地觀察記錄，協助製作生境介紹材料。"),
        job("樹藝師","Arborist|樹木護理專員","評估樹木生長狀況，提出護理建議。",true),eco);
      if (/地理|地球/.test(t)) return profile("地理與環境資訊","在社區地圖標出休憩用地，比較兩個屋苑步行到公園的距離。",[geo,green],gis,eco,research);
      return profile("環境管理與可持續發展","整理一周課室廢紙數量，訂出減廢目標和下一次量度日期。",[green],environment,eco,
        job("環境顧問助理","Assistant Environmental Consultant|環保顧問助理","蒐集場地資料，協助比較工程方案對環境的影響。"));
    case "綜合理科及科研":
      return profile("科學研究與數據整理","挑選一則科學報道，找出研究的問題、證據及一項限制。",[lab,testing],research,labTech,analyst);
    case "化學、物理及實驗科學":
      if (/物理/.test(t)) return profile("物理研究與儀器測試","比較不同長度紙飛機的飛行距離，解釋為何要重複量度。",[lab,testing],research,
        job("校準技術員","Calibration Technician|儀器校準員","比較量度儀器與參考標準的讀數，記錄兩者偏差。"),analyst);
      if (/美容/.test(t)) return profile("個人護理產品研發","比較兩款洗髮產品的標籤，分清成分資料和宣傳用語。",[testing],product,quality,samples);
      if (/檢測/.test(t)) return profile("產品檢測及認證","為三款文具設計一張耐用測試記錄表，列出合格條件。",[testing],materials,samples,
        job("認證助理","Certification Assistant|認證文員","核對產品報告、型號和申請文件是否一致。"));
      return profile("化學分析與品質檢測","用一份模擬化驗報告，圈出樣本編號、量度單位和需要覆核的讀數。",[testing,lab],samples,
        job("化學師","Chemist|化學分析員","分析物料成分，解釋不同批次的測試差異。",true),quality);
    case "數學及統計":
      return profile("統計分析與數學建模","用一組模擬候車時間計算平均數和中位數，說明一次長時間等候的影響。",
        [["中大 · 統計學","https://www.sta.cuhk.edu.hk/programmes/b-sc-in-statistics/"],it],statistics,analyst,
        job("統計師","Statistician|統計學家","設計抽樣方法，解釋估算結果的不確定性。",true));
    case "生命科學及生物科技":
      return profile("生命科學研究與產品支援","閱讀一張公開生態調查圖表，列出兩項觀察和一項無法從圖表證明的推論。",
        [["職訓局 · 生物科技","https://hls.vtc.edu.hk/tc/programme/science/as114104"],lab],research,labTech,
        job("生物科技產品專員","Biotechnology Product Specialist|生科產品專員","整理產品規格和客戶查詢，協調技術團隊回覆。"));
    case "食品及營養科學":
      if (/營養/.test(t) && !/食品科學/.test(t)) return profile("社區營養及健康推廣","把兩款不同包裝大小的食品換算至每百克含糖量，再解釋比較方法。",[nutrition,edb(18,"營養與醫療護理")],
        nutritionAide,job("健康推廣助理","Health Promotion Assistant|健康教育助理","為社區講座整理教材及分析參加者意見。"),
        job("營養師","Dietitian|註冊營養師","按個別需要評估營養狀況，制訂和檢討飲食計劃。",true));
      return profile("食品安全及產品開發","為模擬食品包裝列一張標籤檢查表，包括批次、日期及成分。",[food,testing],
        job("食品品質控制員","Food Quality Control Officer|食品品管員","對照產品規格及批次紀錄，跟進品質偏差。"),product,/營養/.test(t)?nutritionAide:samples);
  }
}

const facilities = job("物業管理助理","Property Management Assistant|物管助理","記錄住戶報修要求，聯絡承辦商並確認完成日期。");
const hotel = job("酒店接待員","Hotel Receptionist|酒店前台|酒店客務員","核對訂房資料，為住客辦理入住及處理特別要求。");
const planner = job("城市規劃師","Town Planner|Urban Planner|規劃師","研究人口與交通資料，提出土地用途方案。",true);
const architect = job("建築師","Architect|註冊建築師","了解使用者需要，設計樓宇空間並協調各專業圖則。",true);
const landscape = job("園境師","Landscape Architect|園境建築師","按場地日照、人流和植物特性設計休憩空間。",true);
const drafting = job("建築繪圖員","Architectural Drafter|CAD 繪圖員","按設計草圖繪製平面圖，更新尺寸和物料標示。");
function buildings({title:t,subject:s}) {
  if (s==="測量、地產及物業管理") {
    if (/地理空間|土地測量|空間數據/.test(t)) return profile("土地測量及地理資訊","用比例尺在校園圖估算兩條路線的長度，標註估算誤差。",[geo,built],gis,land,
      job("測量助理","Survey Assistant|測量員","協助記錄測點位置，整理外業量度資料。"));
    if (/酒店/.test(t)) return profile("酒店及物業營運","為一座附設酒店的商場列出旅客和租戶各有何設施需要。",[property,service],hotel,facilities,business);
    if (/物業管理/.test(t)) return profile("物業及設施管理","把五宗模擬屋苑報修要求按急切程度排序，向住戶解釋原因。",[property],facilities,
      job("物業管理主任","Property Officer|物業主任|物管主任","安排物業保養、人手和合約工作，跟進服務質素。",true),
      /測量/.test(t)?quantity:job("地產代理","Estate Agent|房地產代理","核對物業資料，為客戶安排視察和跟進交易文件。",true));
    return profile("測量、估價與工程造價","比較兩個虛構單位的面積、樓齡和樓價，指出只看總價的限制。",[property,built],quantity,
      job("產業測量師","General Practice Surveyor|估價測量師|物業估價師","參考同區成交和物業狀況，評估地產價值。",true),
      job("建築測量師","Building Surveyor|屋宇測量師","檢視樓宇狀況，建議保養次序和維修範圍。",true));
  }
  if (/城市/.test(t)) return profile("城市研究與規劃","在社區圖標示巴士站和公共設施，建議增設行人通道的位置。",[built,geo],planner,gis,research);
  if (/園境/.test(t)) return profile("園境及公共空間設計","畫一個校園休憩角落，兼顧遮蔭、通行和輪椅使用者的需要。",[built],landscape,drafting,
    /室內/.test(t)&&!/只設園境/.test(t)?job("室內設計師","Interior Designer|室內設計員","按房間用途安排動線、傢俬及物料。"):gis);
  return profile("建築設計及數碼製圖","按課室尺寸畫平面圖，比較兩種桌椅擺法對通道的影響。",[built],architect,drafting,bim);
}

const ground = job("機場地勤人員","Ground Staff|地勤|旅客服務員","核對航班和旅客資料，處理登機及轉機查詢。",true);
const operations = job("機場營運助理","Airport Operations Assistant|機場服務助理","追蹤航班變動，協調登機閘口和旅客資訊更新。");
const freight = job("貨運服務員","Cargo Agent|航空貨運員|貨運文員","核對提單、件數和交收時間，通知客戶貨物進度。");
const shipping = job("船務文員","Shipping Clerk|船務助理","整理出入口文件，核對船期和交貨安排。");
const logistics = job("物流統籌員","Logistics Coordinator|物流文員|物流助理","按收貨限期編排貨車路線，跟進延誤的訂單。");
const consultant = job("旅遊顧問","Travel Consultant|旅行社顧問","按旅客預算和可用時間組合交通、住宿及行程。");
const event = job("活動統籌員","Event Coordinator|活動策劃|會展統籌員","編排活動流程，與場地及供應商確認交接時間。");
const booking = job("酒店訂房員","Reservations Agent|訂房部文員","更新可供預訂的房間數量，處理更改和取消要求。");
const cook = job("廚師","Chef|Cook|廚師傅","按餐單編排備料及烹調工序，協調出菜時間。",true);
const pastry = job("甜品師","Pastry Chef|西餅師|甜品廚師","試製甜品，記錄配方改動對口感和外觀的影響。",true);
function hospitality({title:t,subject:s}) {
  if (/航空及機場營運／/.test(t)) return profile("機場、廚藝及酒店服務分流","比較三個分流如何照顧同一位旅客，指出自己最想負責哪一環。",[air,service],ground,cook,hotel);
  if (s==="物流及供應鏈") {
    if (/航空及物流|機場營運/.test(t)) return profile("航空貨運與機場物流","以一批模擬空運貨物為例，由起飛時間倒推交收和文件核對時間。",[air,cargo],freight,logistics,operations);
    return profile("物流與供應鏈管理","按一周模擬訂單和補貨所需日數，建議何時重新訂貨。",[cargo],logistics,
      job("採購員","Buyer|Procurement Officer|採購助理","比較供應商的報價、交貨時間和貨品質素。"),
      job("供應鏈分析員","Supply Chain Analyst|庫存分析員","分析訂單和庫存變化，找出容易缺貨的時段。"));
  }
  if (/航運服務/.test(t)) return profile("航運與船務管理","比較兩份船期表，為同一批貨物選擇航程及後備安排。",[cargo,sea],shipping,freight,logistics);
  if (s==="航空及海運營運" || /航空服務/.test(t)) {
    if (/飛行|航空學高級|航空系統|航空學士/.test(t)) return profile("飛行與航班運作","用公開航班時間表換算兩地時間，解釋轉機安排需要預留的時間。",[air],
      job("飛機師","Pilot|機師|飛行員","在飛行前核對航程資料，飛行時與機組及航管人員協調。",true),operations,
      job("航空交通管制員","Air Traffic Controller|空管員|航空交通管制主任","監察航機動向，向機師發出管制指示。",true));
    return profile("航空客運與機場服務","用中英文各寫一段登機閘口更改通知，請同學複述新地點和時間。",[air],ground,operations,
      job("機艙服務員","Flight Attendant|Cabin Crew|空中服務員|空姐|空少","向乘客示範安全設備的使用方法，並處理機上服務需要。",true));
  }
  if (/包餅|烘焙/.test(t)) return profile("烘焙及甜品製作","把一份六人食譜換算成十人份量，記下哪些材料需要重新量度。",[service],pastry,
    job("麵包師","Baker|烘焙師","按出爐時間編排各批麵包的製作流程。",true),product);
  if (s==="餐飲、廚藝及烘焙" || /廚藝/.test(t)) return profile("餐飲及廚房管理","按指定預算擬一份兩道菜餐單，列出材料成本及預備次序。",[service],cook,pastry,
    job("餐飲服務員","Food and Beverage Attendant|餐廳侍應","向客人確認點菜要求，與廚房跟進上菜次序。"));
  if (/盛事娛樂科技/.test(t)) return profile("舞台及盛事製作","為校園表演寫一張提示表，逐項列出燈光、音響及換場時間。",[edb(19,"娛樂及藝術"),events],
    job("舞台監督","Stage Manager|舞台管理員","按綵排紀錄發出換場和表演提示。",true),
    job("燈光設計師","Lighting Designer|舞台燈光師","根據場景和演出需要設計燈光效果。",true),event);
  if (/會展|盛事|節目/.test(t) && !/^酒店/.test(t)) return profile("會展及盛事策劃","為校園開放日設計報到和分流安排，再列出雨天的替代方案。",[events,travel],event,
    job("展覽項目助理","Exhibition Assistant|會展助理","核對參展商要求，編排展位及物資交收。"),consultant);
  if (/主題樂園|景區/.test(t)) return profile("景點與度假區營運","畫出景點入口到三個設施的指示圖，請同學按圖找路。",[travel,events],event,
    job("景點客務員","Attractions Host|樂園服務員","提供景點資訊，協助旅客安排輪候和參觀次序。"),consultant);
  if (/旅遊/.test(t) && !/酒店|款待/.test(t)) return profile("旅遊策劃與導賞","為首次到訪香港的旅客設計半日路線，解釋行程與交通時間的取捨。",[travel],consultant,
    job("導遊","Tourist Guide|Tour Guide|本地導遊","帶領旅客參觀景點，用故事介紹地區歷史和特色。",true),
    job("領隊","Tour Escort|外遊領隊","協調外遊團行程，協助團員處理行程變動。",true));
  return profile("酒店營運與款待服務","模擬房間尚未預備好的情況，寫一段回覆和兩個可選安排。",[service,/會展/.test(t)?events:travel],
    hotel,booking,/會展/.test(t)?event:/旅遊/.test(t)?consultant:job("酒店房務員","Room Attendant|房務員","按清單檢查客房用品和清潔情況，向前台更新房間狀態。"));
}

export function technicalProfile(row) {
  switch (row.area) {
    case "資訊科技": return computing(row);
    case "工程": return engineering(row);
    case "理學及環境": return science(row);
    case "建築及物業": return buildings(row);
    case "航空、物流及旅遊": return hospitality(row);
  }
}
