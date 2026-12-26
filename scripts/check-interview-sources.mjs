// Maintenance-only. No user input, browser storage, or student data is requested.
import { readFile, writeFile, rename } from "node:fs/promises";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { catalogueRows } from "../src/course-library.js";
import { hongKongDay } from "../src/interview-calendar.js";

const states = ["changed","failed","skipped","initial","unchanged"];
const statuses = new Set(["unknown","conflict"]);
// HKCC publishes this single 18.5 MB handbook for all four affected courses.
const hkccGuide = "https://www.hkcc-polyu.edu.hk/filemanager/tc/content_91/PolyU%20HKCC%20Guide%20to%20Enrolment%202027-28.pdf";

// Keep monitoring programmes clarified after the original 421-record review.
// Always use the bundled catalogue, never follow URLs supplied by a prior report.
export function watchList(rows=catalogueRows) {
  return rows.filter(r=>!r.archived && !r.intake && (r.schedule.monitor || statuses.has(r.schedule.kind)))
    .map(({index,institution,code,title,year,route,schedule})=>{
      const urls=[...new Set(schedule.sources.map(([,link])=>{
        const parsed=new URL(link);
        if (parsed.protocol!=="https:" || parsed.username || parsed.password || parsed.port)
          throw new Error("Unexpected catalogue URL for row "+index);
        parsed.hash="";
        return parsed.href;
      }))];
      if (!urls.length) throw new Error("Missing source for "+index);
      return {index,institution,code:code||"",title,year:year??null,route,kind:schedule.kind,
        note:schedule.note,reviewedOn:schedule.checkedOn,tags:schedule.tags,dates:schedule.dates,urls};
    });
}

function fingerprint(value) {
  return createHash("sha256").update(value).digest("hex");
}

