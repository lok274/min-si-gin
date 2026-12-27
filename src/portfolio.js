import {referenceFor} from "./junior-reference.js";
import {maxTargets,blankMarks,newProfile,portfolioKey} from "./portfolio-base.js";
import {fields,strengths,preferences} from "./subject-guide.js";
import {identity,validDay} from "./plan-records.js";
import {grades,subjects,readGrades} from "./dse.js";
import {importJunior,exportJunior} from "./junior-plan.js";
import {newProgress,validateProgress} from "./progress-data.js";
import {hongKongDay} from "./interview-calendar.js";

export const maxBytes=240000;
export const markNames={zh:"中文",en:"英文",math:"數學必修",csd:"公民科",...subjects,M1:"M1",M2:"M2"};
export function listedMarks(input){
  if(!input)return [];
  return [["zh",input.zh],["en",input.en],["math",input.math],["csd",input.csd],
    ...input.electives,[input.ext,input.extGrade]].filter(([id,value])=>id&&value)
      .map(([id,value])=>[id,value==="pass"?"達標":value==="fail"?"未達標":value]);
}
function fail(){
  throw Error("檔案版本或內容不符。請使用完整的「生涯檔案」備份。");
}
function checkShape(value,keys){
  if(!value||typeof value!=="object"||Array.isArray(value)||
    Object.keys(value).length!==keys.length||keys.some(k=>!Object.hasOwn(value,k)))fail();
}
function bounded(value,n){
  if(typeof value!=="string"||value.length>n||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(value))fail();
  return value;
}
function list(values,keys,limit=keys.length){
  if(!Array.isArray(values)||values.length>limit||new Set(values).size!==values.length||
    !values.every(k=>keys.includes(k)))fail();
  return values.slice();
}
function readMatch(m){
  if(m===null)return null;
  checkShape(m,["areas","skills","styles","year","level","job"]);
  if(!["","2027/28","2026/27","unknown"].includes(m.year)||
     !["","學士","副學士","高級文憑"].includes(m.level))fail();
  return {areas:list(m.areas,Object.keys(fields)),skills:list(m.skills,strengths.map((_,i)=>i)),
    styles:list(m.styles,preferences.map((_,i)=>i)),year:m.year,level:m.level,job:bounded(m.job,70)};
}
function checkedMarks(input){
  checkShape(input,Object.keys(blankMarks()));
  if(!["zh","en","math","extGrade"].every(k=>input[k]===""||grades.includes(input[k]))||
    !["","pass","fail"].includes(input.csd)||!["","M1","M2"].includes(input.ext)||
    typeof input.complete!=="boolean"||!Array.isArray(input.electives)||input.electives.length!==3||
    !input.electives.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(x=>typeof x==="string")&&
      (pair[0]===""||Object.hasOwn(subjects,pair[0]))&&(pair[1]===""||grades.includes(pair[1]))))fail();
  if(input.ext||input.extGrade||input.electives.some(([k,v])=>k||v)){
    const errors=readGrades(input).errors;
    if(errors.length)throw Error("請檢查目標及預計成績。"+errors.join(" "));
  }
  return {...input,electives:input.electives.map(pair=>pair.slice())};
}
const envelope=["format","version","day","profile","match","junior","progress","grades"];
function check(data,rows){
  checkShape(data,envelope);
  if(data.format!=="min-si-gin.portfolio"||data.version!==1||!validDay(data.day))fail();
  const {profile:p,grades:marks}=data;
  checkShape(p,["interests","job","experiences","next","targets"]);
  const known=new Set(rows.map(identity));
  if(!Array.isArray(p.targets)||p.targets.length>maxTargets||new Set(p.targets).size!==p.targets.length)fail();
  if(!p.targets.every(id=>known.has(id)))throw Error("暫時無法對應一個或以上的目標課程，請核對學年與名錄版本。");
  const profile={interests:bounded(p.interests,500),job:bounded(p.job,100),
    experiences:bounded(p.experiences,1800),next:bounded(p.next,500),targets:p.targets.slice()};
  if(marks!==null)checkShape(marks,["goals","forecast"]);
  if(data.junior===undefined)fail();
  const junior=data.junior===null?null:exportJunior(importJunior(data.junior));
  if(junior?.target&&!rows.some(r=>r.code===junior.target&&referenceFor(r)))throw Error("找不到此備份所選的聯招例子，請核對學年與名錄版本。");
  return {format:data.format,version:1,day:data.day,profile,match:readMatch(data.match),
    junior,
    progress:validateProgress(data.progress),
    grades:marks===null?null:{goals:checkedMarks(marks.goals),
      forecast:marks.forecast===null?null:checkedMarks(marks.forecast)}};
}
export function snapshot(state,rows,includeGrades=false,day=hongKongDay()){
  const {job,interests,experiences,next,targets,goals}=state.profile??newProfile();
  const m=state.match;
  const match=m?{job:m.job,areas:m.areas,skills:m.skills,styles:m.styles,level:m.level,year:m.year}:null;
  const grades=includeGrades?{goals,forecast:state.dse?.input?{...blankMarks(),...state.dse.input}:null}:null;
  return check({format:"min-si-gin.portfolio",version:1,day,profile:{job,interests,experiences,next,targets},
    match,grades,junior:exportJunior(state.junior),progress:state.progress??newProgress()},rows);
}
export function readPortfolio(text,rows){
  if(typeof text!=="string"||text.length>maxBytes||new TextEncoder().encode(text).length>maxBytes)fail();
  let obj;
  try{obj=JSON.parse(text);}catch{fail();}
  return check(obj,rows);
}
export function applyPortfolio(state,checked){
  // Commit validated sections together. Private applications have a separate lifecycle.
  const {profile,match,grades,junior,progress}=checked;
  const next={profile:{...profile,goals:grades?.goals??state.profile?.goals??blankMarks()},
    junior:junior?importJunior(junior):undefined,progress,
    match:match?{...match,limit:6,show:Boolean(match.job||match.areas.length||match.skills.length||match.styles.length)}:undefined};
  if(grades?.forecast)next.dse={input:grades.forecast,checked:false,query:"",level:"",status:"all",limit:8};
  delete state.folioSearch;
  Object.assign(state,next);
}

// Explicit snapshots only. A second tab cannot silently overwrite a newer save.
export function portfolioDevice(shared,storage=()=>window.localStorage){
  let baseline,available=false;
  function read(){
    if(shared)throw Error("共用模式不會讀寫私人檔案。");
    try{return storage().getItem(portfolioKey);}catch{throw Error("無法讀取本機。請使用檔案備份。");}
  }
  function load(){
    baseline=read(); available=true;
    return baseline;
  }
  function write(text){
    const current=read();
    if(!available||current!==baseline)throw Error("另一分頁已更改本機副本，請先下載備份，再重新開啟生涯檔案。");
    try{
      if(text===null)storage().removeItem(portfolioKey);
      else storage().setItem(portfolioKey,text);
    }catch{throw Error("裝置未能儲存或刪除檔案。請檢查瀏覽器設定，或下載備份。");}
    baseline=text;
  }
  return {load,write};
}
