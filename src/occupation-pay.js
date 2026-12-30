// Compare published ranks, never estimate a graduate's offer from a programme.
export const payReview = "2026-12-26";
export const jobSearch = "https://www1.jobs.gov.hk/0/tc/jobseeker/na/JobSearch/";
const edb = n => ["教育局 · 職級資料","https://lifeplanning.edb.gov.hk/tc/career/career-information/"+n+".html"];
const csb = (n,title) => ["公務員事務局 · "+title,"https://www.csb.gov.hk/tc_chi/admin/pay/"+n+".html"];
const mps={5:19930,8:24060,9:25620,14:34075,15:35780,16:37585,18:41430,19:43495,21:47950,22:50215,
  23:52575,24:55060,25:57580,26:60290,27:63100,28:66075,29:69205,30:72430,31:75830,32:79410,33:83140,
  "33A":83975,34:83975,39:99525,40:103810,44:122045,"44B":134920,45:130255,49:150070};
const profiles = new Map();
function publicScale(titles,n,grades,scope="政府相關職系",table=mps,source=csb(42,"總薪級表")){
  const ranges=grades.map(([label,from,to])=>({label,from,to,min:table[from],max:table[to]}));
  const sources=[Array.isArray(n)?n:edb(n),source];
  const item={scope,date:"2026 年 4 月起的薪級表",ranges,sources,
    note:"按職級所列薪點換算。起點與頂點只界定該職級，實際起薪、增薪及晉升另按聘任條件。"};
  for(const t of titles.split(" "))profiles.set(t,item);
}
publicScale("程式員 系統分析員",4,[["二級系統分析／程序編製主任",16,27],["一級系統分析／程序編製主任",28,33],["系統經理",34,44]],"政府資訊科技職系例子");
publicScale("行政主任",15,[["二級行政主任",15,27],["一級行政主任",28,33],["高級行政主任",34,44]]);
publicScale("翻譯員",15,[["二級法定語文主任",14,27],["一級法定語文主任",28,33],["高級法定語文主任",34,44]]);
publicScale("航空交通管制員",3,[["三級航空交通管制主任",24,33],["二級航空交通管制主任",34,"44B"]],"政府航空交通管制職系，不含見習期");
publicScale("警員",15,[["警員",4,17],["警長",17,28]],"香港警務處，不計長期服務增薪點",
  {4:29520,17:43240,28:62065},csb(44,"警務人員薪級表"));
publicScale("二級懲教助理",15,[["二級懲教助理",3,16],["一級懲教助理",17,32]],"懲教署",
  {3:24555,16:36995,17:38045,32:63140},csb(47,"紀律人員（員佐級）薪級表"));
publicScale("城市規劃師",9,[["助理城市規劃師",18,27],["城市規劃師",31,44],["高級城市規劃師",45,49]]);
publicScale("屋宇裝備工程師",9,[["助理屋宇裝備工程師",18,27],["屋宇裝備工程師",32,44],["高級屋宇裝備工程師",45,49]]);
publicScale("工料測量師",9,[["工料測量師",31,44]]);
publicScale("會計師",["庫務署 · 入職要求","https://www.try.gov.hk/cinternet/chcare_career.html"],[["庫務會計師",30,44]],"庫務署專業職系，須另核對資格");
publicScale("臨床心理學家",18,[["臨床心理學家",27,44],["高級臨床心理學家",45,49]]);
publicScale("營養師",18,[["營養科主任",16,33],["高級營養科主任",34,44]]);
publicScale("配藥員",18,[["配藥員",8,21],["高級配藥員",22,28]]);
publicScale("醫務化驗師",18,[["副醫務化驗師",14,24],["醫務化驗師",25,"33A"],["高級醫務化驗師",34,39]]);
publicScale("藥劑師",18,[["藥劑師",27,44],["高級藥劑師",45,49]]);
publicScale("言語治療師",18,[["言語治療師主任",16,33]]);
publicScale("牙醫",18,[["牙科醫生",30,44],["高級牙科醫生",45,49]]);
publicScale("牙科衞生員",18,[["牙齒衞生員",5,19]]);
publicScale("醫生",18,[["醫生",32,"44B"],["高級醫生",45,49]],"政府醫生職系，不含實習期");
publicScale("獸醫",18,[["獸醫師",31,44],["高級獸醫師",45,49]]);
for(const t of ["職業治療師","物理治療師","放射技師"]) {
  publicScale(t==="放射技師"?t+"（診斷）":t,18,[["二級"+t,14,24],["一級"+t,25,"33A"],["高級"+t,34,39]]);
}
const teacher = "中文教師 英文教師 數學教師 科學教師 音樂教師 視覺藝術教師 中國歷史教師 企業、會計與財務概論教師 資訊及通訊科技教師 體育教師 地理教師 小學人文科教師 普通話及中文教師";
publicScale(teacher,16,[["小學 · 助理小學學位教師",15,29],["小學 · 小學學位教師",30,33],
  ["中學 · 學位教師",15,33],["中學 · 高級學位教師",34,39]],"公營學校職級例子，小學和中學分開聘任");
publicScale("小學人文科教師",16,[["助理小學學位教師",15,29],["小學學位教師",30,33],["高級小學學位教師",34,39]],"公營小學職級例子");
publicScale("註冊社會工作者",17,[["助理社會工作主任",16,33],["社會工作主任",34,39]],"政府社會工作主任職系");
publicScale("社會工作助理",17,[["社會工作助理",9,22],["高級社會工作助理",23,29]],"政府社會工作助理職系，須另符資格");

// Published HA bands include allowances, so show them separately from MPS.
for(const [stream,en,rn,senior] of [
  ["普通科",[23080,49003],[36570,58843],[61618,85933]],
  ["精神科",[26173,53733],[40354,61618],[64491,85933]]
]){
  for(const [rank,range] of [["登記護士",en],["註冊護士",rn]]){
    const ranges=[{label:rank,min:range[0],max:range[1]}];
    if(rank==="註冊護士")ranges.push({label:"資深護師",min:senior[0],max:senior[1]});
    profiles.set(rank+"（"+stream+"）",{
      scope:"醫院管理局 · "+stream+"（包括底薪及津貼）",date:"2024 年 3 月歷史例子",ranges,
      note:"只供比較當年相同職系的待遇。現時職位請查閱最新招聘公告，登記護士及註冊護士有不同資格要求。",
      sources:[["醫管局 · 護理職系薪酬及職業階梯","https://www.ha.org.hk/haho/ho/pad/275182tc.pdf#page=2"]]
    });
  }
}

export function payFor(title,level) {
  // Occupation-only views have no programme level. Use the exact job title.
  if(title==="註冊社會工作者" && level && level!=="學士")return profiles.get("社會工作助理");
  return profiles.get(title) ?? null;
}
