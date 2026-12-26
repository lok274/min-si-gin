// Biweekly refresh for official admissions pages. This job never reads student data.
import {mkdir,readFile,writeFile,rename} from "node:fs/promises";
import {openSync,closeSync,unlinkSync} from "node:fs";
import {join,resolve} from "node:path";
import {setTimeout as delay} from "node:timers/promises";
import {parseArgs} from "node:util";
import {fileURLToPath,pathToFileURL} from "node:url";
import {checkSources} from "./check-interview-sources.mjs";
import {hongKongDay} from "../src/interview-calendar.js";
import {kinds,formats} from "../src/interview-review.js";
import {validDay} from "../src/plan-records.js";

const base=fileURLToPath(new URL("../data/interview-baseline.json",import.meta.url));
const defaultDir=fileURLToPath(new URL("../interview-updates/",import.meta.url));
export function nextRun(previous){
  if(!validDay(previous))throw Error("Invalid last scan date");
  return new Date(Date.parse(previous)+14*86400000).toISOString().slice(0,10);
}
const name={initial:"首次取得",changed:"內容有變",unchanged:"未見變更",failed:"讀取失敗",skipped:"未檢查"};
const csvCell=v=>{
  const str=String(v??"");
  return '"'+(/^\s*[=+\-@]/.test(str)?"'":"")+str.replaceAll('"','""')+'"';
};
export function reportFiles(result){
  const {checkedOn,summary:s,courses,sources}=result;
  const rows=[["院校","課程編號","課程","名錄學年","申請途徑","現有分類","評核形式","已核實說明或待核提示","資料核對日","日程","網頁狀態","內容有變","讀取失敗","全部來源"]];
  const md=["# 面試見｜院校面試資料更新","",
    `香港日期 ${checkedOn}，下次例行檢查 ${nextRun(checkedOn)}。`,"",
    `追蹤 ${s.courses} 個課程選項及 ${s.sources} 個官方網址。${s.changed} 個來源有變，${s.initial} 個首次讀取，${s.unchanged} 個內容相同，${s.failed} 個未能讀取。`,
    "","網頁變動可能來自版面或其他學年的公告。請核對申請途徑、學年和課程，再採用面試資料。未有新消息或讀取失敗時保留上次紀錄。",""];
  const byUrl=new Map(sources.map(s=>[s.url,s]));
  for(const course of courses){
    const {institution,code,title,year,status,kind,urls,changed,failed}=course;
    rows.push([institution,code,title,year||"待核實",course.route,kinds[kind],course.tags.map(key=>formats[key]).join("、"),course.note,course.reviewedOn,
      course.dates.map(e=>[e.date,e.end,e.label].filter(Boolean).join(" ")).join(" / "),name[status],changed.join(" "),failed.join(" "),urls.join(" ")]);
  }
  for(const [title,states] of [["優先核對的更新",["changed","initial"]],["須重試的來源",["failed"]]]){
    md.push("## "+title,"");
    const subset=[...byUrl.values()].filter(s=>states.includes(s.status));
    if(!subset.length)md.push("無。","");
    for(const source of subset){
      const related=courses.filter(c=>c.urls.includes(source.url));
      md.push(`- ${name[source.status]} · [${new URL(source.url).hostname}](<${source.url}>) · ${related.length} 項`+
        (source.status==="failed"?` · HTTP ${source.http??"未取得"}，上次成功 ${source.lastSuccess??"未有"}`:
          ` · ${source.excerpt||"未辨識到明確關鍵字"}`),
        "  "+related.slice(0,6).map(c=>c.code||c.title).join("、")+(related.length>6?"等，詳見清單。":""));
    }
    md.push("");
  }
  return {"report.md":md.join("\n"),"courses.csv":"\ufeff"+rows.map(row=>row.map(csvCell).join(",")).join("\r\n")+"\r\n",
    "latest.json":JSON.stringify(result,null,2)+"\n"};
}
async function atomicWrite(file,contents) {
  const tmp=file+"."+process.pid+".tmp";
  await writeFile(tmp,contents,{flag:"wx"});
  await rename(tmp,file);
}
export async function update({dir=defaultDir,today=hongKongDay(),force=false,check=checkSources,baselinePath=base}={}){
  await mkdir(dir,{recursive:true});
  const lock=join(dir,".running");
  const handle=openSync(lock,"wx");
  function release(){
    closeSync(handle);
    unlinkSync(lock);
  }
  process.once("exit",release);
  try{
    let previous;
    try{previous=JSON.parse(await readFile(join(dir,"latest.json"),"utf8"));}
    catch(e){
      if(e.code!=="ENOENT")throw e;
      previous=JSON.parse(await readFile(baselinePath,"utf8"));
    }
    const due=nextRun(previous.checkedOn);
    if(!validDay(today)||previous.checkedOn>today)throw Error("Check the date or previous snapshot");
    if(!force&&today<due)return {scanned:false,next:due};
    const result=await check({baseline:previous,checkedOn:today});
    const {sources,skipped,failed}=result.summary;
    if(!sources||skipped||sources===failed)throw Error("No complete scan available, keeping previous snapshot");
    // Commit the latest snapshot last. A failed scan never moves the next check.
    const files=reportFiles(result);
    const history=join(dir,"history");
    await mkdir(history,{recursive:true});
    await atomicWrite(join(history,today+".json"),files["latest.json"]);
    for(const [name,text] of Object.entries(files))await atomicWrite(join(dir,name),text);
    return {scanned:true,checkedOn:today,next:nextRun(today),...result.summary};
  }finally{process.off("exit",release);release();}
}
// An optional local runner for a computer that stays on. Wake periodically
// so a sleep/resume or clock change does not delay an overdue run by two weeks.
export function sleepUntil(next,now=Date.now()) {
  const start=Date.parse(next+"T09:00:00+08:00");
  return Math.min(24*3600000,Math.max(60000,start-now));
}
export async function watch({dir,run=update,sleep=delay,log=console.log,warn=console.error}={}){
  for(;;){
    let wait;
    try{
      const result=await run({dir});
      log(JSON.stringify(result));
      wait=sleepUntil(result.next);
    }catch(error){
      warn(error.message);
      wait=6*3600000;
    }
    await sleep(wait);
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {values}=parseArgs({options:{force:{type:"boolean"},watch:{type:"boolean"},dir:{type:"string"}}});
  const dir=values.dir?resolve(values.dir):defaultDir;
  if(values.watch&&values.force)throw Error("--watch and --force are mutually exclusive");
  process.once("SIGINT",()=>process.exit(130));
  process.once("SIGTERM",()=>process.exit(143));
  if(values.watch)await watch({dir});
  else console.log(JSON.stringify(await update({force:values.force,dir})));
}
