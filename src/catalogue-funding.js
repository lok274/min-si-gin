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
  if (record.funding === "SSSDP") {
    if (record.level === "高級文憑" && !record.fundingSource) return unverified;
    return record.fundingSource
      ? {...sssdp,source:["教育局 · " + record.year + " SSSDP 副學位名單",record.fundingSource]}
      : {...sssdp,source:["教育局 · SSSDP 學士課程","https://www.info.gov.hk/gia/general/202609/21/P2026092100222p.htm"]};
  }

  const {institution,level} = record;
  if (level === "高級文憑") {
    if (institution === "職業訓練局（VTC）") return vtcDiploma;
  }
  if (institution === "香港演藝學院" && level === "學士") return academyDegree;
  if (record.registry === "ipass" || record.registry === "nmtss" || record.ipassSources?.length
    || selfFinancingProviders.has(institution)) return self;
  return unverified;
}
