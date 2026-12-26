// The headings on a programme page matter. Year 3 interviews, scholarships,
// professional examinations and progression arrangements are not Year 1 rules.
const theiPath = {
  "ST125104": "departments/department-of-construction-environment-and-engineering/bachelor-of-engineering-honours-aircraft-engineering/",
  "ST125111K": "departments/department-of-construction-environment-and-engineering/bachelor-of-engineering-honours-electric-vehicle-design-technology/",
  "ST125206": "departments/department-of-construction-environment-and-engineering/bachelor-of-science-honours-green-engineering-and-sustainability/",
  "DS125115": "departments/department-of-design-and-architecture/bachelor-of-science-honours-in-global-logistics-technology/",
  "DS125108": "departments/department-of-digital-innovation-and-technology/bachelor-of-science-honours-in-multimedia-technology-and-innovation/",
  "DS125109": "departments/department-of-digital-innovation-and-technology/bachelor-of-science-honours-information-and-communications-technology/",
  "DS125113K": "departments/department-of-digital-innovation-and-technology/bachelor-of-arts-honours-music-technology/",
  "DS125116": "departments/department-of-digital-innovation-and-technology/bachelor-of-science-honours-in-artificial-intelligence-and-enterprise-management/",
  "ST125204": "departments/department-of-food-and-health-sciences/bachelor-of-science-honours-chinese-medicinal-pharmacy/",
  "ST125205": "departments/department-of-food-and-health-sciences/bachelor-of-science-honours-in-nutrition-and-healthcare-management/",
  "MH125104": "departments/department-of-hospitality-and-business-management/bachelor-of-arts-honours-hotel-operations-management/",
  "MH125108": "departments/department-of-hospitality-and-business-management/bachelor-of-arts-honours-public-relations-and-international-events-management/",
  "ST125207J": "tc/departments/department-of-food-and-health-sciences/bachelor-of-science-honours-chinese-medicinal-pharmacy-cantonese/",
  "MH125109K": "sc/departments/department-of-hospitality-and-business-management/酒店营运管理-荣誉文学士/",
  "MH125110K": "departments/department-of-hospitality-and-business-management/公共关系及国际项目管理-荣誉文学士/"
};
const uowPage = {
  "日本研究（榮譽）文學士": "https://www.uowchk.edu.hk/s-21476/s-21868/find-programmes/s-21546/s-21547/s-21565/",
  "中國語言文學及傳意（榮譽）文學士": "https://www.uowchk.edu.hk/study-at-uowchk/find-programmes/programmes-by-study-area/languages-and-communication/bachelor-of-arts-honours-in-chinese-language-literature-and-communication/",
  "金融學(榮譽)工商管理學士": "https://www.uowchk.edu.hk/study-at-uowchk/find-programmes/programmes-by-study-area/accountancy-and-finance/bachelor-of-business-administration-honours-in-finance/"
};

const vtcSite="https://www.vtc.edu.hk/admission/tc/";
const vtcProcess=["VTC · 2027/28 中六申請程序與文件",vtcSite+"admission-s6/application-procedures-s6-round-1-261105-270228/"];
const vtcEntry=["VTC · 中六入學及甄選考慮",vtcSite+"admission-s6/"];
const vtcInfo=[
  ["申請及通知","如課程設面試，2027 年 2 月 28 日或之前交表並繳費才有機會獲邀參加 5 月面試。一般於面試前兩天通知。請登入 VTC 中六入學申請平台查閱。"],
  ["甄選考慮","VTC 通則包括學歷、相關經驗及資歷、其他學習經歷與成就、面試表現（如適用）及學額供求。"],
  ["申請文件","按系統要求提供學歷文件。如申報工作經驗或其他學習成就，另上載相關證明副本。面試當天要帶甚麼，以通知為準。"]
];

