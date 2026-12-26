// Classify the programme and admission route in this catalogue. A university
// can have both UGC-funded places and self-financing programmes.
export const fundingTypes = {
  ugc:"UGC 資助",
  sssdp:"SSSDP",
  self:"一般自資",
  public:"其他公帑資助",
  unknown:"待核實"
};

const ugc = {
  type:"ugc", label:fundingTypes.ugc,
  keywords:"UGC-funded UGC資助課程 UGC課程 教資會資助課程 大學教育資助委員會 政府資助 公帑資助 publicly funded",
  detail:"由大學教育資助委員會（教資會）撥款資助。"
};
const self = {
  type:"self", label:fundingTypes.self,
  keywords:"一般自資課程 self-financing self financing",
  detail:"個別自資課程另設學費資助，申請資格以相關學年公布為準。"
};
const sssdp = {
  type:"sssdp", label:fundingTypes.sssdp,
  keywords:"SSSDP課程 指定專業／界別課程資助計劃",
  detail:"屬「指定專業／界別課程資助計劃」嘅自資課程。資助學額同資格以相關學年公布為準。"
};
const sssdpDiploma = {
  ...sssdp, source:["教育局 · SSSDP 副學位課程","https://data.gov.hk/tc-data/dataset/hk-edb-fesssdpsd-sssdpsd-list"]
};
const publicFunding = {
  type:"public", label:fundingTypes.public,
  keywords:"公帑資助 政府資助 publicly funded",
  detail:"呢個課程由政府透過教資會以外嘅途徑資助。"
};
const vtcDiploma = {
  ...publicFunding, source:["VTC · 全日制高級文憑學費及資助","https://www.vtc.edu.hk/admission/tc/tuition-fees-s6/?tab=higher-diploma"]
};
const academyDegree = {
  ...publicFunding, source:["教育局 · 院校資助類別","https://www.edb.gov.hk/tc/edu-system/postsecondary/local-higher-edu/institutions/index.html"]
};
const unverified = {
  type:"unknown", label:fundingTypes.unknown, keywords:"",
  detail:"請向院校核對課程嘅資助類別。"
};

// The EDB list includes sub-degrees also found in iPASS or direct admissions.
// Match institution AND programme after the original records were merged.
const subsidisedDiplomas = new Map([
  ["港專學院",["網絡安全高級文憑(檢測及合規)","體適能、教練及運動管理高級文憑"]],
  ["香港大學專業進修學院保良局何鴻燊社區書院",[
    "應用智能科技高級文憑","社區營養高級文憑","食品健康及商業管理學高級文憑",
    "食品科學及安全高級文憑","社康照顧高級文憑","酒店管理高級文憑",
    "體育及康樂管理高級文憑","運動教練學及運動表現高級文憑",
    "旅遊、會展及節目管理高級文憑","旅遊及酒店管理高級文憑"
  ]],
  ["香港專業進修學校",["電腦學高級文憑(流動應用程式及遊戲開發)"]],
  ["香港都會大學李嘉誠專業進修學院",[
    "創意文化及藝術實踐高級文憑","工程學高級文憑(土木工程)","健康及分子檢測高級文憑",
    "醫療護理高級文憑","度假區及主題樂園管理高級文憑","旅遊及航空業高級文憑","旅遊及款待業高級文憑"
  ]],
  ["聖方濟各大學",[
    "設計學高級文憑","普通科護理學高級文憑","電影與媒體製作高級文憑",
    "健康護理高級文憑","款待管理學高級文憑","配藥高級文憑"
  ]],
  ["東華學院",["健康科學高級文憑","護理學高級文憑"]]
]);

// Direct-entry providers in this snapshot, including specialisms which
// have only a parent award in the self-financing programme register.
const selfFinancingProviders = new Set([
  "理大香港專上學院（HKCC）","香港浸會大學國際學院","香港大學附屬學院",
  "香港大學專業進修學院保良局何鴻燊社區書院","香港中文大學專業進修學院",
  "香港伍倫貢學院","港專學院","香港高等教育科技學院"
]);

export function catalogueFunding(record) {
  // The JUPAS year and code take precedence over older iPASS matches.
  if (record.funding === "UGC-funded") return ugc;
  if (record.funding === "Self-financing") return self;
  if (record.funding === "SSSDP") return sssdp;
  if (record.registry === "sssdpsd") return sssdpDiploma;

  const {institution,level} = record;
  if (level === "高級文憑") {
    if (institution === "職業訓練局（VTC）") return vtcDiploma;
    if (record.code === "HDNMF1" && institution === "香港都會大學") return sssdpDiploma;
    const title = record.title.normalize("NFKC").replace(/[\s\u200e]/gu,"");
    if (subsidisedDiplomas.get(institution)?.includes(title)) return sssdpDiploma;
  }
  if (institution === "香港演藝學院" && level === "學士") return academyDegree;
  if (record.registry === "ipass" || record.registry === "nmtss" || record.ipassSources?.length
    || selfFinancingProviders.has(institution)) return self;
  return unverified;
}
