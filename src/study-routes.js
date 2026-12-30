import {escapeHTML as esc} from "./interview-view.js";

const ugc=["政府學費公告","https://www.info.gov.hk/gia/general/202406/20/P2024062000254.htm"];
const sub=["副學位資助公告","https://www.info.gov.hk/gia/general/202611/19/P2026111900217.htm"];
const degree=["學士資助公告","https://www.info.gov.hk/gia/general/202609/21/P2026092100222p.htm"];
const senior=["高年級及銜接學位概覽","https://www.cspe.edu.hk/tc/overview/multiple-pathways/senior-year-places-top-up-degree/"];
const pathways=["教育局課程搜尋","https://www.cspe.edu.hk/tc/ipass/prog-search/"];
const adh=["副學士及高級文憑分別","https://www.cspe.edu.hk/tc/ipass/q-and-a/"];
const space=["港大附屬學院學費","https://www2.hkuspace.hku.hk/cc/cht/admission/tuition-fee-and-other-fees"];
const firstYear=new Map([
  [68000,"文學副學士(應用傳理)|文學副學士(英國語言及文學)|文學副學士(語言及人文學科)|文學副學士(法律學)|文學副學士(媒體、文化及創意)|工商管理副學士|中醫學副學士|經濟學副學士|醫療保健副學士|社會科學副學士|室內設計高級文憑|新媒體與傳播高級文憑|視像傳意高級文憑"],
  [70000,"生物醫學科學副學士|計算與數據科學副學士|工程學副學士|地理副學士|營養及食品科學副學士|理學副學士|航空及飛行高級文憑|航空服務及管理高級文憑|工程學高級文憑|資訊科技高級文憑"],
  [92000,"護理學副學士"],[73000,"建築學高級文憑"],[79500,"牙科衞生護理高級文憑"]
].flatMap(([amount,titles])=>titles.split("|").map(t=>[t,amount])));
const money=n=>"HK$"+n.toLocaleString("en-US");
const link=([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
export function funding(row){
  const type=row.fundingInfo.type;
  if(row.year==="2027/28"&&type==="ugc"){
    if(row.code==="JS8507")return {amount:17800,note:"2027/28 每年，適用於符合政府資助學費資格的本地生。其他學生每年 HK$75,000。",
      source:["教大學費","https://www.eduhk.hk/fehd/tc/programmes.php?id=178"]};
    if(row.level==="學士")return {amount:49500,note:"2027/28 每年，只適用於符合資助學費資格的學生。非資助學費由院校另訂。",source:ugc};
  }
  if(type==="sssdp"&&row.year==="2027/28"){
    const bachelor=row.level==="學士";
    return {note:"2027/28 每年資助額，非實驗室／實驗室課程分別為 "+
      (bachelor?"HK$46,780／81,450。指定應用學位連額外資助為 HK$51,880／89,620。":"HK$23,390／40,730。")+
      "這是合資格學生的資助額，實付學費、學額及類別須查院校。已扣減的學費請勿再扣。",source:bachelor?degree:sub};
  }
  if(row.institution==="香港大學附屬學院"){
    const amount=firstYear.get(row.title.normalize("NFKC").replace(/\s/g,""));
    if(amount)return {amount,note:"2027/28 本地新生每年參考學費，按同名課程查閱。名錄學年、招生及審批狀態須另核對。",source:space};
    return {note:"請向學院確認專修所屬課程、學年及學費。",source:space};
  }
  if(row.institution==="職業訓練局（VTC）"&&type==="public"&&row.level==="高級文憑")
    return {note:"2026/27 全日制資助高級文憑本地生每年 HK$35,140，僅作往年參考。新學年金額請查職訓局。",source:["職訓局招生章程","https://www.vtc.edu.hk/admission/e-flipbook/FTS6-Prospectus-2027/164/"]};
  return {note:row.fundingInfo.detail+" 未有可核實的當年實付金額。查閱課程頁的分期、學分費和資助條件。",source:row.sources[0]};
}
export const validYears=value=>/^\d{1,2}(?:\.[05])?$/.test(String(value)) && +value>0 && +value<=12;
export const validFee=value=>/^\d{1,7}$/.test(String(value));
export function estimateCost(years,annual){
  if(!validYears(years)||!validFee(annual))return null;
  return +years*+annual;
}
export function entryStage(row) {
  if(row.institution==="港專學院"&&row.title==="平面設計（榮譽）文學士")return "三年級銜接";
  if(/高年級|副學士或高級文憑/.test(row.schedule.note+" "+(row.review?.note??"")))return "須核對入學年級";
  return "申請途徑";
}
export function related(rows,row,level){
  return rows.filter(r=>!r.archived&&!r.intake&&r.index!==row.index&&entryStage(r)!=="三年級銜接"&&r.level===level&&r.area===row.area)
    .sort((a,b)=>Number(b.subject===row.subject)-Number(a.subject===row.subject)||(b.year||"").localeCompare(a.year||"")||a.index-b.index);
}
const levels=["學士","副學士","高級文憑"];
const focusText={
  "學士":"從本科專業訓練、實習或研究入手。按課程核對核心和指定選修科。",
  "副學士":"可藉通識及學科基礎探索升學方向。申請銜接時須提交成績及指定文件。",
  "高級文憑":"側重應用、技術及工作情境。可查看實習、作品要求及銜接認可。"
};
export {levels,focusText,senior,adh,pathways,money,link};
export function durationYears(duration){
  return duration?.match(/^(\d+)\s*年$/)?.[1]??({"兩年全日制":"2","四年全日制":"4","五年全日制":"5"})[duration]??"";
}