function vtcEvidence(row, original) {
  const programme=row.sources.find(([,link])=>link.startsWith(vtcSite+"programme/"+row.code.toLowerCase()+"-"));
  const sources=[...(programme?[programme]:[]),vtcProcess,vtcEntry,...original.sources];
  if (row.institution==="職業訓練局（VTC）") {
    return {...original,sources,info:vtcInfo,
      revision:original.kind==="unknown" ? "補上本課程的入學條件及中六申請指引。現有資料未確認個別面試要求。" : "補充申請文件及甄選通則。"};
  }
  if (!Object.hasOwn(theiPath,row.code)) return original;
  const department=["THEi · 課程及一年級入學條件",encodeURI("https://thei.edu.hk/"+theiPath[row.code])];
  return {...original,
    sources:[department,...sources,["THEi · 本地一年級收生","https://thei.edu.hk/admission/general-entrance-requirements-year-1-entry/"]],
    kind:"unknown",monitor:true,
    revision:"未查到一年級的課程專屬面試要求，保留待核實。",
    info:[["適用範圍","本地自資一年級。請核對通知列明的面試語言，勿套用授課語言或高年級安排。"],...vtcInfo]
  };
}

// Entries in this layer require an exact school, route family and catalogue year.
export function enrichInterview(row, original) {
  if (!original || row.archived || row.intake || row.year!=="2027/28") return original;
  if (row.route.includes("JUPAS")) {
    if (["JS4501","JS4502"].includes(row.code)) return {...original,
      info:[["考察內容","醫學興趣、醫療常識、倫理和人文觀點，也會了解合作、領導與溝通能力。"],
        ["適用對象","此處只列中六聯招安排。畢業生入學途徑另設的小組面試不適用於此。"]],
      revision:"按醫學院的面試說明補上考察範圍，分清聯招及畢業生途徑。"};
    if (row.code==="JS3648") return {...original,
      info:[["形式與語言","約一小時，粵語及英語小組面試。"],
        ["甄選考慮","理大會考慮 Band A 申請人，評估護理認識、學習興趣與潛質、語言及溝通能力。"]],
      revision:"按理大 2027/28 課程面試表補上語言能力及發展潛質。"};
    if (!original.conflict) return original;
    const follow={
      JS1102:"向學系確認測試是否另行安排，以及須否登記或提交文件。",
      JS2940:"保留 7 月底的時間。入選者通常在約一星期前收到浸大電郵或短訊，請同時查看垃圾郵件。",
      JS2950:"向課程查詢作品集的格式、提交渠道與限期，並核對是否需要等候面試邀請。"
    }[row.code];
    return follow ? {...original,revision:"覆查兩方說明後仍有差異，未列作免面試。",info:[["下一步",follow]]} : original;
  }
  if (["職業訓練局（VTC）","香港高等教育科技學院"].includes(row.institution) && row.code)
    return vtcEvidence(row,original);
  if (row.institution==="香港伍倫貢學院" && original.kind==="unknown") {
    const source=uowPage[row.title];
    const info=source?
      [["報名途徑","學院列出 2027 文憑試考生 E-APP 首輪至 5 月 18 日，次輪為 5 月 21 日至 7 月 6 日。請在平台核對所選課程及年級。"]]:
      [["報讀年級","請先向學院確認社工課程是否接受中六直接報讀，勿把社工高級文憑或兼讀制的安排套用於此項。"]];
    info.push(["申請文件","學院申請指引列出學歷證書、成績單及香港身份證或護照副本。請只經院方指定渠道提交。"]);
    return {...original,info,revision:"補充申請文件和報讀途徑，個別甄選要求待核實。",
      sources:[...original.sources,...(source?[["伍倫貢 · 課程資料",source]]:[])]};
  }
  if (row.institution==="香港都會大學" && original.kind==="unknown" && row.title.endsWith("高級文憑"))
    return {...original,revision:"資助名單未列個別面試條件，仍須向學院核對。",sources:[...original.sources,
      ["LiPACE · 副學位申請日程（請核對年份）","https://www.hkmu.edu.hk/lipace/tc/important-dates-for-application-diploma-sub-degree-programmes/"]]};
  return original;
}