export async function readSource(url, fetcher=fetch) {
  // Stop on redirects outside the same institution. Review renamed domains manually.
  const handbook=url===hkccGuide;
  const maxBytes=(handbook?24:8)*1024*1024;
  const signal=AbortSignal.timeout(handbook?720000:16000);
  const domain=new URL(url).hostname.replace(/^www\./,"");
  let current=url, http=null;
  try {
    for (let step=0;step<4;step++) {
      const response=await fetcher(current,{signal,redirect:"manual",headers:{
        "User-Agent":"MinSiGin-AdmissionsReview/1.0 (+https://github.com/lok274/min-si-gin)",
        "Accept-Language":"zh-HK,zh-Hant;q=0.9,en;q=0.8"
      }});
      http=response.status;
      const location=response.headers.get("location");
      if ([301,302,303,307,308].includes(http)&&location) {
        await response.body?.cancel();
        const u=new URL(location,current);
        if (u.protocol!=="https:" || u.hostname.replace(/^www\./,"")!==domain || u.port || u.username || u.password)
          throw new Error("redirect-review");
        current=u.href;
        continue;
      }
      if (http!==200 || Number(response.headers.get("content-length"))>maxBytes) {
        await response.body?.cancel();
        throw new Error(http===200?"size-limit":"HTTP "+http);
      }
      let size=0;
      const chunks=[];
      for await (const part of response.body) {
        size+=part.length;
        if(size>maxBytes) throw new Error("size-limit");
        chunks.push(part);
      }
      const bytes=Buffer.concat(chunks);
      const type=response.headers.get("content-type")??"";
      if (bytes.subarray(0,5).toString()==="%PDF-" && size>=300)
        return {http,digest:fingerprint(bytes),excerpt:"PDF"};
      if (/\.pdf$/i.test(new URL(current).pathname)|| !/(text\/(plain|html)|application\/xhtml)/i.test(type))
        throw new Error("unexpected-document");
      const decoded=new TextDecoder(type.match(/charset\s*=\s*["']?([\w-]+)/i)?.[1] ?? "utf-8").decode(bytes);
      const body=decoded.replace(/<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi," ")
        .replace(/<!--[\s\S]*?-->|<[^>]*>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&")
        .replace(/\s+/g," ").trim();
      if(body.length<100||/just a moment|attention required!|access denied|checking your browser|verify you are human|404 not found|page not found|找不到網頁|找不到頁面|系統維護中/i.test(body.slice(0,350)))
        throw new Error("unreadable-page");
      // Keep labels only, never excerpts from the original publication.
      const signals=[["面試",/面試|面试|interview/i],["筆試",/筆試|笔试|written test/i],
        ["試演",/試演|试演|audition/i],["作品集",/作品集|portfolio/i]];
      const excerpt=signals.filter(([,pattern])=>pattern.test(body)).map(([label])=>label).join("、");
      return {http,digest:fingerprint(body),excerpt};
    }
    throw new Error("redirect-limit");
  } catch (error) {
    return {http,error:signal.aborted?"timeout":String(error.message).slice(0,100)};
  }
}

export async function checkSources({rows=catalogueRows,baseline,limit=Infinity,offline=false,
  read=readSource, pause=850, checkedOn=hongKongDay()}={}) {
  const courses=watchList(rows);
  if (baseline && (baseline.version!==1 || !Array.isArray(baseline.sources))) throw new Error("Invalid baseline");
  const prior=new Map(baseline?.sources.map(s=>[s.url,s]));
  const urls=[...new Set(courses.flatMap(r=>r.urls))];
  const results=new Map();
  const jobs=new Map();
  for (const [index,url] of urls.entries()){
    const old=prior.get(url);
    const previousDigest=old?.digest??null;
    const item={url,status:"skipped",http:null,digest:previousDigest,previousDigest,
      lastSuccess:old?.lastSuccess??null,error:null,excerpt:old?.excerpt??""};
    results.set(url,item);
    if (offline||index>=limit) continue;
    const host=new URL(url).hostname.replace(/^www\./,"");
    if (!jobs.has(host)) jobs.set(host,[]);
    jobs.get(host).push(item);
  }
  // Hostnames are serialised, with a maximum of four active hosts.
  const queue=[...jobs.values()].sort((a,b)=>b.length-a.length);
  async function worker() {
    while(queue.length) {
      const group=queue.shift();
      for (const [i,item] of group.entries()) {
        if (i) await delay(pause);
        let update;
        try { update=await read(item.url); }
        catch { update={error:"network-error"}; }
        item.http=update.http??null;
        if (!update.digest || update.error) {
          item.error=update.error??"invalid-response";
          item.status="failed";
          continue;
        }
        item.status=!item.previousDigest?"initial":item.previousDigest===update.digest?"unchanged":"changed";
        item.lastSuccess=checkedOn;
        item.digest=update.digest;
        item.excerpt=update.excerpt??"";
      }
    }
  }
  await Promise.all(Array.from({length:4},worker));
  const sources=[...results.values()];
  for (const course of courses) {
    const matches=course.urls.map(url=>results.get(url));
    course.status=states.find(s=>matches.some(m=>m.status===s));
    course.changed=matches.filter(m=>m.status==="changed").map(m=>m.url);
    course.failed=matches.filter(m=>m.status==="failed").map(m=>m.url);
  }
  const summary={courses:courses.length,sources:sources.length};
  for(const state of states) summary[state]=sources.filter(s=>s.status===state).length;
  return {version:1,checkedOn,summary,sources,courses};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {values:args}=parseArgs({options:{
    baseline:{type:"string"},output:{type:"string"},offline:{type:"boolean"},limit:{type:"string"}
  }});
  if (args.limit && !/^\d+$/.test(args.limit)) throw new Error("--limit must be a non-negative integer");
  let baseline;
  if (args.baseline) {
    try { baseline=JSON.parse(await readFile(args.baseline,"utf8")); }
    catch (error) { if (error.code!=="ENOENT") throw error; }
  }
  const result=await checkSources({baseline,offline:args.offline,limit:args.limit===undefined?Infinity:Number(args.limit)});
  const json=JSON.stringify(result,null,2)+"\n";
  if (args.output) {
    const temp=args.output+"."+process.pid+".tmp";
    await writeFile(temp,json,{flag:"wx"});
    await rename(temp,args.output);
    console.log(JSON.stringify(result.summary));
  } else process.stdout.write(json);
}
