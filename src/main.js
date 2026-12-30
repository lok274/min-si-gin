import {taskRoute,taskMenu,guideButton} from "./student-tasks.js";
import {openStudentGuide} from "./student-guide.js";
import "./student-guide.css";
import "./student-tasks.css";
import {readPhrase,negativeHint} from "./interest-words.js";
import {guideFocus,shorterSearch} from "./student-help.js";
import "./progress.css";
import {progressReport,onProgressReport} from "./progress-data.js";
import { planner } from "./planner.js";
import { calendarView, escapeHTML, interviewPanel } from "./interview-view.js";
import { downloadReminder } from "./interview-calendar.js";
import { scheduleCaption } from "./interview-review.js";
import "./classroom.css";
import {filterRecovery} from "./filter-feedback.js";
import "./career.css";
import { quickButton, teacherButton, openPracticeSetup, classroomWelcome, observationForm, printObservation } from "./classroom.js";
import { topics, readLesson, prepareLesson } from "./short-practice.js";
import './catalogue-search.css';
import './competency-review.css';
import './voice-coach.css';
import './training.css';
import './reading.css';
import {readingControl,returnControl,layoutChoices,setupReading} from "./reading-tools.js";
import "./mobile-reading.css";
import { competencyReview, updateCompetencyReview } from './competency-review.js';
import { voiceMeter, updateVoiceMeter, voiceFeedback } from './voice-coach.js';
import { interviewerStyles, stylePicker, autoInterviewer, styleDescription } from './interviewer-style.js';
import { beginRetry, endRetry, baseTopic, nextRound, canChangeContext, twoChecks } from './retry-session.js';
import {chainSetting,dependentTurns,isSecondProbe,turnLabel} from "./interview-turns.js";
import {createCoachView,comparisonAdvice} from "./coach-view.js";
import {focusLabel} from "./coach-feedback.js";
import "./coach.css";
import {exactFirst,parseCatalogueQuery, matchesQuery, matchesInterview, interviewFilters, compatibleFilters, searchYears, groupSearch, groupQueryNote } from './catalogue-search.js';
import { groupPractice } from "./group-practice.js";
import { createInterviewSession } from "./interview-session.js";
import {gradeAim} from "./grade-practice.js";
import { reportHighlights, motivationSummary, retryHint } from './report-feedback.js';
import { courseId, clearHistory, recentKey as recentCourseStorageKey, drawPrefix, sameSubmission, hasDraft } from "./history.js";
import { createMicrophone } from "./microphone.js";
import { answerLimit, createAnswerTimer, adaptTimePrompt } from "./answer-timer.js";
import { catalogueCoverage, inYear, cohortLabel } from './programmes.js';
import { createSceneView, sceneStage } from './scene-view.js';
import { subjectAreas } from './catalogue-subjects.js';
import { fundingTypes } from './catalogue-funding.js';
import { admissionExamples, courseLibrary, interviewSlots, programs, catalogueRows, interviewVariants } from './course-library.js';
import { departureMessage, questionClarification } from './interview-activities.js';
import { drawPractice, languages, practiceLanguage, practiceQuestionLanguage, standardQuestions } from './practice-plan.js';

const screens = [
  [0, "主畫面", "揀課程後由面試通知開始。"],
  [2, "面試通知", "閱讀報到時間、地點、文件和語言，然後前往接待處。"],
  [4, "校園報到", "核對房間並出示文件，領取候考號碼。等候區叫到你嘅號碼先可以入場。"],
  [5, "面試室", "可以喺答題工具請老師澄清題意。面試途中會按課程安排實作，小組協作題亦可以練習回應模擬考生。"],
  [8, "離場", "補充最後一點後，聽老師交代模擬結果通知渠道，離場再睇練習報告。"],
  [6, "面試報告", "答完即睇一個優點、一個改進重點和一個參考答法。可展開逐題回顧。"]
];

const state = {
  page:0, course:2, lang:practiceLanguage(admissionExamples[2]), venue:"",
  index: 0, draw: null, answers: new Map(),
  queue:null, selfReview:[false,false]
};
const { programme, officialCourse, courseDetails, freeQuestion, parentOf, questionLabel, route, question, isEnglish, questionLanguage, parentEntry, content, currentPrompt, cueFor, defaultResponse, choiceOutline, answeredCount, reportEntries, entryFor } = createInterviewSession(state);
const modes = {choice:"選擇題", type:"打字", mic:"錄音"};
const pad = n => String(n).padStart(2,"0");
const screen = document.querySelector("#screen");
const dialog = document.querySelector("#dialog");
document.querySelector("#scene-mode").insertAdjacentHTML("afterend",readingControl());
const refreshReading=setupReading(screen,dialog);
const sceneView = createSceneView();
let screenMotion;
let response;
const microphone = createMicrophone({
  onLevel:updateVoiceMeter,
  refresh: selector => updateResponse(dialog.open ? undefined : selector),
  running: () => answerTimer.running, halt: () => haltTimer(), resume: startRecordingTimer
});
const drafts = new Map();
const entryParams = new URLSearchParams(location.search);
const invitation = readLesson(entryParams);
const schoolEntry=location.hash.startsWith("#school=");
const sharedEntrance = schoolEntry || entryParams.get("shared")==="1" || entryParams.has("lesson");
let notes,paused;
let sharedDevice = sharedEntrance;
let choosingPractice=false;
const standardTitle="面試見｜香港選科、升學及面試練習";
const standardSubtitle=document.querySelector(".brand-sub").textContent;
const planning=planner({dialog,pausedPractice,
  // A lesson remains a lesson. A shared timetable opens the S3 worksheet.
  initialGrade:entryParams.has("lesson")?null:schoolEntry?"3":entryParams.get("grade"),
  changeMode(){
    // Rebuild the home view when changing the available tools. Keep the
    // other grades' drafts in memory, outside the visible and keyboard UI.
    cancelRecentUndo();
    choosingPractice=false;
    catalogueOrigin=null;
    expandedFilters=false;
    render();
    screen.querySelector('[data-audience][aria-pressed=true]')?.focus({preventScroll:true});
  },shared:()=>sharedDevice,openDialog,openCourse:openLibrary,start:startLesson,practiceTile:courseTile,
  openPractice(){
    choosingPractice=true;
    render();
    window.scrollTo(0,0);
    screen.querySelector("#catalog-search").focus({preventScroll:true});
  },
  handover:()=>{
    if(!sharedDevice||!confirm(planning.grade===6?
      "清除本分頁的申請清單、日期、成績、面試練習、錄音及所有年級的暫存資料，然後交機？":planning.grade===5?
      "清除本分頁的預計成績、課程比較、收藏、升學計劃及所有年級的暫存資料，然後交機？":planning.grade===4?
      "清除本分頁的職業比較、生涯計劃及所有年級的暫存資料，然後交機？":planning.focused?
      "清除本分頁所有年級的遊戲進度、印章、造型、收藏及其他暫存資料（包括"+(planning.grade===3?"選科組合、":"")+"答案和錄音），然後交機？":
      "清除本分頁的選科、成績、清單、嘉年華進度、印章、造型和收藏、面試答案、錄音及暫存資料，然後交機？"))return;
    recentDraws.clear();
    nextTicketByBlock.clear();
    recentCourseIds=[];
    careerRequest++;
    pendingExit=undefined;
    catalogueOrigin=null;
    resetPaths();
    resetCatalogues();
    clearPractice();
    go(0,"handover");
  },
  search:()=>{
    dialog.close();
    const courses=screen.querySelector("details.course-section");
    if(courses)courses.open=true;
    Object.assign(catalogue,initialCatalogue);
    expandedFilters=false;
    refreshCatalogue();
  }
});
const competencyChecks = new Map();
const comparisons = new Map();
const coach=createCoachView(questionLabel,audioPlayer);
let viewedComparison;
function resetTraining() {
  paused=undefined;
  competencyChecks.clear();
  comparisons.clear();
  coach.reset();
  viewedComparison=undefined;
  notes=undefined;
  Object.assign(state,{style:"standard",grade:undefined,styleChoice:undefined,timeLimit:undefined,retry:null,round:0,short:null,chained:false});
}
const playbackURLs = new Map();
const answerTimer = createAnswerTimer({onChange:updateTimer, onExpire:expireTimer});
let queueTimer;
const waitingCallInterval = 3000;
const candidatesAhead = 2;
const nextTicketByBlock = new Map();
let pageBeforeDialog;
let pendingExit;
const initialCatalogue = {year:"", autoYear:false, institution:"", subject:"", level:"", funding:"", interview:"", search:"", byJob:false, job:"", browse:false, page:1};
// Keep S6 searches independent of career filters in the general directory.
const generalCatalogue={...initialCatalogue},practiceCatalogue={...initialCatalogue};
let catalogue=generalCatalogue;
function resetCatalogues(){
  for(const view of [generalCatalogue,practiceCatalogue])Object.assign(view,initialCatalogue);
  choosingPractice=false;
  expandedFilters=false;
}
const selectedPaths=[];
let careerTools;
let careerRequest=0;
// Occupations are never written to history, invitation URLs or shared storage.
function resetPaths() {
  selectedPaths.length=0;
  catalogue.byJob=false;
  catalogue.job="";
  catalogue.browse=false;
}
function refreshTray() {
  const tray=screen.querySelector("#career-tray");
  if (tray) tray.innerHTML=careerTools?.comparisonTray(selectedPaths)??"";
}
// Only carry the reading position for the originating course in this dialog.
let courseReturn;
function displayPath(index) {
  openDialog("畢業出路",planning.back()+careerTools.profileView(index,selectedPaths,catalogue.job.trim()),true);
  const origin=courseReturn;
  if(origin?.index!==index)return;
  const back=dialog.querySelector(origin.library?"[data-library]":"[data-admissions]");
  if(!back)return;
  back.textContent=origin.library?"← 返回詳情及題庫":"← 返回入讀要求";
  dialog.querySelector(".dialog-head").after(back);
  back.onclick=event=>{
    event.stopPropagation();
    courseReturn=null;
    if(origin.library)openLibrary(index);
    else openAdmissions(index);
    dialog.querySelectorAll("details").forEach((node,i)=>{
      if(origin.sections[i]!==undefined)node.open=origin.sections[i];
    });
    dialog.scrollTop=origin.scroll;
    dialog.querySelector(".library-careers")?.focus({preventScroll:true});
  };
}
function displayComparison() {
  if(!selectedPaths.length) return dialog.close();
  openDialog("比較課程出路",planning.back()+careerTools.comparisonView(selectedPaths),true);
}
function filterByJob(text) {
  if(dialog.open) dialog.close();
  Object.assign(catalogue,{job:text,byJob:true,page:1,browse:false});
  expandedFilters=false;
  refreshCatalogue();
  focusCatalogueItem(screen.querySelector("#occupation"));
}
async function careerAction(target) {
  if(![0,switchCoursePage].includes(state.page))return;
  const data=target.dataset;
  const seq=++careerRequest;
  const status=screen.querySelector("#career-status");
  if(!careerTools) {
    if(!status)return;
    status.textContent="正在載入職業資料…";
    try { careerTools=await import("./career-view.js"); }
    catch {
      if(!target.isConnected || seq!==careerRequest || dialog.open!==dialog.contains(target))return;
      const msg="暫時未能載入職業資料，請檢查連線後重新整理。其他練習仍可使用。";
      if(dialog.open) openDialog("畢業出路",'<p role="alert">'+msg+'</p>');
      else status.textContent=msg;
      return;
    }
    status.textContent="";
  }
  if(!target.isConnected || seq!==careerRequest || dialog.open!==dialog.contains(target))return;
  if(data.careers!==undefined){
    const index=Number(data.careers);
    courseReturn=target.matches(".library-careers")?{
      index,library:Boolean(dialog.querySelector('[data-field="library-course"]')),
      scroll:dialog.scrollTop,sections:Array.from(dialog.querySelectorAll("details"),node=>node.open)
    }:null;
    return displayPath(index);
  }
  if(data.careerRelated!==undefined) {
    Object.assign(catalogue,initialCatalogue,{year:catalogue.year});
    return filterByJob(data.careerRelated);
  }
  if(data.careerMode!==undefined) {
    if(data.careerMode==="close") {
      Object.assign(catalogue,{byJob:false,job:"",page:1});
      expandedFilters=false;
      return refreshCatalogue();
    }
    let text="";
    if(data.careerMode==="use-query") {
      text=parseCatalogueQuery(catalogue.search).withoutYear;
      catalogue.search="";
      catalogue.autoYear=false;
    }
    return filterByJob(text);
  }
  if(data.job!==undefined)return filterByJob(data.job);
  if(data.careerList!==undefined) {
    const query=parseCatalogueQuery(catalogue.search);
    const rows=catalogueScope().filter(row=>matchesQuery(row,query));
    return openDialog("職業一覽",careerTools.jobList(rows),true);
  }
  if(data.careerWiden!==undefined) {
    const text=catalogue.job;
    Object.assign(catalogue,initialCatalogue);
    return filterByJob(text);
  }
  if(data.careerStart!==undefined) {
    const lesson=careerTools.careerLesson(Number(data.careerStart),Number(data.occupation),dialog.querySelector("#career-lang").value);
    if(lesson)return startLesson(lesson);
    return;
  }
  if(data.careerClear!==undefined) {
    selectedPaths.length=0; refreshTray();
    return focusCatalogueItem(screen.querySelector("#catalog-search"));
  }
  if(data.careerCompare!==undefined)return displayComparison();
  const index=Number(data.careerToggle??data.careerRemove);
  if(!catalogueRows[index])return;
  const fromTray=pageBeforeDialog?.closest("#career-tray");
  const at=selectedPaths.indexOf(index);
  if(at>=0)selectedPaths.splice(at,1);
  else if(data.careerToggle!==undefined && selectedPaths.length<2)selectedPaths.push(index);
  refreshTray();
  if(fromTray)pageBeforeDialog=screen.querySelector("#career-tray button") ?? screen.querySelector("#catalog-search");
  if(data.careerRemove!==undefined) {
    if(!selectedPaths.length)pageBeforeDialog=screen.querySelector("#catalog-search");
    return displayComparison();
  }
  const lang=dialog.querySelector("#career-lang").value;
  displayPath(index);
  dialog.querySelector("#career-lang").value=lang;
  dialog.querySelector("[data-career-toggle]").focus();
}
const cataloguePageSize = 15;
const switchCoursePage = 7;
const departurePage = 8;

const recentCourseLimit = 3;
const recentUndoDuration = 5000;
const courseIds = admissionExamples.map(courseId);
const courseIndexById = new Map(courseIds.map((id,index) => [id,index]));
const recentDraws = new Map();
let canStoreDraws = true;
let recentCourseIds = [];
let useRecentCourseStorage = true;
let pendingRecentUndo = null;
let recentUndoTimer;

function readRecentCourseIds() {
  if (sharedDevice) return [];
  if (!useRecentCourseStorage) return recentCourseIds;
  try {
    const stored = JSON.parse(localStorage.getItem(recentCourseStorageKey) ?? "[]");
    if (Array.isArray(stored)) {
      return [...new Set(stored.filter(id => courseIndexById.has(id)))].slice(0,recentCourseLimit);
    }
  } catch {
    // Storage can be unavailable, or contain a value from an older build.
  }
  return recentCourseIds;
}

function rememberCourse(index) {
  if (sharedDevice) return;
  const id = courseIds[index];
  const previous = readRecentCourseIds();
  recentCourseIds = [id,...previous.filter(courseId => courseId !== id)].slice(0,recentCourseLimit);
  if (!useRecentCourseStorage || previous[0] === id) return;
  try {
    localStorage.setItem(recentCourseStorageKey,JSON.stringify(recentCourseIds));
  } catch {
    useRecentCourseStorage = false;
  }
}

function replaceRecentCourseIds(ids) {
  let storage;
  try {
    storage = localStorage;
    if (ids.length) storage.setItem(recentCourseStorageKey,JSON.stringify(ids));
    else storage.removeItem(recentCourseStorageKey);
  } catch {
    if (storage) return false;
  }
  recentCourseIds = ids;
  return true;
}

function beginQuestionDraw() {
  const storageKey = drawPrefix + courseIds[state.course];
  let previous = recentDraws.get(storageKey);
  if (canStoreDraws && !sharedDevice) {
    try {
      previous = JSON.parse(localStorage.getItem(storageKey)) ?? previous;
    } catch {
      // The in-memory draw works when storage is unavailable or invalid.
    }
  }
  state.round=nextRound(previous?.round);
  const variants = interviewVariants(state.course,state.lang,state.round);
  state.draw = drawPractice(variants,previous,state.lang);
  const ids = Object.fromEntries(Object.entries(state.draw).map(([key,variant]) => [key,variant.id]));
  ids.round=state.round;
  recentDraws.set(storageKey,ids);
  if (canStoreDraws && !sharedDevice) {
    try {
      localStorage.setItem(storageKey,JSON.stringify(ids));
    } catch {
      canStoreDraws = false;
    }
  }
}

function startCourse(chosenCourse) {
  const begin = () => {
    microphone.cancel();
    drafts.clear();
    resetTraining();
    response = undefined;
    Object.assign(state, {
      course:chosenCourse, grade:planning.grade, draw:null, groupTask:null, styleChoice:"auto",
      style:autoInterviewer(catalogueRows[chosenCourse]).style,
      lang:practiceLanguage(admissionExamples[chosenCourse]),
      venue:"", answers:new Map(), index:0, queue:null, selfReview:[false,false]
    });
    go(2);
  };
  return exitWithConfirmation(begin);
}
function startLesson(lesson) {
  return exitWithConfirmation(()=>{
    clearPractice();
    notes={role:0,values:[["",""],["",""]]};
    const grade=lesson===invitation?undefined:planning.grade;
    Object.assign(state,lesson,{venue:"",grade,chained:grade===6&&lesson.chained===true});
    go(5);
  });
}

function clearPractice() {
  microphone.cancel();
  drafts.clear();
  resetTraining();
  response = undefined;
  Object.assign(state,{draw:null,groupTask:null,answers:new Map(),index:0,queue:null,selfReview:[false,false]});
}
function hasAnswerRecords() {
  return Boolean(paused) || notes?.values.some(pair=>pair.some(text=>text.trim())) || comparisons.size>0 || !!state.retry || [...state.answers.values()].some(entry => !["skip","pending"].includes(entry.mode))
    || [...drafts.values()].some(hasDraft) || (state.page === 5 && (hasDraft(response) || microphone.busy));
}
function exitWithConfirmation(next) {
  if (!hasAnswerRecords()) return next();
  pendingExit = next;
  openDialog("清除作答紀錄？", `<p>這次的答案、草稿、錄音、自評和觀察表會被清除。</p>
    <div class="actions end"><button class="quiet" data-action="close">保留練習</button>
      <button class="cta" data-action="confirm-exit">清除並繼續</button></div>`);
}
function title(kicker, heading, sub = "") {
  return `<header class="screen-head"><p class="eyebrow">${kicker}</p><h1>${heading}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
}
function stepButton(number, text, style = "cta") {
  return `<button class="${style}" data-step="${number}">${text}</button>`;
}
function catalogOption(value,label,chosen) {
  return `<option value="${escapeHTML(value)}" ${value === chosen ? "selected" : ""}>${escapeHTML(label)}</option>`;
}
function courseIdentifier(course) {
  return [course.institution,course.code].filter(Boolean).map(escapeHTML).join(" · ");
}
function groupedBy(rows, field) {
  const groups = new Map();
  for (const row of rows) {
    const label = row[field];
    if (!groups.has(label)) groups.set(label,[]);
    groups.get(label).push(row);
  }
  return [...groups.entries()].sort(([a],[b]) => a.localeCompare(b,"zh-HK"));
}
function matchesCatalogueSubject(row, value) {
  return !value || value === "area:" + row.area || value === "subject:" + row.subject;
}
function hasCatalogueFilter() {
  return Boolean(catalogue.year || catalogue.institution || catalogue.subject || catalogue.level || catalogue.funding || catalogue.interview);
}
function catalogueFilters(){
  const {institution,subject,level,funding,interview}=catalogue;
  return {
    institution:["院校",row=>!institution||row.institution===institution],
    subject:["細分學科",row=>matchesCatalogueSubject(row,subject)],
    level:["課程程度",row=>!level||row.level===level],
    interview:["面試安排及評核形式",row=>matchesInterview(row,interview)],
    funding:["資助類別",row=>!funding||row.fundingInfo.type===funding]
  };
}
function catalogueScope(except) {
  const filters=catalogueFilters();
  if(except)delete filters[except];
  const checks=Object.values(filters);
  return catalogueRows.filter(row=>inYear(row,catalogue.year)&&checks.every(([,test])=>test(row)));
}
function catalogueInstitutionOptions() {
  return catalogOption("","所有院校",catalogue.institution) +
    groupedBy(catalogueScope("institution"),"institution").map(([institution,courses]) =>
      catalogOption(institution,`${institution} · ${courses.length}`,catalogue.institution)).join("");
}
function catalogueSubjectOptions() {
  const areas = new Map(groupedBy(catalogueScope("subject"),"area"));
  return catalogOption("","所有學科",catalogue.subject) + subjectAreas.map(area => {
    const courses = areas.get(area);
    if (!courses) return "";
    return `<optgroup label="${escapeHTML(area)}">
      ${catalogOption("area:" + area,`全部${area} · ${courses.length}`,catalogue.subject)}
      ${groupedBy(courses,"subject").map(([subject,items]) =>
        subject === area ? "" : catalogOption("subject:" + subject,`${subject} · ${items.length}`,catalogue.subject)).join("")}
    </optgroup>`;
  }).join("");
}
function catalogueLevelOptions() {
  const order = {"學士":0,"副學士":1,"高級文憑":2};
  const levels = groupedBy(catalogueScope("level"),"level")
    .sort(([left],[right]) => (order[left] ?? 3) - (order[right] ?? 3));
  return catalogOption("","所有程度",catalogue.level) +
    levels.map(([level,courses]) => catalogOption(level,`${level} · ${courses.length}`,catalogue.level)).join("");
}
function catalogueFundingOptions() {
  const rows = catalogueScope("funding");
  return catalogOption("","所有資助類別",catalogue.funding) +
    Object.entries(fundingTypes).map(([type,label]) => {
      const count = rows.filter(row => row.fundingInfo.type === type).length;
      return count ? catalogOption(type,`${label} · ${count}`,catalogue.funding) : "";
    }).join("");
}
function fundingBadge({type,label}) {
  return `<span class="funding-badge" data-funding="${type}">${escapeHTML(label)}</span>`;
}
function fundingDetails({fundingInfo,fundingNote}) {
  return `<p class="funding-details hint">${fundingBadge(fundingInfo)} ${escapeHTML(fundingInfo.detail)}</p>${fundingNote ? `<p class="hint year-note">${escapeHTML(fundingNote)}</p>` : ""}`;
}
function courseInfo(row, meta) {
  if (row.intake) return `<button class="course" data-change-info="${row.index}">
    <span class="change-label">${escapeHTML(row.intake.label)}</span>
    <strong>${escapeHTML(row.title)}</strong><small>${meta}</small>
    <span class="course-cohort">查閱異動及官方來源 →</span></button>`;
  return `<div class="course">
    <strong>${escapeHTML(row.title)}</strong>
    <small>${meta}</small>
    <span class="course-cohort">${escapeHTML(cohortLabel(row))} · ${escapeHTML(scheduleCaption(row.schedule))}</span>
    ${row.schedule.kind==="conflict" ? '<span class="change-label">先向院校確認</span>' : ""}
    ${row.formerTitles ? '<small>曾用名 · '+row.formerTitles.map(escapeHTML).join('、')+'</small>' : ""}
    ${row.fundingNote?.includes("須獲評審批准") ? '<small>轉辦須獲評審批准，請先核實</small>' : ""}
    ${fundingBadge(row.fundingInfo)}
  </div>`;
}
function practiceActions(row) {
  return `<div class="tile-actions" role="group" aria-label="${escapeHTML(row.title)} · ${courseIdentifier(row)}">
    ${quickButton(row.index)}
    <button type="button" class="outline small" data-start-course="${row.index}">完整面試 →</button>
    ${planning.grade===6?`<button type="button" class="back small" data-group-drill="${row.index}">小組討論</button>
      <button class="back small" data-library="${row.index}">面試題庫</button>`:""}
  </div>`;
}
function courseTile(row) {
  const {index} = row;
  const meta = [...new Set([row.institution,row.code,row.level,row.subject].filter(label=>label&&label!==row.title))].map(escapeHTML).join(" · ");
  if (row.intake) return `<article class="course-tile change-tile">${courseInfo(row,meta)}</article>`;
  return `<article class="course-tile" style="--stripe:${programs[index].color}">
    ${courseInfo(row,meta)}
    ${catalogue.job.trim()?'<p class="career-match">相關職業 · '+careerTools.matchRoles(index,catalogue.job).map(role=>escapeHTML(role.title)+(role.gated?"（核對資格）":"")).join("、")+'</p>':""}
    ${practiceActions(row)}
    ${planning.grade===6?"":
    `<details class="tile-more" ${planning.isTeacher?"open":""}>
      <summary aria-label="詳情、出路及教師同題 · ${courseIdentifier(row)}">詳情、出路及教師同題</summary>
      <div class="tile-extra">
        <button class="back small tile-link" data-library="${index}" aria-label="${escapeHTML(row.title)} · ${courseIdentifier(row)} · ${escapeHTML(cohortLabel(row))} · 課程詳情及題庫">詳情及題庫 <span aria-hidden="true">↗</span></button>
        <button class="back small tile-path" data-careers="${index}" aria-label="${escapeHTML(row.title)} · 畢業出路">畢業出路</button>
        ${teacherButton(index)}
      </div>
    </details>`}
  </article>`;
}
let catalogueSuggestion;
function filteredCourses(query,undo) {
  catalogueSuggestion=null;
  if (!catalogue.browse && !hasCatalogueFilter() && !query.terms.length && !query.year && !catalogue.job.trim()) {
    return `<p class="hint catalog-count" id="catalog-count" role="status">共 ${catalogueScope().length} 個選項。<button type="button" class="path-text" data-browse-all>瀏覽全部課程 →</button></p>
      ${planning.grade===6&&state.page===0?'<button class="cta small" data-try-quick>用示例課程試做 5 分鐘短練 →</button>':""}`;
  }
  const job=catalogue.job.trim();
  const rank=exactFirst(query)??(()=>0);
  const match=job?careerTools.roleSearch(job):null;
  const matches = catalogueScope().filter(row => matchesQuery(row,query) && (!match || match(row.index).length))
    .sort((left,right) => rank(left,right) || left.title.localeCompare(right.title,"zh-HK")
    || left.institution.localeCompare(right.institution,"zh-HK"));
  const changed = !catalogue.year && !job && query.terms.length && !hasCatalogueFilter()
    ? catalogueRows.filter(row => row.intake && matchesQuery(row,query)) : [];
  const pages = Math.ceil(matches.length / cataloguePageSize);
  catalogue.page = Math.min(catalogue.page, Math.max(1,pages));
  const first = (catalogue.page - 1) * cataloguePageSize;
  const visible = matches.slice(first,first + cataloguePageSize);
  let adjustment="";
  if(!matches.length&&!changed.length&&!job&&hasCatalogueFilter()&&!yearConflict(query)){
    const candidates=catalogueRows.filter(row=>matchesQuery(row,query));
    const filters={year:["學年",row=>inYear(row,catalogue.year),row=>!query.year&&inYear(row,"")],...catalogueFilters()};
    const plan=filterRecovery(candidates,Object.values(filters));
    if(plan.count){
      const keys=plan.indices.map(i=>Object.keys(filters)[i]);
      catalogueSuggestion={keys,label:plan.label,count:plan.count};
      adjustment=plan.hint;
      if(query.terms.length) adjustment+=`名錄另有 ${candidates.filter(row=>inYear(row,query.year)).length} 個符合關鍵字的選項。`;
    }
    if(!plan.count&&candidates.length) adjustment="請核對收生學年或收生異動。";
  }
  const suggestion=catalogueSuggestion;
  const edit=!matches.length&&!changed.length&&!job&&catalogue.search.trim();
  const shorter=edit&&!suggestion&&!query.years.length&&!yearConflict(query)?shorterSearch(catalogue.search,word=>{
    const next=parseCatalogueQuery(word);
    return !next.year&&catalogueScope().some(row=>matchesQuery(row,next));
  }):"";
  return `<p class="hint catalog-count" id="catalog-count" tabindex="-1" role="status">${matches.length
    ? `共 ${matches.length} 個課程${pages > 1 ? ` · 顯示 ${first + 1}–${first + visible.length}` : ""}`
    : changed.length ? "符合的舊課程已有收生異動。" : adjustment ? `搵唔到符合篩選的課程。${escapeHTML(adjustment)}` : yearConflict(query) ? "搵唔到課程。請先核對上面的學年。" : job ? "搵唔到課程。試試較短的職業名稱。" : "搵唔到課程。試試縮短關鍵字。"}${undo?" "+escapeHTML(undo.message)+"。":""}</p>
  ${suggestion?`<button type="button" class="outline recovery" data-action="relax-catalogue">放寬${escapeHTML(suggestion.label)}，查看 ${suggestion.count} 個課程</button>`:""}
  ${shorter?`<button type="button" class="outline recovery" data-action="shorter-catalogue" data-shorter="${escapeHTML(shorter)}">試搜「${escapeHTML(shorter)}」</button>`:""}
  ${edit?'<button type="button" class="outline recovery" data-action="edit-catalogue">返回修改關鍵字</button>':""}
  ${undo?`<button type="button" class="outline recovery" data-action="undo-catalogue">${undo.search?"復原搜尋":"復原篩選"}</button>`:""}
  ${changed.length ? `<div class="review-matches"><span>另有 ${changed.length} 個舊條目</span>
    ${changed.slice(0,3).map(r=>`<button class="path-text" data-change-info="${r.index}">${escapeHTML(r.code || r.title)} · ${escapeHTML(r.intake.label)} ↗</button>`).join("")}
    ${changed.length>3 ? '<button class="back small" data-catalog-query="year:changes">查看全部異動</button>' : ""}</div>` : ""}
  ${!matches.length && job && !yearConflict(query) ? `<div class="no-path">
    <button class="outline small" data-career-list>瀏覽職業一覽</button>
    ${hasCatalogueFilter() || catalogue.search ? '<button class="outline small" data-career-widen>只按職業搜尋</button>':""}</div>`:""}
  ${planning.grade!==6 && !matches.length && !changed.length && !job && query.terms.length && !yearConflict(query) ? '<button class="outline small" data-career-mode="use-query">改按職業搜尋</button>':""}
  ${!matches.length && hasCatalogueFilter() && query.terms.length && !yearConflict(query) ? '<button class="outline small" data-catalog-query="clear-filters">只按關鍵字搜尋</button>' : ""}
  ${visible.length ? `<div class="courses">${visible.map(courseTile).join("")}</div>` : ""}
  ${pages > 1 ? `<nav class="catalog-pagination" aria-label="課程分頁">
    <button class="outline small" data-catalog-page="${catalogue.page-1}" ${catalogue.page === 1 ? "disabled" : ""}>← 上一頁</button>
    <span class="hint">第 ${catalogue.page}／${pages} 頁</span>
    <button class="outline small" data-catalog-page="${catalogue.page+1}" ${catalogue.page === pages ? "disabled" : ""}>下一頁 →</button>
  </nav>` : ""}`;
}
let expandedFilters = false;
function syncFilterDisclosure() {
  const open = expandedFilters;
  const toggle = screen.querySelector('[data-action="toggle-filters"]');
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent = open ? "收起篩選" : "篩選及日程";
  screen.querySelector(".catalog-hints").hidden = !open || Boolean(catalogue.search.trim()) || catalogue.byJob;
  screen.querySelector(".review-links").hidden = !open;
  const jobHints=screen.querySelector(".job-hints");
  if(jobHints)jobHints.hidden=Boolean(catalogue.job);
}
function catalogueControls() {
  const interviewRows = catalogueScope("interview");
  const interviewOptions = Object.entries(interviewFilters).map(([value,label]) => {
    const count = interviewRows.filter(row => matchesInterview(row,value)).length;
    return count ? catalogOption(value,`${label} · ${count}`,catalogue.interview) : "";
  }).join("");
  const yearOptions = [["","課程名錄（跨學年）"], ...searchYears.map(y => [y,y]), ["unknown","學年待核實"],["changes","收生異動（停收及更名）"]];
  return `<div class="catalog-filter-header">
      <div class="catalog-field cohort-field">
        <label for="catalog-year">收生學年</label>
        <select id="catalog-year" class="select" data-catalog-filter="year" aria-describedby="catalog-guidance">
          ${yearOptions.map(([value,label]) => catalogOption(value,label,catalogue.year)).join("")}
        </select>
      </div>
      <button type="button" class="outline small" data-action="toggle-filters" aria-controls="catalog-advanced catalog-examples catalog-dates" aria-expanded="${expandedFilters}">${expandedFilters ? "收起篩選" : "篩選及日程"}</button>
    </div>
    <div class="catalog-filters" id="catalog-advanced">
      <div class="catalog-field">
        <label for="catalog-funding">資助類別</label>
        <select id="catalog-funding" class="select" data-catalog-filter="funding">
          ${catalogueFundingOptions()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-institution">院校</label>
        <select id="catalog-institution" class="select" data-catalog-filter="institution">
          ${catalogueInstitutionOptions()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-subject">細分學科</label>
        <select id="catalog-subject" class="select" data-catalog-filter="subject">
          ${catalogueSubjectOptions()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-level">課程程度</label>
        <select id="catalog-level" class="select" data-catalog-filter="level">
          ${catalogueLevelOptions()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-interview">面試安排及評核形式</label>
        <select id="catalog-interview" class="select" data-catalog-filter="interview" aria-describedby="catalog-guidance">
          ${catalogOption("","所有安排",catalogue.interview)}${interviewOptions}
        </select>
      </div>
    </div>
    <p class="hint" id="catalog-guidance">${catalogue.year==="changes" ? "舊條目僅供查閱，可按課程查看公告和新名稱。" : "名錄學年與面試通告可能不同。未列明不等於免試。"}</p>`;
}
function yearConflict(query) {
  return query.unsupported || query.years.length > 1 || (query.year && query.year !== catalogue.year);
}
function catalogueNote(query) {
  const label = year => year === "changes" ? "收生異動" : year === "unknown" ? "學年待核實" : escapeHTML(year);
  if (yearConflict(query)) {
    const issue = query.unsupported ? "名錄未收錄搜尋中嘅學年。"
      : query.years.length > 1 ? "每次只可以搜尋一個學年。"
      : `搜尋嘅 ${label(query.year)} 同已選嘅 ${label(catalogue.year)} 唔一致。`;
    const options = query.unsupported ? searchYears : query.years;
    return `<span>${issue}</span>${options.map(year =>
      `<button data-catalog-query="year:${escapeHTML(year)}" data-year-switch="${escapeHTML(year)}">切換至 ${label(year)}</button>`).join("")}
      <button data-catalog-query="keep-year">移除搜尋中嘅學年</button>`;
  }
  const notes = [groupQueryNote(query)].filter(Boolean);
  if(catalogue.job.trim()){
    const job=readPhrase(catalogue.job);
    if(job.negative)notes.push(negativeHint);
    if(job.activity)notes.push("按「"+escapeHTML(job.activity.label)+"」尋找相關職業。");
  }
  if (catalogue.autoYear && query.year!=="changes") notes.push(`已按搜尋切換至 ${label(query.year)}，移除學年字眼可返回最新記錄。`);
  for (const term of query.terms) {
    if (term.alias) notes.push(`「${term.alias}」按學銜「${term.title}」搜尋。`);
    if (term.practice === "group") notes.push('模擬練習，非院校安排。<button data-catalog-query="group-official">只看小組面試課程</button>');
    if (term.interview === "group") notes.push('名錄列明設小組面試。<button data-catalog-query="group-practice">不限課程練小組討論</button>');
  }
  return [...new Set(notes)].join(" ");
}
function catalogueContents(undo) {
  const query = parseCatalogueQuery(catalogue.search);
  syncQueryYear(query);
  return `<div class="panel catalog-picker">
    <div class="catalog-header">
      <h2 id="catalog-heading" tabindex="-1">揀課程練習面試</h2>
      ${guideButton("catalogue")}
      <button class="back small" data-action="reset-catalogue" ${hasCatalogueFilter() || catalogue.search || catalogue.byJob || catalogue.browse ? "" : "disabled"}>清除搜尋及篩選</button>
    </div>
    <div class="path-line search-header">
      <label for="catalog-search">搜尋課程</label>
      ${planning.grade===6?"":`<button type="button" class="path-text" data-career-mode="${catalogue.byJob?"close":"open"}" aria-expanded="${catalogue.byJob}">
        ${catalogue.byJob?"移除職業條件":"按職業搵課程"} <span aria-hidden="true">${catalogue.byJob?"−":"＋"}</span></button>`}
    </div>
    <div class="catalog-field catalog-search">
      <input type="search" id="catalog-search" data-catalog-search value="${escapeHTML(catalogue.search)}" placeholder="例如 ${planning.grade===6?"護理":"我想做護士"}、VTC、JS3648" aria-describedby="catalog-query-note catalog-count" enterkeyhint="search">
    </div>
    <p role="status" class="hint" id="career-status"></p>
    ${catalogue.byJob?careerTools.jobSearch(catalogue.job):""}
    <div id="catalog-controls">${catalogueControls()}</div>
    <div id="catalog-examples" class="catalog-hints" role="group" aria-label="搜尋例子" ${!expandedFilters || catalogue.search.trim() || catalogue.byJob ? "hidden" : ""}>
      <span>試吓</span>
      ${["理大 護理",`SSSDP ${searchYears.at(-1)}`,"小組面試"].map(example =>
        `<button data-catalog-query="${escapeHTML(example)}">${escapeHTML(example)}</button>`).join("")}
    </div>
    <div id="catalog-dates" class="review-links" ${expandedFilters?"":"hidden"}>
      <button class="path-text" data-interview-calendar>面試日程及限期</button>
      <button class="path-text" data-catalog-query="收生異動">停收及更名</button>
    </div>
    <div id="catalog-query-note" class="hint" role="status">${catalogueNote(query)}</div>
    </div>
    ${planning.grade===6?"":`<div id="career-tray">${careerTools?.comparisonTray(selectedPaths)??""}</div>`}
    <div id="catalog-results">${filteredCourses(query,undo)}</div>${returnControl("catalogue")}`;
}
function choicesOfProgramme() {
  return `<div class="course-directory" data-course-directory>
    ${catalogueContents()}
  </div>`;
}
function setCatalogueYear(year,autoYear = false) {
  const kept = compatibleFilters(catalogueRows,catalogue,year);
  Object.assign(catalogue,kept,{year,autoYear,page:1});
}
function syncQueryYear(query) {
  if (catalogue.year && !catalogue.autoYear) return false;
  const year = query.years.length === 1 && !query.unsupported ? query.year : "";
  if (year === catalogue.year) return false;
  setCatalogueYear(year,Boolean(year));
  return true;
}
function trackCatalogue(){
  if(state.page!==0)return;
  const used=Boolean(catalogue.search.trim()||hasCatalogueFilter()||catalogue.byJob||catalogue.browse);
  planning.catalogue(used);
}
function refreshCatalogue(field) {
  trackCatalogue();
  const directory = screen.querySelector("[data-course-directory]");
  directory.innerHTML = catalogueContents();
  const fieldTarget = field && directory.querySelector(`[data-catalog-filter="${field}"]`);
  focusCatalogueItem(fieldTarget?.getClientRects().length ? fieldTarget : directory.querySelector("#catalog-search"));
}
function focusCatalogueItem(element) {
  if (!element) return;
  element.focus({preventScroll:true});
  const rect = element.getBoundingClientRect();
  if (rect.top < 4 || rect.bottom > innerHeight - 4) element.scrollIntoView({block:"center"});
}
// Returning from the simulated invitation should land back on the same visible
// card, even when a different programme was chosen in the library dialog.
let catalogueOrigin;
document.addEventListener("click",event => {
  if (![0,switchCoursePage].includes(state.page) || dialog.open) return;
  const button = event.target.closest(".course-tile button");
  if (!button || button.matches(".recent-remove")) return;
  // A pointer tap in WebKit may leave focus on the search field.
  button.focus({preventScroll:true});
  const tile = button.closest(".course-tile");
  const start = tile.querySelector("[data-start-course]");
  if (!start) return;
  const index = Number(start.dataset.startCourse);
  catalogueOrigin = {index, recent: Boolean(tile.closest(".recent-courses")), saved:Boolean(tile.closest("[data-apply-target]")),
    action:button.getAttributeNames().find(name=>name.startsWith("data-")),
    expanded:[...tile.parentElement.querySelectorAll(".tile-more[open]")].map(more=>
      more.closest(".course-tile").querySelector("[data-start-course]").dataset.startCourse),
    scroll:window.scrollY};
},true);
function restoreCatalogueFocus() {
  if (!catalogueOrigin) return;
  const {index,recent,saved,action,expanded,scroll} = catalogueOrigin;
  catalogueOrigin = null;
  const root = saved?"[data-apply-target]":recent?"#recent-practices":"#catalog-results";
  const tile = screen.querySelector(`${root} [data-start-course="${index}"]`)?.closest(".course-tile");
  if (!tile) return;
  const directory=tile.closest("details.course-section");
  if(directory)directory.open=true;
  for(const card of tile.parentElement.querySelectorAll(".course-tile")){
    const more=card.querySelector(".tile-more");
    if(more)more.open=expanded.includes(card.querySelector("[data-start-course]").dataset.startCourse);
  }
  const target=tile.querySelector(`button[${action}]`);
  // Include the end-of-list return button before restoring the bottom offset.
  refreshReading();
  window.scrollTo(0,scroll);
  focusCatalogueItem(target);
}
function removeYear(query, year) {
  if (year==="changes") return query.withoutYear;
  return query.withoutYear.replace(/不收新生|已更名|已合併/g,"").trim().replace(/\s+/g," ");
}
function applyCatalogueHint(value) {
  const query = parseCatalogueQuery(catalogue.search);
  if (value==="收生異動") {
    Object.assign(catalogue,initialCatalogue,{search:"收生異動"});
  } else if (value.startsWith("year:")) {
    const year = value.slice(5);
    if (!searchYears.includes(year) && year !== "unknown" && year !== "changes") return;
    setCatalogueYear(year);
    catalogue.search = removeYear(query,year);
  } else if (value === "group-practice" || value === "group-official") {
    catalogue.search = groupSearch(catalogue.search,value === "group-practice");
    if (value === "group-practice") catalogue.interview = "";
  } else if (value === "keep-year") catalogue.search = removeYear(query,catalogue.year);
  else if (value === "clear-filters") Object.assign(catalogue,initialCatalogue,{search:catalogue.search,byJob:catalogue.byJob,job:catalogue.job});
  else catalogue.search = value;
  expandedFilters = false;
  catalogue.page = 1;
  refreshCatalogue();
}
function changeCatalogueFilter(field, value) {
  if (field === "year") {
    if (!value || catalogue.year==="changes") {
      catalogue.search = removeYear(parseCatalogueQuery(catalogue.search),value);
    }
    setCatalogueYear(value);
  } else if (field) Object.assign(catalogue,{[field]:value,page:1});
  else {
    expandedFilters = false;
    Object.assign(catalogue,initialCatalogue);
  }
  refreshCatalogue(field);
}
function updateCourseResults() {
  // Keep the original search input and its IME composition/cursor while typing.
  const query = parseCatalogueQuery(catalogue.search);
  if (syncQueryYear(query)) screen.querySelector("#catalog-controls").innerHTML = catalogueControls();
  trackCatalogue();
  syncFilterDisclosure();
  screen.querySelector("#catalog-query-note").innerHTML = catalogueNote(query);
  screen.querySelector('[data-action="reset-catalogue"]').disabled = !hasCatalogueFilter() && !catalogue.search && !catalogue.byJob && !catalogue.browse;
  screen.querySelector("#catalog-results").innerHTML = filteredCourses(query);
}
function courseSwitcher(index, field) {
  return `<label class="library-language">切換課程
    <select class="select" data-field="${field}" data-course-switcher>
      ${groupedBy(catalogueRows.filter(row=>inYear(row,catalogue.year) || row.index===index),"institution").map(([institution,rows]) => `<optgroup label="${escapeHTML(institution)}">
        ${rows.map(row => catalogOption(row.index,[row.title,row.code,row.fundingInfo.label,cohortLabel(row)].filter(Boolean).join(" · "),index)).join("")}
      </optgroup>`).join("")}
    </select>
  </label>`;
}
function publishedExamples(examples) {
  if (!examples?.length) return "";
  return `<section class="library-bank published-examples">
    <h3>院校公開甄選資料</h3>
    ${examples.map(example => `<div class="library-question">
      <p class="hint">${escapeHTML(example.context)}</p>
      ${example.items.map(item => `<p lang="${item.lang || "zh-HK"}">${escapeHTML(item.text)}</p>`).join("")}
      <a class="official-link" href="${escapeHTML(example.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(example.label)} ↗</a>
    </div>`).join("")}
  </section>`;
}
function admissionButton(index, style = "outline small") {
  return `<button class="${style}" data-admissions="${index}">查看 DSE 入讀要求</button>`;
}

function reviewNote(row) {
  if (!row.review) return "";
  const {reviewed,scope,note}=row.review;
  return `<p class="note admission-review"><strong>${escapeHTML(scope)}</strong><br>${escapeHTML(note)}<br>查閱日期 <time>${reviewed}</time> · 名錄${escapeHTML(cohortLabel(row))}</p>`;
}
function libraryActions(index) {
  const row = catalogueRows[index];
  return `<div class="library-actions" role="group" aria-label="${escapeHTML(row.title)} · ${escapeHTML(cohortLabel(row))}">
    <button type="button" class="cta small" data-start-course="${index}">${planning.grade===6?"完整模擬面試":"開始這個課程"}</button>
    ${quickButton(index)} ${planning.grade===6?"":teacherButton(index)}
  </div>`;
}

function practiseThis(index,topic,set,round=0) {
  const lang=practiceLanguage(admissionExamples[index]);
  const english=practiceQuestionLanguage(lang,topic)==="en";
  return `<button class="outline small" data-practise-this="${index}" data-topic="${topic}" data-set="${set}" data-round="${round}">
    直接練這題 · ${english?"英文":lang==="cmn"?"普通話":"廣東話"} →</button>`;
}
function showIntake(index) {
  const row=catalogueRows[index];
  if (!row?.intake) return;
  openDialog("收生異動", `${planning.back()}<article class="admission-card"><p class="hint">${courseIdentifier(row)}</p>
    <h3>${escapeHTML(row.title)}</h3>${interviewPanel(row,catalogueRows)}</article>`,true);
}
function openLibrary(index) {
  const official = admissionExamples[index];
  const info = courseLibrary[index];
  if (!official || !info) return;
  if (official.intake) return showIntake(index);
  const {area,subject} = catalogueRows[index];
  const language = practiceLanguage(official);
  const variants = interviewVariants(index,language);
  const scenarioSets = [variants,interviewVariants(index,language,1),interviewVariants(index,language,2)];
  const alreadyOpen = dialog.open;
  openDialog("院校資料及題庫", `
    ${planning.back()}
    ${courseSwitcher(index,"library-course")}
    <article class="admission-card">
      <p class="admission-school">${courseIdentifier(official)}</p>
      <h3>${escapeHTML(official.title)}</h3>
      <p class="course-cohort">${escapeHTML(cohortLabel(official))} · ${escapeHTML(scheduleCaption(catalogueRows[index].schedule))}</p>
      ${libraryActions(index)}
      ${planning.tools(index)}
      ${planning.grade===6?"":`<button class="outline small library-careers" data-careers="${index}">畢業出路及升學方向 →</button>`}
      ${interviewPanel(catalogueRows[index],catalogueRows)}
      ${fundingDetails(official)}
      <p class="hint">${[area,subject !== area ? subject : "",info.duration,official.route].filter(Boolean).map(escapeHTML).join(" · ")}</p>
      ${info.modules?.length ? `<h4>官方課程單元</h4><ul class="list admission-notes">
        ${info.modules.map(([zh,en]) => `<li>${escapeHTML(zh)} <span class="hint" lang="en">· ${escapeHTML(en)}</span></li>`).join("")}
      </ul>` : ""}
      <h4>${escapeHTML(info.focusLabel || "課程重點")}</h4>
      <ul class="list admission-notes">${info.subjects.map(subject => `<li>${escapeHTML(subject)}</li>`).join("")}</ul>
      ${reviewNote(official)}
      <div class="admission-entry">${admissionButton(index)}</div>
      <ul class="admission-sources" aria-label="官方資料">
        ${official.sources.map(([label,url]) => `<li><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a></li>`).join("")}
      </ul>
    </article>
    ${publishedExamples(info.publicExamples)}
    <section class="library-bank">
      <h3>模擬題庫</h3>
      <p class="hint">練習用${languages[language]}，實際語言以院校通知為準。標準面試自動抽題，再按題目和回答追問。</p>
      ${planning.grade===6?chainSetting(true):""}
      ${standardQuestions.map(key => {
        const parent = parentOf(key);
        const prompts = variants.map(({questions}) => questions[key] || questions[parent].openFollow);
        const promptLanguage = practiceQuestionLanguage(language,key);
        const english = promptLanguage === "en";
        const field = english ? "en" : "zh";
        if (key==="evidence" || key==="collaboration") {
          const material=key==="evidence";
          return `<details class="library-set">
            <summary>${questionLabel(key,index)} · 3 組${material?"材料":"情境"}</summary>
            ${scenarioSets.map((round,i)=>{
              const task=round[0].questions[key];
              const extra=!material && !task.activity ? groupPractice(area,promptLanguage,i) : null;
              return `<h4>情境 ${i+1}</h4>
              ${material ? renderMaterial(task.material,promptLanguage) : task.activity ? renderActivity(task.activity,promptLanguage) : ""}
              ${[...new Map(round.map(v=>[v.questions[key][field],v])).values()]
                .slice(0,material?2:1).map(v=>libraryPrompt(v.questions[key],language==="cmn")
                  + (extra ? "" : practiseThis(index,key,v.id,i))).join("")}
              ${extra ? renderActivity(extra.activity,promptLanguage)+libraryPrompt(extra,language==="cmn")+practiseThis(index,key,round[0].id,i) : ""}`;
            }).join("")}
          </details>`;
        }
        const unique = [...new Map(prompts.map(prompt => [prompt[field] + (prompt.activity?.brief?.[english ? 1 : 0] || ""),prompt])).values()];
        return `<details class="library-set">
          <summary>${questionLabel(key,index)} · ${unique.length} 條${parent ? "追問例子" : "題目"}</summary>
          ${unique.map(prompt =>
            (prompt.activity?.kind === "group" ? renderActivity(prompt.activity,promptLanguage) : "")
            + libraryPrompt(prompt,language === "cmn")
            + (parent ? "" : practiseThis(index,key,variants[prompts.indexOf(prompt)].id))).join("")}
        </details>`;
      }).join("")}
    </section>`, true);
  if (alreadyOpen) dialog.querySelector("[data-course-switcher]").focus();
}

function libraryPrompt(prompt, mandarin) {
  return `<div class="library-question">
    <p lang="${mandarin ? "cmn-Hant" : "zh-HK"}">${escapeHTML(prompt.zh)}</p>
    ${mandarin ? "" : `<p lang="en">${escapeHTML(prompt.en)}</p>`}
  </div>`;
}

function openAdmissions(index) {
  const example = admissionExamples[index];
  if (example?.intake) return showIntake(index);
  if (!example) return;
  const alreadyOpen = dialog.open;
  openDialog("真實課程 DSE 入讀要求", `
    <p class="admission-context">資料適用於本地 HKDSE 申請人。個別資格及計分方法請參閱院校官方資料。</p>
    ${planning.back()}
    ${courseSwitcher(index,"admission-course")}
    <article class="admission-card" aria-label="${escapeHTML(example.title)}">
      <header>
        <p class="admission-school">${courseIdentifier(example)}</p>
        <h3>${escapeHTML(example.title)}</h3>
        ${fundingDetails(example)}
        <p class="hint">${[cohortLabel(example),example.route].filter(Boolean).map(escapeHTML).join(" · ")}</p>
      </header>
      ${libraryActions(index)}
      ${planning.tools(index)}
      ${planning.grade===6?"":`<button class="outline small library-careers" data-careers="${index}">畢業出路及升學方向 →</button>`}
      <button class="back small" data-library="${index}">院校資料及題庫</button>
      ${interviewPanel(catalogueRows[index],catalogueRows)}
      <h4>HKDSE 最低科目要求</h4>
      ${example.requirements.length ? `<dl class="admission-levels">
        ${example.requirements.map(([subject,level]) =>
          `<div><dt>${escapeHTML(subject)}</dt><dd>${escapeHTML(level)}</dd></div>`
        ).join("")}
      </dl>` : '<p class="hint">最低科目要求待核實。名錄未收錄完整科目等級，請按下方官方來源核對指定選修及認可資格。</p>'}
      ${reviewNote(example)}
      <ul class="list admission-notes">${example.notes.map(note => `<li>${escapeHTML(note)}</li>`).join("")}</ul>
      ${example.history ? `<aside class="admission-history">
        <h4>${example.history.year} 實際收生成績</h4>
        <p><strong class="admission-score">${example.history.score}</strong> <span>平均分</span></p>
        <p class="hint">${example.history.method}</p>
      </aside>` : ""}
      <p class="hint admission-disclaimer">達到最低要求後，仍須經院校甄選。歷屆收生成績及計分方法以院校公布為準。</p>
      <ul class="admission-sources" aria-label="官方資料">
        ${example.sources.map(([label,url]) => `<li><a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a></li>`).join("")}
      </ul>
    </article>`, true);
  if (alreadyOpen) dialog.querySelector("[data-course-switcher]").focus();
}

function recentPractices() {
  const recent = readRecentCourseIds();
  if (!recent.length) return "";
  return `<section class="recent-practices" aria-labelledby="recent-heading">
    <div class="recent-header">
      <h2 id="recent-heading">最近練過</h2>
      <button class="back small" data-action="clear-recent-courses">清除最近課程</button>
    </div>
    <div class="courses recent-courses">${recent.map(id => {
      const index = courseIndexById.get(id);
      const course = catalogueRows[index];
      return `<div class="course-tile" style="--stripe:${programs[index].color}">
        ${courseInfo(course,courseIdentifier(course))}
        ${practiceActions(course)}
        <button class="back small recent-remove" data-action="remove-recent-course" data-recent-course-id="${escapeHTML(id)}"
          aria-label="移除 ${escapeHTML(course.title)} · ${courseIdentifier(course)} · ${escapeHTML(cohortLabel(course))} 嘅紀錄">移除</button>
      </div>`;
    }).join("")}</div>
  </section>`;
}
function refreshRecentPractices() {
  const container = screen.querySelector("#recent-practices");
  if (container) container.innerHTML = recentPractices();
}
function updateRecentFeedback(message) {
  const status = screen.querySelector("#recent-status");
  if (!status) return;
  const undo = screen.querySelector("#recent-undo");
  status.textContent = message;
  undo.hidden = !pendingRecentUndo;
  return pendingRecentUndo ? undo : status;
}
function cancelRecentUndo() {
  clearTimeout(recentUndoTimer);
  recentUndoTimer = undefined;
  pendingRecentUndo = null;
}
function expireRecentUndo() {
  const undoWasFocused = document.activeElement?.id === "recent-undo";
  cancelRecentUndo();
  updateRecentFeedback("");
  if (undoWasFocused) screen.focus({preventScroll:true});
}
function privacyHint() {
  if(planning.grade===6)return sharedDevice?"共用模式只在本分頁暫存。用完請按「清除並交機」。":
    "本機會記住最近練習的課程和題號。申請清單可另存，答案和錄音只留在本分頁。";
  if(planning.grade===5)return sharedDevice?"共用模式不會讀寫私人計劃。用完請按「清除並交機」。":
    "成績只留在本分頁。可在「我的計劃」儲存收藏及行動。";
  if(planning.grade===4)return sharedDevice?"共用模式不會讀寫私人計劃。用完請按「清除並交機」。":
    "重載會清除進度。可在「生涯規劃」儲存計劃或列印。";
  if(planning.grade===3){
    const reminder="重載後會清除選科和活動紀錄。";
    return sharedDevice?"共用模式已開啟。用完請按「清除並交機」。":reminder;
  }
  if(planning.focused&&!sharedDevice)return "重新載入或關閉分頁會清除遊戲紀錄。";
  if (sharedEntrance) return "共用模式已開啟。網站不會讀取或儲存私人紀錄。";
  return sharedDevice ? "暫停讀寫私人紀錄。重新載入後要再開啟共用模式。"
    : "預設只記住最近課程和題號。清單和檔案由你選擇是否儲存。";
}
function clearDevice() {
  clearPractice();
  haltTimer(true);
  catalogueOrigin=null;
  resetCatalogues();
  resetPaths();
  if(!planning.focused)refreshCatalogue();
  cancelRecentUndo();
  recentDraws.clear();
  recentCourseIds = [];
  let cleared = planning.clear();
  try { clearHistory(localStorage); } catch { cleared = false; }
  if(planning.focused){
    const status=screen.querySelector("#privacy-hint");
    status.textContent=cleared?"已清除所有年級的紀錄。":"已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。";
    status.focus();
    return;
  }
  refreshRecentPractices();
  updateRecentFeedback(cleared ? "已清除本機所有面試見課程及抽題紀錄。升學規劃已重設。" :
    "已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。")?.focus();
}
function home() {
  if(choosingPractice&&planning.grade===6)return `<section class="apply-practice">
    <div class="apply-top"><button class="path-text" data-step="0">← 中六首頁</button>
      ${sharedDevice?'<button class="back small" data-finish-shared>清除並交機</button>':""}</div>
    <h1>面試實戰</h1>
    <nav aria-label="面試準備">
      <button class="outline small" data-planner="list">申請清單</button>
      <button class="outline small" data-planner="progress" data-training-tab="count">面試倒數</button>
      <button class="outline small" data-planner="progress" data-training-tab="history">練習紀錄</button>
    </nav>
    <p class="hint">短練和完整面試都可選「連環追問」。答完看回饋，再重答對照。題目只供模擬練習。</p>
    <div class="planner" data-apply-saved>${planning.practiceChoices()}</div>
    ${homeDirectory()}</section>`;
  const intro=planning.focused?"":`<section class="hero">
    <div class="hero-copy"><p class="eyebrow">香港 · <span data-study-title>${planning.label}</span></p>
    <h1>你讀中幾？</h1></div>${sceneStage("campus",{className:"campus-hero"})}</section>`;
  return `${intro}${planning.entry()}
  <div class="privacy-controls">
    <label><input type="checkbox" id="shared-device" ${sharedDevice ? "checked" : ""} ${sharedEntrance ? "disabled" : ""}> 共用電腦模式</label>
    <button type="button" class="back small" data-finish-shared ${sharedDevice?"":"hidden"}>清除並交機</button>
    ${sharedEntrance ? "" : `<button class="back small" data-action="clear-device">清除此裝置的紀錄</button>`}
  </div>
  <p class="hint" id="privacy-hint" tabindex="-1">${privacyHint()}</p>
  ${sharedEntrance||planning.focused ? "" : '<a class="school-entry" href="?shared=1">學校共用入口 ↗</a>'}
  ${planning.focused?"":homeDirectory()}`;
}
function homeDirectory(){
  return `<details class="course-section" ${planning.grade<=5&&!catalogue.search&&!hasCatalogueFilter()&&!catalogue.browse&&!catalogue.byJob?"":"open"}>
    <summary ${planning.grade<=5?"":"hidden"}>搜尋課程及練習面試</summary>
    ${planning.grade===6?"":'<p class="plan-note" data-teacher-note hidden>先搜尋課程，再按「教師同題」。</p>'}
    ${choicesOfProgramme()}
    <div class="catalog-extras">
      <button class="back small" data-action="catalog-scope">名錄覆蓋及來源</button>
    </div>
  </details>
  <div id="recent-practices">${recentPractices()}</div>
  <div class="recent-feedback">
    <p id="recent-status" class="hint" role="status" tabindex="-1"></p>
    <button id="recent-undo" class="quiet small" data-action="undo-recent-change" hidden>撤銷</button>
  </div>`;
}
function noticeLanguage(){
  const english={mixed:"Cantonese and English",yue:"Cantonese",en:"English",cmn:"Putonghua"};
  return `<strong lang="zh-HK">${languages[state.lang]}</strong><br>${english[state.lang]}`;
}
function noticeBody() {
  const {slot,schoolDocument} = programme();
  const {englishTitle,code} = officialCourse();
  const documentLabel={"latest school report":"最近一期成績表","Student Learning Profile":"學生學習概覽"};
  return `<article class="interview-email" lang="en-HK">
    <header class="email-header">
      <p class="email-simulation">Simulated email</p>
      <h2>Interview invitation${code ? " · " + escapeHTML(code) : ""}</h2>
    </header>

    <dl class="email-details">
      <dt><span lang="zh-HK">日期</span> <span>Date</span></dt><dd><time datetime="07-15"><span lang="zh-HK">7 月 15 日</span><br>15 July</time></dd>
      <dt><span lang="zh-HK">報到時間</span> <span>Check-in time</span></dt><dd><time datetime="${slot.checkIn}">${slot.checkIn}</time> <small lang="zh-HK">香港時間</small></dd>
      <dt><span lang="zh-HK">面試時間</span> <span>Interview time</span></dt><dd><time datetime="${slot.start}">${slot.start}</time> <small lang="zh-HK">香港時間</small></dd>
      <dt><span lang="zh-HK">報到地點</span> <span>Venue</span></dt><dd><strong lang="zh-HK">${interviewRoomLabel(slot)}外的接待處</strong><br>Reception desk outside Room ${slot.room}, Block ${slot.block}, Teaching Building</dd>
      <dt><span lang="zh-HK">面試語言</span> <span>Interview language</span></dt><dd data-notice-lang>${noticeLanguage()}</dd>
    </dl>
    <h3><span lang="zh-HK">要帶的文件</span> <span>Documents to bring</span></h3>
    <ul class="list">
      <li><span lang="zh-HK">面試通知</span> · A copy of this invitation, either printed or on your phone</li>
      <li><span lang="zh-HK">學生證</span> · Your student ID card</li>
      <li><span lang="zh-HK">${documentLabel[schoolDocument]??"學校文件"}</span> · Your ${schoolDocument}</li>
    </ul>
    <p><strong>Programme</strong> · ${escapeHTML(englishTitle)}</p>
    <p lang="zh-HK">先到接待處報到，再等候叫號。</p>
    <details><summary lang="zh-HK">查看寄件人和邀請信</summary>
      <p>Please report to the reception desk by the check-in time above and wait for your number to be called.</p>
      <dl class="email-details email-metadata">
        <dt>From</dt><dd>Admissions Office <span class="email-address">&lt;admissions@campus.example&gt;</span></dd>
        <dt>To</dt><dd>Applicant</dd>
        <dt>Sent</dt><dd><time datetime="07-08">8 July</time></dd>
      </dl>
    <h3>Invitation to an Admissions Interview</h3>
    <p>Dear Applicant,</p>
    <p>Thank you for your application. We are pleased to invite you to an interview for the programme above.</p>
    <p>If you are unable to attend at the scheduled time, please inform the Admissions Office as soon as possible.</p>
    <p>Kind regards,<br>Admissions Office</p></details>
  </article>`;
}
function notice() {
  return `${title(state.grade===6?"模擬面試通知":"面試通知","先看報到時間和地點")}
  ${sceneStage("study",{className:"campus-strip"})}
  <div class="panel">
    <p class="simulation-info">${escapeHTML(cohortLabel(officialCourse()))} · ${escapeHTML(scheduleCaption(catalogueRows[state.course].schedule))}<br>模擬邀請只供練習，實際安排以院校通知為準。</p>
    ${catalogueRows[state.course].schedule.kind==="conflict" ? interviewPanel(catalogueRows[state.course],catalogueRows) : ""}
    ${noticeBody()}<p class="note prep-note">報到時可以直接出示模擬文件。</p>
    ${stylePicker(state.styleChoice??state.style,catalogueRows[state.course])}
    ${state.grade===6?`<div class="style-picker">
      <label for="mock-language">模擬面試語言</label>
      <select class="select" id="mock-language">${Object.entries(languages).map(([key,label])=>catalogOption(key,label,state.lang)).join("")}</select>
      ${chainSetting(false,state.chained)}
      <p class="hint">文字可觸發不同追問。錄音只供回聽，按情境追問。</p>
    </div>`:""}
    ${gradeAim(state.grade)?`<p class="hint" data-practice-focus>${gradeAim(state.grade).name}練習重點 · ${gradeAim(state.grade).focus}</p>`:""}
    </div>
  <div class="actions">${stepButton(0,"← 返回","back")}${stepButton(4,"前往報到 →")}</div>`;
}
function interviewRoomLabel({block,room}) { return `${block} 座 ${room} 室`; }
function issueWaitingTicket(block) {
  const number = nextTicketByBlock.get(block) ?? 17;
  nextTicketByBlock.set(block,number + candidatesAhead + 1);
  return {block,number,issuedAt:performance.now()};
}
function waitingCall({block,number,issuedAt}) {
  const elapsed = Math.max(0,performance.now() - issuedAt);
  const remaining = Math.max(0,candidatesAhead - Math.floor(elapsed / waitingCallInterval));
  return {
    current:block + String(number - remaining).padStart(3,"0"),
    ticket:block + String(number).padStart(3,"0"),
    remaining,
    delay:waitingCallInterval - elapsed % waitingCallInterval
  };
}
function callAnnouncement({current,ticket,remaining}, slot) {
  return remaining
    ? `現正叫號 ${current}。你嘅候考號碼係 ${ticket}，前面仲有 ${remaining} 位。`
    : `${ticket}，輪到你喇。請到 ${interviewRoomLabel(slot)} 面試。`;
}
function waitingControls(slot, call) {
  const greeting = {
    en:"Good to meet you. Please come in and take a seat. I’m Ms Lee, and this is my colleague Mr Chan.",
    cmn:"你好，請進來坐。我姓李，旁邊是陳老師。我們先請你介紹自己。",
    yue:"你好，請入嚟坐。我姓李，旁邊係陳老師。我哋會先請你介紹自己。"
  };
  const language = {en:"en",cmn:"cmn-Hant",yue:"zh-HK"};
  return `<p class="hint">面試場次 <time datetime="${slot.start}">${slot.start}</time> · ${interviewRoomLabel(slot)}</p>
    <dl class="waiting-board" data-ready="${!call.remaining}">
      <div class="waiting-current"><dt>現正叫號</dt><dd data-current-call>${call.current}</dd></div>
      <div class="waiting-ticket"><dt>你嘅候考號碼</dt><dd>${call.ticket}</dd></div>
    </dl>
    <p class="waiting-status" role="status" aria-atomic="true" data-call-status>${callAnnouncement(call,slot)}</p>
    <p class="note" data-door-greeting lang="${language[state.lang] || language.yue}" ${call.remaining ? "hidden" : ""}>${greeting[state.lang] || greeting.yue}</p>
    <button class="cta waiting-entry" data-action="enter" ${call.remaining ? "disabled" : ""}>入場 →</button>`;
}
function updateWaitingCall() {
  if (state.page !== 4 || !state.queue) return;
  const call = waitingCall(state.queue);
  const current = screen.querySelector("[data-current-call]");
  if (current.textContent !== call.current) {
    current.textContent = call.current;
    screen.querySelector("[data-call-status]").textContent = callAnnouncement(call,programme().slot);
  }
  if (call.remaining) {
    queueTimer = setTimeout(updateWaitingCall,call.delay);
  } else {
    screen.querySelector(".screen-head h1").textContent = "輪到你入場";
    screen.querySelector(".waiting-board").dataset.ready = "true";
    screen.querySelector("[data-door-greeting]").hidden = false;
    screen.querySelector('[data-action="enter"]').disabled = false;
    sceneView.setReady(true);
  }
}
function checkIn() {
  const slot = programme().slot;
  const correct = state.venue === interviewRoomLabel(slot);
  const call = state.queue && waitingCall(state.queue);
  let heading = "你到達接待處";
  let line = "你好，你嚟邊一間房面試？";
  let controls = interviewSlots.map(interviewRoomLabel).map(room =>
    `<button class="choice" data-venue="${room}" aria-pressed="${state.venue === room}">${room}</button>`).join("");
  if (state.venue && !correct) line = "呢間房係另一個面試。麻煩再睇一睇通知上嘅樓座同房號。";
  if (correct) {
    line = "係呢度。請出示面試通知同所需文件。";
    controls = `<button class="cta" data-action="show-documents">出示文件 →</button>`;
  }
  if (call) {
    heading = call.remaining ? "在面試室外等候" : "輪到你入場";
    line = "";
    controls = waitingControls(slot,call);
  }
  return `${title("校園報到",heading)}
  ${sceneStage(call ? "waiting" : "reception",{className:"campus-check-in"})}
  <section class="panel reception-panel">
    <p class="eyebrow">${call ? "等候區" : "接待職員"}</p>
    ${line ? `<h2 class="check-in-line" aria-live="polite">${line}</h2>` : ""}
    <div class="directions">${controls}</div>
    <button class="outline small prep-note" data-action="notice">原地查看通知</button>
  </section>
  <div class="actions">${stepButton(2,"← 返回通知及設定","back")}</div>`;
}
function progress() {
  const count = route().length;
  const index = state.index;
  return `<div class="progress" aria-hidden="true">${Array.from({length:count}, (_,position) => `<span class="${position <= index ? "on" : ""}"></span>`).join("")}</div>`;
}
function canSubmit() {
  if (response.mode === "choice") return response.choice !== null;
  if (response.mode === "type") return Boolean(response.typed.trim());
  return response.mic === "review" && Boolean(response.clip);
}
function audioPlayer(clip) {
  // One object URL per recording, even when repeated in the report and a comparison.
  if (!playbackURLs.has(clip)) playbackURLs.set(clip,URL.createObjectURL(clip));
  const url = playbackURLs.get(clip);
  return `<audio controls preload="none" src="${url}" aria-label="回聽語音回答"></audio>`;
}
let activeSpeech;
function silenceSpeech(){
  if(activeSpeech){
    activeSpeech.onend=activeSpeech.onerror=null;
    activeSpeech=undefined;
    const status=screen.querySelector("#speech-status");
    if(status?.textContent==="正在朗讀…")status.textContent="";
  }
  window.speechSynthesis?.cancel();
}
function pausePlayback(except) {
  for (const audio of document.querySelectorAll("audio")) if(audio!==except)audio.pause();
}
// Audio play events do not bubble. Listen during capture, including report comparisons.
document.addEventListener("play",event=>{
  const audio=event.target;
  if(!(audio instanceof HTMLAudioElement)||audio.paused)return;
  if(microphone.busy||document.hidden)return audio.pause();
  silenceSpeech();
  pausePlayback(audio);
},true);
function clearPlayback() {
  // Cancel pending blob reads before revoking the previous render's URLs.
  for (const audio of document.querySelectorAll("audio")) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  for (const url of playbackURLs.values()) URL.revokeObjectURL(url);
  playbackURLs.clear();
}
function micPanel() {
  const error = `<p class="mic-error" role="status">${escapeHTML(response.micError)}</p>`;
  if (response.mic === "review") {
    return `<div class="mic-panel"><p><strong>已停止錄音</strong> · 咪已關閉</p>
      ${audioPlayer(response.clip)}${voiceFeedback(response.voice)}
      <p class="hint">回聽後按「確認回答」。</p>${error}
      <button class="outline small" data-action="record">重新錄音</button>
      ${state.style==="timed" ? `<p class="hint">重新錄音會由 ${answerLimit(state)} 秒重新計時。只按「繼續計時」唔會開咪。</p>` : ""}</div>`;
  }
  if (response.mic === "recording") {
    return `<div class="mic-panel"><p role="status"><strong>正在錄音</strong> · ${state.style==="timed" ? "倒數完結時自動停錄" : "最長 90 秒，自選計時只作提醒"}</p>
      ${voiceMeter()}<button class="outline" data-action="stop-record">停止錄音</button></div>`;
  }
  if (response.mic === "requesting" || response.mic === "stopping") {
    return `<div class="mic-panel"><p role="status">${response.mic === "requesting" ? "請在瀏覽器提示中允許咪高峰。等候期間不計時。" : "咪已關閉，正在準備錄音回放…"}</p>
      ${response.mic === "requesting" ? '<button class="outline small" data-action="cancel-record-request">取消等候</button>' : ""}</div>`;
  }
  return `<div class="mic-panel"><p>錄音只留在本局分頁，開新一局或關閉分頁即清除。聲音強弱及停頓只在裝置內估算，不會轉寫或評分。請勿說出姓名、電話或證件號碼。</p>${error}
    <button class="outline" data-action="record">開始錄音</button></div>`;
}
function closingWords(entry) {
  if (!entry || entry.mode === "skip") return "";
  if (entry.closingReply) return entry.closingReply;
  if (entry.language === "cmn-Hant") return "謝謝你的回應。我們還有最後一問。";
  const english = entry.language === "en";
  if (entry?.choice === 0) {
    return english
      ? "You can find the learning activities and study arrangements on the programme website."
      : "院校課程頁有列出學習活動同修讀安排。";
  }
  if (entry?.choice === 1) {
    return english
      ? "You could review the introductory materials and note down questions to discuss with your tutor."
      : "可以先睇入門課程資料，有疑問可以記低同導師傾。";
  }
  return english ? "Thank you. We have one last question." : "多謝你。我哋仲有最後一問。";
}

function renderMaterial(material,language) {
  const english = language === "en";
  const field = english ? "en" : "zh";
  const heading = english ? "Interview handout · simulated" : "即場閱讀 · 模擬材料";
  const label = english ? "Record" : "資料";
  return `<figure class="reading-material" lang="${language}">
    <figcaption><span>${heading}</span><strong>${escapeHTML(material.title[english ? 1 : 0])}</strong></figcaption>
    <p>${escapeHTML(material.context[english ? 1 : 0])}</p>
    <dl class="reading-records">${material.records.map(record =>
      `<div><dt>${label} ${record.id}</dt><dd>${escapeHTML(record[field])}</dd></div>`).join("")}</dl>
  </figure>`;
}
function materialCitationControls(material) {
  return `<fieldset class="material-citations">
    <legend>標記引用資料（可選）</legend>
    <div class="row-buttons">
      ${material.records.map(record => `<button type="button" class="segment" data-material-citation="${record.id}" aria-pressed="${response.materialCitation === record.id}">資料 ${record.id}</button>`).join("")}
    </div>
    <p class="hint">打字可直接引用材料，錄音可手動標記。引用兩項時，以手動標記為準。</p>
  </fieldset>`;
}
function renderActivity(activity,language,canRead = false,preview) {
  const english = language === "en";
  const field = english ? 1 : 0;
  if (activity.kind === "group") {
    return `<section class="panel interview-activity" lang="${language}">
      <h2>${english ? "Simulated group discussion" : "模擬小組討論"}</h2>
      <p>${escapeHTML(activity.brief[field])}</p>
      <ol class="candidate-turns">${activity.turns.map((turn,index) => `<li>
        <div class="candidate-label">
          <strong>${english ? "Candidate" : "考生"} ${index === 0 ? "A" : "B"}</strong>
          ${canRead ? `<button class="outline small" data-read-candidate="${index}">${english ? "Read Candidate" : "朗讀考生"} ${index === 0 ? "A" : "B"}</button>` : ""}
        </div>
        <p>${escapeHTML(turn[field])}</p>
      </li>`).join("")}</ol>
    </section>`;
  }
  const portfolio = activity.kind === "portfolio";
  const limit = preview ? preview.timeLimit : state.page===5 && state.style==="timed" ? answerLimit(state) : null;
  const intro = portfolio
    ? ["可以用課堂習作、個人創作或小組作品。小組作品請講清楚自己負責嘅部分。","You can use a class project, personal work or a group piece. For group work, explain your own contribution."]
    : limit ? [`請在 ${limit} 秒內直接示範你會點向新手解說。`,`Demonstrate how to explain this to a beginner in ${limit} seconds.`]
    : ["用約一分鐘，直接示範你會點向新手解說。","Take about a minute and demonstrate how you would explain it to a beginner."];
  return `<section class="panel interview-activity" lang="${language}">
    <h2>${portfolio ? (english ? "Portfolio walkthrough" : "作品講解") : (english ? "Short demonstration" : "短示範")}</h2>
    <p>${intro[field]}</p>
  </section>`;
}
// Keep the exact question for read-aloud and review. Break only at sentence boundaries.
function promptLines(text) {
  const parts = text.length < 42 ? [text] : text.split(/(?<=[。！？])|(?<=[?!])(?=\s+[A-Z])/u);
  return parts.filter(Boolean).map(part=>`<span>${escapeHTML(part)}</span>`).join("");
}
function choiceStatus() {
  return response.choice===null ? "未選答案" : `已選 ${"ABC"[response.choice]}，可以改選。`;
}
function answerPanel() {
  const key = question();
  let fields;
  if (response.mode === "choice") {
    const followHint = "揀一個想法，再按「確認回答」。";
    fields = `<p class="hint">${followHint}</p><div class="answers">${content(key).choices.map((item,index) =>
      `<button class="choice" data-answer="${index}" aria-pressed="${response.choice === index}">
        <span class="letter">${"ABC"[index]}</span><span>${escapeHTML(choiceOutline(key,index))}</span>
      </button>`).join("")}</div>`;
  } else if (response.mode === "type") {
    fields = `<label class="group-label" for="typed">你的回答</label><textarea id="typed" maxlength="1000" data-field="typed" autocomplete="off" placeholder="先寫一句。可以再補充例子。">${escapeHTML(response.typed)}</textarea>`;
  } else {
    fields = micPanel();
  }
  return `<div class="row-buttons" role="group" aria-label="回答方式">${Object.entries(modes).filter(([mode]) => mode !== "choice" || !freeQuestion(key)).map(([mode,label]) =>
    `<button class="segment" data-mode="${mode}" aria-pressed="${response.mode === mode}">${label}</button>`).join("")}</div>
  ${hasOtherDraft(response) ? '<p class="hint draft-warning" role="status">已暫存另一種回答。可以切換返去繼續，提交前會再確認。</p>' : ""}
  ${fields}
  ${response.mode === "choice" ? `<p class="choice-status" role="status" aria-atomic="true">${choiceStatus()}</p>` : ""}
  ${key === "evidence" ? materialCitationControls(content(key).material) : ""}
  <div class="actions">
    <button class="cta" data-action="submit" ${canSubmit() ? "" : "disabled"}>確認回答 →</button>
    <button class="back" data-action="skip">${key === "motive" ? "略過 · 標為未練習" : "跳過這題"}</button>
  </div>`;
}
function interviewerFor(key) {
  return ["motive","scenario","evidence"].includes(baseTopic(key)) ? "chan" : "lee";
}
function speakerFor(key) {
  return interviewerFor(key) === "chan" ? "陳老師 · 課程導師" : "李老師 · 面試主持";
}
function motivationTools(english) {
  const info = courseDetails();
  const subjects = info.modules?.length ? info.modules.map(pair => pair[english ? 1 : 0])
    : english ? info.subjectsEn : info.subjects;
  const aim=state.styleChoice==="auto" && gradeAim(state.grade);
  const tips = aim ? [english?aim.tip:aim.next] : english
    ? ["What happened in one real experience?","What did you actually do or notice?","How does that detail connect to something you want to learn?"]
    : ["邊一件真實經歷？發生咗咩事？","你自己做過或者留意到咩？","嗰個細節點樣連到你想學嘅一項能力？"];
  return `<div class="motivation-time"><span>建議約一分鐘</span>
    <button class="timer" data-action="timer">開始 60 秒計時</button></div>
    <details><summary>展開答題提示</summary>
      <ul class="list" lang="${english ? "en" : "zh-HK"}">${tips.map(tip => `<li>${tip}</li>`).join("")}</ul>
      <p>${english ? "Try a group project, a class activity, a hobby or something from daily life." : "可以由小組習作、班會、興趣或日常生活搵例子。"} </p>
      <p class="subject-hint">${english ? "Course links" : "課程重點"} · ${subjects.map(escapeHTML).join(english ? " / " : "、")}</p>
    </details>
    `;
}
function interview() {
  const key = question();
  const details = content(key);
  const english = isEnglish(key);
  const language = questionLanguage(key);
  const label = questionLabel(key);
  const previousAnswer = parentEntry(key);
  const closing = state.answers.get("closing");
  const closingReply = key === "final-remarks" ? closingWords(closing) : "";
  const index = state.index;
  const total = route().length;
  return `<div class="scene-header">
    <p>${state.short ? (invitation && state.short===invitation.short ? "教師同題 · " : "短練 · ") : ""}${state.retry ? state.retry.changed ? "換情境 · " : "原題重答 · " : ""}${index + 1} / ${total} · ${label}</p>
    ${index > 0 ? '<button class="back small previous-question" data-action="previous">← 上一題</button>' : ""}
  </div>${progress()}
  ${state.retry ? `<div class="retry-back"><span>${state.retry.goal?"重答重點 · "+focusLabel(state.retry.goal):"不影響原報告"}</span><button class="back small" data-action="cancel-retry">取消練習，返回報告</button></div>` : ""}
  ${state.style && (state.style!=="standard"||state.styleChoice==="auto") ? `<div class="active-style"><span>${state.styleChoice==="auto"?"自動 · ":""}${interviewerStyles[state.style][0]}</span>
    ${state.style==="timed" ? `<span id="timer-mic-state" role="status"></span><button class="timer" data-action="timer">開始 ${answerLimit(state)} 秒計時</button>` : ""}
    </div>` : ""}
  ${sceneStage("interview",{className:"campus-interview",note:`${escapeHTML(officialCourse().title)} · 模擬練習`})}
  ${!state.short && !state.retry && key === "collaboration" && (!details.activity || details.activity.optional)
    ? `<button class="outline small group-toggle" data-action="group-toggle">${state.groupTask ? "返回原協作題" : "改練模擬小組討論"}</button>` : ""}
  ${details.activity?.kind === "group" ? renderActivity(details.activity,language,true) : ""}
  ${state.short?.career && key==="motive" ? `<aside class="path-practice"><strong>${escapeHTML(state.short.career.title)} · 探索示例</strong><p>${escapeHTML(state.short.career.task)}</p>${state.short.career.gated?"<small>這個職業另需核對專業資格或訓練要求。</small>":""}</aside>`:""}
  <div class="prompt">
    <div class="prompt-label">
      <p class="speaker">${speakerFor(key)} <span aria-hidden="true"> · </span> ${english ? "ENGLISH" : state.lang === "cmn" ? "普通話" : "廣東話"}</p>
      <button type="button" class="prompt-read" data-action="speak">朗讀題目</button>
    </div>
    ${state.style==="challenge" && cueFor(key,language) ? '<p class="challenge-badge">臨場變化 · 留意新增條件</p>' : ""}
    ${state.chained&&parentOf(key)?`<p class="probe-badge">${isSecondProbe(key)?"第二次追問":"第一次追問"}</p>`:""}
    ${state.lang === "mixed" && key === "scenario" ? '<p class="handover" lang="en">Let’s switch to English for the next part.</p>' : ""}
    ${closingReply ? `<p class="handover" lang="${closing.language}">${escapeHTML(closingReply)}</p>` : ""}
    <h1 lang="${language}">${promptLines(currentPrompt(key))}</h1>
    ${parentOf(key) && previousAnswer?.mode === "choice"
      ? `<details><summary>重看上一題揀嘅思路</summary><p lang="${previousAnswer.language}">${escapeHTML(previousAnswer.text)}</p></details>` : ""}
    ${(details.personalized||isSecondProbe(key)) && previousAnswer?.mode==="type"
      ? `<details><summary>重看上一題答案</summary><p lang="${previousAnswer.language}">${escapeHTML(previousAnswer.text)}</p></details>` : ""}
    ${key === "motive" && !["quiet","timed"].includes(state.style) ? motivationTools(english) : ""}
    ${english ? `<details><summary>查看中文題意</summary><p>${escapeHTML([adaptTimePrompt(details.meaning,key,state),cueFor(key,"zh-HK")].filter(Boolean).join(" "))}</p></details>` : ""}
    ${guideButton("interview")}
    <details class="question-tools"><summary>需要幫忙？</summary>
      <div class="tools"><button data-action="think">讓我想一想</button>
      <button data-action="clarify">解釋題目</button>
      <button data-action="reference">看資料卡</button>
      ${state.style==="timed" || (key==="motive" && state.style!=="quiet") ? "" : '<button class="timer" data-action="timer">開始 60 秒計時</button>'}
      </div>
    </details>
    <p class="hint scene-status" id="speech-status" aria-live="polite">${response.status}</p>
  </div>
  ${details.activity && details.activity.kind !== "group" ? renderActivity(details.activity,language) : ""}
  ${details.material ? renderMaterial(details.material,language) : ""}
  <section class="panel response" aria-label="回答問題" id="response-panel">${answerPanel()}</section>
  ${pauseControl()}`;
}
function reportAnswer(entry) {
  if (entry.clip) return audioPlayer(entry.clip)+voiceFeedback(entry.voice);
  if (entry.text) return `<p class="answer-quote" lang="${entry.language}">${escapeHTML(entry.text)}</p>`;
  return '<p class="hint">這題沒有提交回答。</p>';
}
function reportPrompt(entry) {
  return `<p class="review-prompt" lang="${entry.language}">${escapeHTML(entry.prompt)}</p>`;
}
function reportReview(entries, sample) {
  const hasAudio = entries.some(entry => entry.clip);
  const closing = sample ? null : state.answers.get("closing");
  const group = content("collaboration").activity;
  return `<details class="panel report-review">
    <summary>${hasAudio ? "逐題回顧及錄音" : "逐題回顧"}</summary>
    ${entries.map(entry => `<details class="review">
      <summary>${questionLabel(entry.key)} · ${modes[entry.mode] || (entry.mode === "pending" ? "未練習" : "已略過")}</summary>
      <div class="review-inner">
        ${reportPrompt(entry)}
        ${entry.key === "evidence" ? `<details><summary>重看即場材料</summary>
          ${renderMaterial(content(entry.key).material,entry.language)}</details>` : ""}
        ${entry.key === "collaboration" && group ? `<details><summary>重看小組討論</summary>
          ${renderActivity(group,entry.language)}</details>` : ""}
        ${entry.citedMaterial ? `<p class="hint">引用資料 ${entry.citedMaterial.id}${entry.citedMaterial.detail ? " · " + escapeHTML(entry.citedMaterial.detail) : ""}</p>` : ""}
        ${entry.clip || entry.text ? reportAnswer(entry) : ""}
        ${entry.key === "closing" && closing && closingWords(closing)
          ? `<p class="note" lang="${closing.language}">${escapeHTML(closingWords(closing))}</p>` : ""}
        ${entry.mode === "choice" ? "" : `<p>${escapeHTML(entry.skill)}</p>`}
        <p class="hint">${escapeHTML(entry.next)}</p>
        ${entry.example ? `<details><summary>${entry.guideOnly ? "答題思路" : "參考答法"}</summary><p lang="${entry.language}">${escapeHTML(entry.example)}</p></details>` : ""}
        ${sample || state.short || parentOf(entry.key) ? "" : retryButtons(entry.key)}
      </div>
    </details>`).join("")}
  </details>`;
}
function latestMotive(entries) {
  return entries.find(entry => entry.key === "motive");
}
function feedbackCards(target, good, next, heading) {
  return `<div class="report-cards">
    <section class="panel"><h2>${heading==="今局作答紀錄" && state.answers.size ? "你已做到" : escapeHTML(heading)}</h2><p>${escapeHTML(good)}</p></section>
    <section class="panel"><h2>下一步練習${gradeAim(state.grade)?" · "+gradeAim(state.grade).name:""}</h2><p>${escapeHTML(next)}</p></section>
  </div>
  <details class="report-card reference-answer">
    <summary>${target.guideOnly ? "答題思路" : "參考答法"} · ${questionLabel(target.key)}</summary>
    <blockquote lang="${target.language}">${escapeHTML(target.example)}</blockquote>
    <details><summary>重看題目</summary>${reportPrompt(target)}</details>
  </details>`;
}
function retryButtons(key) {
  if (state.short) return `<div class="retry-buttons"><button class="cta" data-retry-topic="${state.short.topic}">${state.chained?"重答主題及追問":"重答主題"}</button></div>`;
  const topic = baseTopic(key);
  return `<div class="retry-buttons">
    <button type="button" class="cta" data-retry-topic="${topic}">重答這題</button>
    ${canChangeContext(topic) ? `<button type="button" class="outline" data-retry-topic="${topic}" data-change-context="true">換情境再試</button>` : ""}
  </div>`;
}
function retryPicker(target) {
  const selected=baseTopic(target.key);
  return `<section class="panel retry-picker" id="retry-picker">
    <h2>即時再練</h2>
    <p class="hint">保留原局及每題最近一次練習，不用重新報到。主題與追問會一起練。</p>
    <label for="retry-select">選擇題目</label>
    <select class="select" id="retry-select">
    ${route().filter(k=>!parentOf(k)).map(k=>catalogOption(k,questionLabel(k),selected)).join("")}
    </select>
    <div id="retry-buttons">${retryButtons(selected)}</div>
  </section>`;
}
function startRetry(key,changed) {
  const goal=state.grade===6&&state.answers.has(baseTopic(key))?coach.goal(reportEntries(false),baseTopic(key)):null;
  if (!beginRetry(state,key,changed,comparisons.get(baseTopic(key)))) return;
  if(goal)state.retry.goal=goal;
  drafts.clear();
  go(5);
}
function cancelRetry() {
  const discard=()=>returnToReport(false);
  if (!state.index && !hasDraft(response) && !microphone.busy &&
      ![...drafts.values()].some(hasDraft) && !state.retry.keys.some(k=>state.answers.has(k))) return discard();
  pendingExit=discard;
  openDialog("取消今次練習？",`<p>只會捨棄今次重答。原有報告和上次完成的對照會保留。</p>
    <div class="actions"><button class="quiet" data-action="close">繼續練習</button>
    <button class="cta" data-action="confirm-exit">取消並返回報告</button></div>`);
}
function returnToReport(save) {
  microphone.cancel();
  const goal=state.retry.goal;
  const result=endRetry(state,save);
  if(result) {
    if(goal)result.goal=goal;
    comparisons.delete(result.topic);
    comparisons.set(result.topic,result);
  }
  viewedComparison=result?.topic;
  drafts.clear();
  response=undefined;
  go(6);
  const focus=result ? document.getElementById("compare-"+result.topic)
    : screen.querySelector(state.short ? ".short-retry button" : "#retry-select");
  focus?.focus({preventScroll:true});
  focus?.scrollIntoView({block:"start"});
}
function comparisonColumn(title,entries,context,original=[]) {
  const lang=entries[0]?.language;
  return `<section class="attempt"><h3>${title}</h3>
    ${context?.material ? `<details><summary>查看材料 · ${escapeHTML(context.material.title[0])}</summary>${renderMaterial(context.material,lang)}</details>` : ""}
    ${context?.activity?.kind==="group" ? `<details><summary>重看小組發言</summary>${renderActivity(context.activity,lang)}</details>` : ""}
    ${entries.map((entry,index)=>`<div class="attempt-entry"><p class="attempt-tag">${index?turnLabel(entry.key):"主題"} · ${modes[entry.mode] || "已略過"}</p>
      ${original[index]?.prompt===entry.prompt?"":reportPrompt(entry)}
      ${entry.citedMaterial ? `<p class="hint">資料 ${entry.citedMaterial.id} ${escapeHTML(entry.citedMaterial.detail || "")}</p>` : ""}
      ${reportAnswer(entry)}
      <details><summary>${entry.guideOnly?"答題思路":"參考答法"}</summary>
        <p class="hint">${escapeHTML(entry.next)}</p>
        <p lang="${entry.language}">${escapeHTML(entry.example)}</p></details></div>`).join("")}
  </section>`;
}
function comparisonPanels() {
  if(!comparisons.size) return "";
  return `<section class="comparisons"><h2>前後對照</h2>
    <p class="hint">練習後的自評及筆記只留在本局，不會更改原報告。</p>
    ${[...comparisons.values()].reverse().map(item=>{
      const key=item.topic;
      const first=route().filter(k=>baseTopic(k)===key).map(k=>state.answers.get(k)).filter(Boolean);
      const probe=item.entries[0]?.followUp?.probe;
      const checks=probe==="exploreInterest" ? ["我有提出想了解的問題","我有說明如何探索"] :
        probe==="firstTry" ? ["我有講想嘗試的第一步","我有解釋原因"] : item.entries[0]?.grade ? gradeAim(item.entries[0].grade).checks : twoChecks(key);
      return `<details class="comparison" ${key===viewedComparison?"open":""}>
        <summary id="compare-${key}">${questionLabel(key)} · ${item.changed?"新情境":"原題重答"}</summary>
        ${item.goal?comparisonAdvice(first,item):`<p class="hint retry-hint">${escapeHTML(retryHint(first[0],item.entries[0],item.changed,state.grade))}</p>`}
        <div class="attempts">${comparisonColumn("第一次",first,content(key))}
        ${comparisonColumn(item.changed?"換情境後":"最近重答",item.entries,item.context,first)}</div>
        <fieldset class="reflection"><legend>回顧今次練習</legend>
          ${checks.map((s,i)=>`<label><input type="checkbox" data-compare-key="${key}" data-compare-point="${i}" ${item.checks[i]?"checked":""}>${s}</label>`).join("")}
          <label class="note-label" for="note-${key}">下次想改善的一點</label>
          <textarea id="note-${key}" data-compare-key="${key}" maxlength="240" placeholder="例如，下次我會先講一個數字，再解釋原因。">${escapeHTML(item.note)}</textarea>
        </fieldset>${retryButtons(key)}
      </details>`;
    }).join("")}</section>`;
}
function reportActions() {
  return `<button class="quiet" data-action="switch-course">換課程</button>
    <button class="cta" data-start-course="${state.course}">再練一局</button>`;
}
function motivationSelfReview(entry, sample) {
  if (sample) return "";
  const checks=gradeAim(entry.grade)?.checks;
  const explore = entry.followUp?.probe==="exploreInterest";
  if (["skip","pending"].includes(entry.mode)) return '<p class="note">報讀動機 · 未練習</p>';
  return `<section class="panel self-review" aria-label="報讀動機自評">
    <div><h2>報讀動機自評</h2><p class="hint">自選 · 以報讀動機主答為準</p></div>
    <div class="self-checks">
      <label><input type="checkbox" data-self="0" ${state.selfReview[0] ? "checked" : ""}> ${explore?"我講出一個想了解嘅問題。":checks?.[0]??"我有講真實親身例子，同一個具體細節。"}</label>
      <label><input type="checkbox" data-self="1" ${state.selfReview[1] ? "checked" : ""}> ${explore?"我講咗想點探索呢個問題。":checks?.[1]??"我有解釋嗰個細節點樣連到想學嘅課程內容或能力。"}</label>
    </div>
    <p class="hint" id="motivation-feedback" aria-live="polite">${escapeHTML(motivationSummary(state.selfReview,entry))}</p>
    <details><summary>${entry.clip ? "回聽錄音" : "重讀答案"}</summary>${reportAnswer(entry)}</details>
  </section>`;
}
function shortReport() {
  const entries=reportEntries(false);
  const {topic}=state.short;
  const {target,good,next,heading}=reportHighlights(entries,questionLabel,state.grade);
  const count=answeredCount();
  const done=count>0 || comparisons.has(topic);
  const classroom=invitation?.short===state.short;
  const compact=state.grade&&!classroom;
  return `<header class="report-intro">
    <div><h1>${classroom?"同題練習":"短練"}回顧</h1><p class="sub">${escapeHTML(officialCourse().title)}</p></div>
    <span class="tag">已回答 ${count} / ${entries.length}</span></header>
    ${sceneStage("exit",{className:"campus-strip campus-report"})}
    ${state.short.career?`<p class="path-practice"><strong>職業方向 · ${escapeHTML(state.short.career.title)}</strong><br>回聽或重讀時，看看自己有否把一項工作、一個例子及一項想學的能力連起來。</p>`:""}
    <p class="hint" id="drill-progress">${done?"已練主題":"尚未作答"} · ${topics[topic]}　${comparisons.has(topic)?"已完成重答。":"先看下一步練習。"}</p>
    ${state.grade===6?coach.render(entries,target,true,retryButtons):feedbackCards(target,good,next,heading)}
    <div ${compact?'data-next-steps="practice"':""}>
    <section class="panel short-retry"><h2>用自己的話再答一次</h2>
      <p>${state.chained?"保留首輪作答，按新答案再追問。":"保留首答與追問，重答只練主題。"}再練會更新最近一次對照。</p>
      ${retryButtons(topic)}</section>
    ${compact?`<div class="student-help">
      <button type="button" class="outline recovery" data-read-answer>${done?"重溫答題重點":"先看答題示範"}</button>
      ${state.grade===6&&done?`<button type="button" class="outline recovery" data-full-drill>試同一課程的完整面試</button>`:""}
    </div>`:""}
    </div>
    ${comparisonPanels()}
    <p class="hint">${state.grade===6?"按首輪文字線索整理，可自行選重點。":"回饋按首輪回答整理。"}參考答法為虛構例子，錄音只供自行回聽。</p>
    ${compact?'<details class="report-card extra-review"><summary>查看逐題回顧、自評及課堂觀察表</summary>':""}
    ${reportReview(entries,false)}
    ${topic==="motive"?motivationSelfReview(entries[0],false):""}
    ${progressReport(state,entries,planning.progress)}
    ${observationForm(notes)}
    ${compact?"</details>":""}
    ${pauseControl()}
    <div class="actions"><button class="back" data-step="0">清除本局，返回選課</button>
    ${classroom?'<button class="cta" data-step="9">下一位同學 →</button>':`<button class="cta" data-quick="${state.course}">揀另一項短練</button>`}</div>`;
}
function showReport() {
  if (state.short) return shortReport();
  const sample = state.answers.size === 0;
  const entries = reportEntries(sample);
  const motive = latestMotive(entries);
  const {target, good, next, heading} = reportHighlights(entries,questionLabel,state.grade);
  const count = sample ? route().length : answeredCount();
  const skipped = entries.filter(entry => entry.mode === "skip").map(entry => questionLabel(entry.key));
  const subtitle = `${escapeHTML(officialCourse().title)} · ${state.styleChoice==="auto"?"自動 · ":""}${interviewerStyles[state.style || "standard"][0]}`;
  return `<header class="report-intro">
    <div><h1>面試報告</h1><p class="sub">${subtitle}</p></div>
    <span class="tag">${sample ? "示例報告" : `已回答 ${count} / ${route().length}`}</span>
  </header>
  ${sceneStage("exit",{className:"campus-strip campus-report"})}
  ${state.grade===6&&!sample?coach.render(entries,target,false,retryButtons):
    `<div id="report-feedback">${feedbackCards(target,sample ? "示例報告可預覽點樣檢查答題重點。" : good,next,heading)}</div>`}
  ${!sample ? `<p class="hint" id="skipped-topics">略過 ${skipped.length} 題${skipped.length ? " · " + escapeHTML(skipped.join("、")) : ""}${state.answers.get("motive")?.mode === "skip" ? "。相關動機追問未抽出，不計入題數。" : ""}</p>` : ""}
  ${sample||state.grade===6 ? "" : retryPicker(target)}
  ${sample ? "" : comparisonPanels()}
  <p class="hint">${state.grade===6&&!sample?"按首輪文字線索整理，可自行選重點。":"按首輪作答、略過題目及材料標記整理。"}錄音只供回聽，音量及停頓在本機估算，不作轉寫或評分。參考答法是虛構例子。</p>
  ${sample ? "" : competencyReview(entries,questionLabel,competencyChecks,audioPlayer)}
  ${sample ? "" : progressReport(state,entries,planning.progress)}
  ${motive ? motivationSelfReview(motive,sample) : ""}
  <div class="report-actions" id="report-actions">${reportActions()}</div>
  ${reportReview(entries,sample)}
  ${sample?"":pauseControl()}`;
}
function showDeparture() {
  const language = questionLanguage("final-remarks");
  return `${title("離場","面試已完成")}
  ${sceneStage("exit",{className:"campus-strip"})}
  <section class="panel">
    <h2>老師交代下一步</h2>
    <p class="hint">模擬結果通知</p>
    <p lang="${language}">${escapeHTML(departureMessage(language))}</p>
  </section>
  <div class="actions end">${stepButton(6,"查看練習報告 →")}</div>`;
}
function updateMotivationFeedback() {
  const feedback = document.querySelector("#motivation-feedback");
  if (feedback) feedback.textContent = motivationSummary(state.selfReview,state.answers.get("motive"));
}
function showCourseSwitch() {
  return `<section aria-label="換課程">
    ${stepButton(6,"← 返回面試報告","back")}
    ${sceneStage("campus",{className:"campus-strip"})}
    ${hasAnswerRecords() ? '<p class="hint">開始新一局後，今局嘅答案、錄音同自評會清除。</p>' : ""}
    ${choicesOfProgramme()}
  </section>`;
}
function welcome() {
  const body=invitation ? classroomWelcome(invitation) :
    '<section class="lesson-welcome"><h1>同題連結已失效</h1><p role="alert">題本版本、學年或材料不符。請向老師索取新連結，或返回共用名錄重新選題。</p><button class="cta" data-step="0">重新選題</button></section>';
  return sceneStage("campus",{className:"campus-strip"})+body;
}
const renderPage = {9:welcome,0:home, 2:notice, 4:checkIn, 5:interview, 6:showReport, 7:showCourseSwitch, [departurePage]:showDeparture};

function presentScreenScene() {
  sceneView.show(screen,{
    speaker:state.page === 5 ? interviewerFor(question()) : undefined,
    ready:state.page === 4 && state.queue !== null && !waitingCall(state.queue).remaining
  });
}

function render() {
  clearPlayback();
  catalogue=planning.grade===6?practiceCatalogue:generalCatalogue;
  const focused=state.page===0&&planning.focused;
  document.body.toggleAttribute("data-interests",focused);
  document.title=focused?"面試見｜"+(planning.grade<=2?"校園嘉年華":planning.label+planning.heading):standardTitle;
  document.querySelector(".brand-sub").textContent=focused?(planning.grade===3?"高中":"")+planning.heading:standardSubtitle;
  document.body.dataset.page = state.page;
  document.body.toggleAttribute("data-lesson",Boolean(state.short && state.page!==0) || state.page===9);
  screen.innerHTML = renderPage[state.page]();
  presentScreenScene();
}

function playScreenMotion(effect, complete, destination) {
  if (destination) sceneView.show(screen,{name:destination});
  const skip = document.querySelector('[data-skip-transition]');
  const finishMotion = () => {
    screenMotion = undefined;
    delete screen.dataset.sceneMotion;
    if (skip) skip.hidden = true;
    complete();
  };
  if (!sceneView.play(effect,finishMotion)) return finishMotion();
  screenMotion = effect;
  screen.dataset.sceneMotion = effect;
  if (skip && effect !== "nod") {
    skip.hidden = false;
    if (window.innerWidth < 900) window.scrollTo(0,0);
    skip.focus({preventScroll:true});
  }
}

function pauseControl(){
  // Classroom links have their own next-pupil flow, with no return shortcut.
  if(invitation&&invitation.short===state.short)return "";
  return `<div class="pause-practice">
    <button type="button" class="outline" data-pause-practice>${state.page===5?"暫停，稍後再答":"暫離，保留回顧"}</button>
    <p>返回首頁後可在本分頁繼續。${sharedDevice?"交給下一位前，請先清除並交機。":"重新載入會清除答案和錄音。"}</p>
  </div>`;
}
function pausedPractice(){
  if(!paused)return null;
  const name=state.retry?"重答":state.short?"短練":"面試";
  const hint=paused.page===6?"重看回饋和自評":`第 ${state.index+1} / ${route().length} 題 · ${answerTimer.remaining!==undefined?"計時已暫停":"返回原題"}`;
  return {id:"practice",title:name+(paused.page===6?"回顧":"已暫停"),hint};
}
function pausePractice(){
  if(![5,6].includes(state.page)||invitation&&state.short===invitation.short)return;
  if(microphone.busy)return stopBeforeAction(pausePractice);
  if(state.page===5)drafts.set(question(),{...response,status:""});
  const sections=Array.from(screen.querySelectorAll("details"),item=>item.open);
  paused={page:state.page,sections,retry:screen.querySelector("#retry-select")?.value};
  go(0,"pause");
  focusCatalogueItem(screen.querySelector('[data-resume="practice"]'));
}
function resumePractice(){
  if(!paused||state.page!==0)return;
  const {page,sections,retry}=paused;
  paused=undefined;
  go(page,"resume");
  screen.querySelectorAll("details").forEach((el,i)=>el.open=Boolean(sections[i]));
  const picker=screen.querySelector("#retry-select");
  if(picker&&retry){
    picker.value=retry;
    screen.querySelector("#retry-buttons").innerHTML=retryButtons(retry);
  }
  if(page===5)updateTimer();
}
function go(page,transition) {
  const preserve=transition==="pause"||transition==="resume";
  const from=state.page;
  clearTimeout(queueTimer);
  sceneView.cancel();
  microphone.cancel();
  haltTimer(!preserve);
  silenceSpeech();
  cancelRecentUndo();
  const startedPractice = page === 5 && state.page !== 5;
  state.page = page;
  // An S6 student can use the same applications across several interviews.
  // A pause returns to the two doors with a resume button. Handover resets all.
  if(transition==="pause")choosingPractice=false;
  const resetShared=!preserve&&sharedDevice&&(page===9||page===0&&(planning.grade!==6||transition==="handover"));
  if(resetShared)planning.reset();
  if(resetShared&&from>=5) {
    catalogueOrigin=null;
    resetPaths();
    resetCatalogues();
  }
  if (page === 5) {
    if (!state.draw) beginQuestionDraw();
    state.index = Math.min(state.index,route().length - 1);
    response = drafts.get(question()) ?? defaultResponse();
  }
  render();
  if (page === 4 && state.queue) updateWaitingCall();
  if (!preserve && startedPractice && !state.retry) {
    rememberCourse(state.course);
    guardPractice();
  }
  if (!preserve && page===5 && state.style==="timed") toggleTimer();
  if (dialog.open) dialog.close();
  dialog.replaceChildren();
  screen.focus({preventScroll:true});
  window.scrollTo(0,0);
  if(!preserve && page===0 && (from===2 || from>=5)) restoreCatalogueFocus();
}
function updateResponse(focusSelector) {
  clearPlayback();
  document.querySelector("#response-panel").innerHTML = answerPanel();
  updateTimer();
  if (focusSelector) document.querySelector(focusSelector)?.focus({preventScroll:true});
}
function hasOtherDraft(draft) {
  return Boolean(draft.mode!=="type" && draft.typed?.trim() || draft.mode!=="mic" && draft.clip);
}
function submit(skip = false) {
  if (microphone.busy) return stopBeforeAction(skip ? () => submit(true) : undefined);
  if (!skip && !canSubmit()) return;
  const key = question();
  const entry = entryFor(key,skip,response);
  if (entry.needsCitationChoice) {
    return openDialog("你想引用哪項資料？",`<p>未能確定你引用哪一項。選擇後會按你的標記提交。亦可以返回修改。</p>
      <div class="actions"><button class="outline" data-cite="A">資料 A</button>
      <button class="outline" data-cite="B">資料 B</button>
      <button class="quiet" data-cite="none">暫未引用</button>
      <button class="back" data-action="close">繼續編輯</button></div>`);
  }
  const updated = !sameSubmission(state.answers.get(key),entry);
  const invalidated = updated && dependentTurns(key).some(follow=>
    hasDraft(drafts.get(follow)) || state.answers.has(follow) && state.answers.get(follow).mode!=="skip");
  const discardsAlternative = !skip && hasOtherDraft(response);
  if (discardsAlternative || invalidated || skip && (hasDraft(response) || (state.answers.has(key) && state.answers.get(key).mode !== "skip"))) {
    pendingExit = () => saveAnswer(key,entry);
    return openDialog("確認更改回答？", `<p>${discardsAlternative ? "提交「"+modes[entry.mode]+"」會清除另一種回答的文字或錄音。" : ""}${invalidated ? "改動上一題的答案會清除相關追問的舊答案及草稿。" : ""}${skip ? "略過會清除本題的草稿或錄音。" : ""}</p>
      <div class="actions"><button class="quiet" data-action="close">繼續編輯</button>
      <button class="cta" data-action="confirm-exit">確認更改</button></div>`);
  }
  haltTimer(true);
  if (skip || state.style==="quiet") return saveAnswer(key,entry);
  return playScreenMotion("nod",() => saveAnswer(key,entry));
}
function saveAnswer(key, entry) {
  if (!state.retry && key === "motive") state.selfReview = [false,false];
  drafts.delete(key);
  if (!sameSubmission(state.answers.get(key),entry)) {
    for(const follow of dependentTurns(key)){
      drafts.delete(follow);
      state.answers.delete(follow);
    }
  }
  state.answers.set(key,entry);
  if (state.retry && state.index===route().length-1) return returnToReport(true);
  if (state.short && state.index === route().length - 1) return go(6);
  if (state.index === route().length - 1) return playScreenMotion("walk",() => go(departurePage),"exit");
  state.index++;
  go(5);
}
function previousQuestion() {
  if (state.index <= 0) return;
  if (microphone.busy) return stopBeforeAction(previousQuestion);
  drafts.set(question(),{...response,status:""});
  state.index--;
  go(5);
}

function stopBeforeAction(action) {
  const draft = response;
  microphone.stop(() => {
    if (state.page===5 && response===draft && !dialog.open && !document.hidden) action?.();
  });
}
const timeoutMessage = "時間到，已暫停。不會自動交卷。你可以重試或確認回答。";
const reminderMessage = "自選計時已結束，錄音仍在進行。";
function updateTimer() {
  if (state.page !== 5) return;
  const button = screen.querySelector(".timer");
  if (!button) return;
  const remaining = answerTimer.remaining;
  const recording = response?.mic === "recording";
  const waiting = response?.mic === "requesting";
  button.disabled = waiting || response?.mic === "stopping";
  if (waiting) button.textContent = "等候授權 · 不計時";
  else if (remaining === undefined) button.textContent = `開始 ${answerLimit(state)} 秒計時`;
  else if (!remaining) button.textContent = "時間到 · 重設";
  else {
    const label = answerTimer.running ? (recording ? "暫停計時並停錄" : "暫停計時") : "繼續計時";
    button.textContent = `${pad(remaining)} 秒 · ${label}`;
  }
  const badge = screen.querySelector("#timer-mic-state");
  if (badge) {
    const label = response?.mode !== "mic" ? "" : recording ? "咪已開啟" : waiting ? "等候咪高峰授權" : "咪已關閉";
    if (badge.textContent !== label) badge.textContent = label;
    badge.hidden = !label;
  }
  const status = screen.querySelector("#speech-status");
  if (status && (waiting || (!recording && status.textContent === reminderMessage) ||
      (answerTimer.running && status.textContent === timeoutMessage))) status.textContent = "";
}
function haltTimer(reset = false) {
  answerTimer.pause(reset);
}
function expireTimer() {
  const status = screen.querySelector("#speech-status");
  if (state.style === "timed") {
    if (microphone.busy) microphone.stop();
    if (status) status.textContent = timeoutMessage;
  } else if (status && response?.mic === "recording") {
    status.textContent = reminderMessage;
  }
}
function startRecordingTimer({wasRunning,retake}) {
  const timed = state.style === "timed";
  const status = screen.querySelector("#speech-status");
  if (status) status.textContent = "";
  if (timed || wasRunning) answerTimer.start(answerLimit(state), timed && retake);
  return timed;
}
function toggleTimer() {
  if (response?.mic === "requesting" || response?.mic === "stopping") return;
  if (answerTimer.running) {
    if (microphone.busy) microphone.stop();
    haltTimer();
    return;
  }
  answerTimer.start(answerLimit(state));
}
function playInterviewSpeech(text,language) {
  const status = document.querySelector("#speech-status");
  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
  const languagePattern = language === "en" ? /^en\b/i : language === "cmn-Hant"
    ? /^(?:cmn\b|zh(?:-Hans)?[-_](?:CN|TW|SG)\b)/i : /^(yue|zh[-_]HK)/i;
  const voice = voices.find(item => item.localService && languagePattern.test(item.lang));
  if (!voice) return false;
  pausePlayback();
  silenceSpeech();
  const utterance = activeSpeech = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  status.textContent = "正在朗讀…";
  utterance.onend = () => { activeSpeech=undefined; status.textContent = ""; };
  utterance.onerror = () => { activeSpeech=undefined; status.textContent = "暫時無法播放，請看畫面文字。"; };
  window.speechSynthesis.speak(utterance);
  return true;
}
function readQuestion() {
  const text = currentPrompt(question());
  if (!playInterviewSpeech(text,questionLanguage(question()))) {
    document.querySelector("#speech-status").textContent = "暫時搵唔到適合嘅本機語音，請睇上面嘅題目，或稍後再試。";
  }
}
function openDialog(heading, body, wide = false, closeLabel = "關閉") {
  silenceSpeech();
  pausePlayback();
  if (state.page===5) haltTimer();
  if (microphone.busy) {
    microphone.stop();
    body = '<p role="status" class="note">咪高峰已停止。返回後可回聽或重新錄音。</p>' + body;
  }
  if (!dialog.open) pageBeforeDialog = document.activeElement;
  const restoreFocus = pageBeforeDialog;
  dialog.classList.toggle("admission-dialog",wide);
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${heading}</h2>${readingControl()}<button class="quiet small" data-action="close" autofocus>${escapeHTML(closeLabel)}</button></div>${body}${wide?returnControl("dialog"):""}`;
  const discard=dialog.querySelector('[data-action="confirm-exit"],[data-action="confirm-clear-device"]');
  const keep=discard?.closest(".actions")?.querySelector('[data-action="close"]');
  if(keep){
    discard.classList.replace("cta","outline");
    keep.className="cta";
    dialog.querySelector(".dialog-head [autofocus]").removeAttribute("autofocus");
    keep.autofocus=true;
  }
  if (!dialog.open) dialog.showModal();
  else (keep || dialog.querySelector('[data-action="close"]')).focus();
  if(wide)layoutChoices(dialog);
  dialog.scrollTop = 0;
  if (wide) dialog.style.scrollPaddingTop = Math.ceil(dialog.querySelector(".dialog-head").getBoundingClientRect().height + 8) + "px";
  else dialog.style.removeProperty("scroll-padding-top");
  pageBeforeDialog = restoreFocus;
}
// Some mobile browsers move focus to the browser chrome at either end of the library.
dialog.addEventListener("keydown",event=>{
  if(event.key!=="Tab" || event.altKey || event.ctrlKey || event.metaKey || !dialog.querySelector(".library-set"))return;
  const stops=[...dialog.querySelectorAll("button,a[href],select,summary,input,textarea,[tabindex]")]
    .filter(el=>el.tabIndex>=0 && !el.matches(":disabled") && !el.closest("details:not([open]) > :not(summary)") && el.getClientRects().length);
  const first=stops[0],last=stops.at(-1);
  if(first && event.target===(event.shiftKey?first:last)){
    event.preventDefault();
    (event.shiftKey?last:first).focus();
  }
});
dialog.addEventListener("close",() => {
  if (dialog.open) return;
  courseReturn=null;
  pendingExit = undefined;
  dialog.replaceChildren();
  // A navigation may already have moved focus to a new page or restored a card.
  if (pageBeforeDialog?.isConnected && !dialog.contains(pageBeforeDialog)
      && [document.body,pageBeforeDialog].includes(document.activeElement)) focusCatalogueItem(pageBeforeDialog);
  if(pageBeforeDialog?.dataset?.resume && !pageBeforeDialog.isConnected && document.activeElement===document.body){
    const trigger=screen.querySelector(`[data-resume="${pageBeforeDialog.dataset.resume}"]`);
    focusCatalogueItem(trigger??screen.querySelector("[data-task-menu]")??screen.querySelector("[data-audience][aria-pressed=true]"));
  }
  if(pageBeforeDialog?.dataset?.planner && !pageBeforeDialog.isConnected && document.activeElement===document.body){
    const trigger=screen.querySelector(`.planner-home [data-planner="${pageBeforeDialog.dataset.planner}"]`);
    if(trigger)focusCatalogueItem(trigger);
  }
  pageBeforeDialog=undefined;
});

function openTask(key){
  const route=taskRoute(key,planning.grade);
  if(!route)return;
  if(route.tab==="catalogue"){
    dialog.close();
    return planning.task(route);
  }
  if(route.tab!=="quick")return planning.task(route);
  // An existing filtered list takes precedence over a labelled sample course.
  const hit=screen.querySelector("#catalog-results [data-quick]");
  const sample=catalogueRows.find(r=>r.code==="IT114105"&&!r.archived&&!r.intake);
  if(!hit&&(catalogue.search.trim()||hasCatalogueFilter()||catalogue.job.trim()||!sample)){
    dialog.close();
    return planning.task({tab:"catalogue"});
  }
  openPracticeSetup(hit?Number(hit.dataset.quick):sample.index,false,{
    dialog,openDialog,start:startLesson,renderMaterial,renderActivity,grade:planning.grade,
    sample:hit?"先用目前搜尋結果的第一個可練習課程。":"先用以下課程試一次。這是示例，可自行更改。",
    back:'<button type="button" class="back small" data-student-task="catalogue">自行揀課程</button>'
  });
}

function launchGuide(trigger){
  const kind=trigger.dataset.helpGuide;
  silenceSpeech();
  pausePlayback();
  if(state.page===5){
    haltTimer();
    if(microphone.busy)return stopBeforeAction(()=>launchGuide(trigger));
  }
  const root=trigger.closest("dialog")??screen;
  if(trigger.isConnected)openStudentGuide(kind,{grade:planning.grade,trigger,root});
}
function switchMode(mode) {
  if (microphone.busy) {
    if (mode !== "mic") stopBeforeAction(() => switchMode(mode));
    return;
  }
  response.mode = mode;
  updateResponse(`[data-mode="${mode}"]`);
}

document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  const data = target.dataset;
  if (data.skipTransition !== undefined) return sceneView.skip();
  if (screenMotion) return;
  // A double click can land on a restored draft when motion is disabled.
  if (state.page===5 && event.detail>1 && ["submit","skip","confirm-exit"].includes(data.action)) return;
  if (data.pausePractice!==undefined)return pausePractice();
  if (state.page===0){
    if(planning.focused&&data.step==="0"){
      if(choosingPractice){
        choosingPractice=false;
        cancelRecentUndo();
        render();
        screen.querySelector("[data-entry-action=catalogue]").focus({preventScroll:true});
        return window.scrollTo(0,0);
      }
      screen.querySelector('[data-audience][aria-pressed=true]')?.focus();
      return window.scrollTo(0,0);
    }
    if(data.resume==="practice"&&(!planning.focused||planning.grade===6))return resumePractice();
    if(data.discardPractice!==undefined&&paused)return exitWithConfirmation(()=>{
      clearPractice();haltTimer(true);planning.refreshProgress();
      focusCatalogueItem(screen.querySelector("[data-task-menu],[data-entry-action=catalogue]"));
    });
    if(data.resume||data.fairOpen||data.fairMission!==undefined||data.fairExplore!==undefined||data.finishShared!==undefined||data.toggleVisits!==undefined)return planning.action(data);
  }
  if (data.helpGuide)return launchGuide(target);
  if (data.taskMenu!==undefined&&state.page===0&&!planning.focused){
    target.focus({preventScroll:true});
    return openDialog("今日你想做咩？",taskMenu(planning.grade),true);
  }
  if(data.tryQuick!==undefined&&planning.grade===6&&state.page===0)return openTask("quick");
  if(data.coachFocus&&state.page===6&&state.grade===6)return coach.changeGoal(screen,target,reportEntries(false));
  if (data.studentTask&&state.page===0)return openTask(data.studentTask);
  if (data.readAnswer!==undefined&&state.page===6){
    const reference=screen.querySelector(".reference-answer");
    reference.open=true;
    return guideFocus(reference.querySelector("summary"));
  }
  if (data.fullDrill!==undefined&&state.page===6)return startCourse(state.course);
  if (data.progressReport!==undefined&&state.page===6)return onProgressReport(target,state,reportEntries(false),planning.progress);
  if (data.planner || data.bookmark!==undefined || data.planBack!==undefined || data.prevTool!==undefined || data.audience || data.entryAction || data.savedAlert!==undefined) return planning.action(data);
  if (Object.keys(data).some(key=>key.startsWith("career") || key==="job")) return careerAction(target);
  if (data.interviewCalendar!==undefined) {
    openDialog("面試日程及限期",planning.back()+calendarView(catalogueRows),true);
    dialog.querySelector("[data-calendar-school]")?.addEventListener("change",({target})=>{
      let count=0;
      for (const item of dialog.querySelectorAll("[data-school]")) {
        item.hidden=Boolean(target.value && target.value!==item.dataset.school);
        if (!item.hidden) count++;
      }
      dialog.querySelector("[data-calendar-count]").textContent="共 "+count+" 項日程";
    });
    return;
  }
  if (data.reminder!==undefined) return downloadReminder(catalogueRows[Number(data.reminder)],Number(data.event));
  if (data.changeInfo!==undefined) return showIntake(Number(data.changeInfo));
  if (data.browseAll!==undefined) {
    catalogue.browse=true;
    updateCourseResults();
    return focusCatalogueItem(screen.querySelector("#catalog-count"));
  }
  if (data.practiseThis!==undefined) {
    const course=Number(data.practiseThis);
    const lesson=prepareLesson({course,topic:data.topic,round:Number(data.round),set:data.set,
      lang:practiceLanguage(admissionExamples[course]),seconds:0});
    if(lesson&&planning.grade===6&&dialog.querySelector(".library-bank [data-chain]:checked"))lesson.chained=true;
    if (lesson) return startLesson(lesson);
    return;
  }
  if (data.quick!==undefined || data.teacher!==undefined || data.groupDrill!==undefined) {
    return openPracticeSetup(Number(data.quick??data.teacher??data.groupDrill),data.teacher!==undefined,
      {dialog,openDialog,start:startLesson,renderMaterial,renderActivity,grade:planning.grade,back:planning.back(),
        topic:data.groupDrill!==undefined?"collaboration":""});
  }
  if (data.action==="join-lesson" && invitation && state.page===9) return startLesson(invitation);
  if (data.role!==undefined && state.short && state.page===6) {
    notes.role=Number(data.role);
    screen.querySelector(".observation").outerHTML=observationForm(notes);
    screen.querySelector('.observation [aria-pressed="true"]').focus();
    return;
  }
  if (data.action==="print-feedback" && state.short && state.page===6)
    return printObservation(state,notes.role,notes.values[notes.role]);
  if (data.cite && state.page===5 && question()==="evidence") {
    response.materialCitation=data.cite;
    dialog.close();
    updateResponse();
    return submit();
  }
  if (data.catalogQuery !== undefined) return applyCatalogueHint(data.catalogQuery);
  if (data.retryTopic && state.page===6) return startRetry(data.retryTopic, data.changeContext==="true");
  if (data.action==="cancel-retry" && state.retry) return cancelRetry();
  if (data.startCourse !== undefined) return startCourse(Number(data.startCourse));
  if (data.catalogPage !== undefined) {
    catalogue.page = Number(data.catalogPage);
    updateCourseResults();
    const top = document.querySelector("#catalog-count");
    if (top) {
      top.focus({preventScroll:true});
      top.scrollIntoView({block:"start"});
    }
    return;
  }
  if (data.admissions !== undefined) return openAdmissions(Number(data.admissions));
  if (data.library !== undefined) return openLibrary(Number(data.library));
  if (data.step !== undefined) {
    if (data.step==="0"&&paused&&state.page===0)return focusCatalogueItem(screen.querySelector('[data-resume="practice"]'));
    if ((Number(data.step) < 5 || data.step==="9") && state.page >= 5) {
      return exitWithConfirmation(() => { clearPractice(); go(Number(data.step)); });
    }
    if (data.step === "0") { clearPractice(); return go(0); }

    if (state.page === 2 && data.step === "4") {
      if (state.queue) return go(4);
      state.venue = "";
      return playScreenMotion("walk",() => go(4),"reception");
    }
    return go(Number(data.step));
  }
  if (data.venue) {
    state.venue = data.venue; render();
    screen.querySelector('[data-action="show-documents"], [data-venue][aria-pressed="true"]')?.focus();
    return;
  }
  if (data.mode) return switchMode(data.mode);
  if (data.readCandidate !== undefined && state.page === 5) {
    const language = questionLanguage(question());
    const turn = content(question()).activity?.turns?.[Number(data.readCandidate)];
    if (!microphone.busy && turn && !playInterviewSpeech(turn[language === "en" ? 1 : 0],language)) {
      document.querySelector("#speech-status").textContent = "呢部裝置暫時無法朗讀，請睇上面考生嘅發言。";
    }
    return;
  }
  if (data.materialCitation && state.page === 5 && question() === "evidence") {
    response.materialCitation = response.materialCitation === data.materialCitation ? "" : data.materialCitation;
    for (const button of screen.querySelectorAll("[data-material-citation]")) {
      button.setAttribute("aria-pressed",button.dataset.materialCitation === response.materialCitation);
    }
    return;
  }
  if (data.answer !== undefined) {
    // Keep the active button in place for keyboard users and defer all branching to submit.
    response.choice = Number(data.answer);
    const panel = target.closest("#response-panel");
    for (const option of panel.querySelectorAll("[data-answer]"))
      option.setAttribute("aria-pressed",String(option===target));
    panel.querySelector(".choice-status").textContent = choiceStatus();
    panel.querySelector('[data-action="submit"]').disabled = !canSubmit();
    return;
  }
  switch(data.action) {
    case "flow":
      if ((state.short&&!paused) || state.page===9) return openDialog("同題與短練流程",
        "<ol><li>先閱讀題目或材料。</li><li>回答主題和追問。</li><li>回顧首答，按「重答主題」再練一次。</li><li>填寫觀察表後清除本局，再交給下一位同學。</li></ol>");
      return openDialog("流程總覽", `<ol class="steps">${screens.map(([page,label,info],i) =>
        `<li class="dialog-step" ${state.page === page ? 'aria-current="step"' : ""}><strong>${pad(i+1)} · ${label}</strong><span>${info}</span></li>`).join("")}</ol>`);
    case "clear-device":
      if(planning.focused)return openDialog("清除所有年級的紀錄？",`<p>這會刪除本瀏覽器內《面試見》的所有紀錄，包括遊戲進度、收藏、清單、已儲存的計劃和檔案、答案和錄音。清除後不能還原。</p>
        <div class="actions"><button data-action="close" class="quiet">保留紀錄</button>
        <button class="cta" data-action="confirm-clear-device">清除這些紀錄</button></div>`);
      return openDialog("清除本機練習及升學紀錄？", `<p>清除後不能還原。</p><ul class="list"><li>最近課程和抽題紀錄</li><li>中四生涯計劃、中五升學計劃、升學清單、申請進度和已存生涯檔案</li><li>本分頁的成績配對、嘉年華進度、印章、造型和收藏、訓練紀錄和暫停中的練習（包括答案及錄音）</li></ul><p>只影響這個瀏覽器內的「面試見」資料。</p>
        <div class="actions"><button data-action="close" class="quiet">保留紀錄</button>
        <button class="cta" data-action="confirm-clear-device">清除這些紀錄</button></div>`);
    case "confirm-clear-device":
      dialog.close();
      clearDevice();
      return;
    case "clear-recent-courses":
    case "remove-recent-course": {
      const id = data.recentCourseId;
      const previous = readRecentCourseIds();
      const remaining = id ? previous.filter(courseId => courseId !== id) : [];
      if (!replaceRecentCourseIds(remaining)) {
        updateRecentFeedback(id ? "暫時移除唔到呢個課程紀錄，請再試一次。" : "暫時清除唔到課程紀錄，請再試一次。");
        return;
      }
      cancelRecentUndo();
      if (remaining.length < previous.length) {
        // Undo restores the list only. Never put deleted draw IDs back into storage.
        const removed = id ? new Set([id]) : null;
        if (id) recentDraws.delete(drawPrefix + id);
        else recentDraws.clear();
        try { clearHistory(localStorage,removed); } catch {
          refreshRecentPractices();
          updateRecentFeedback("最近清單已更新，但未能清除所有抽題紀錄。");
          return;
        }
        const expiresAt = performance.now() + recentUndoDuration;
        pendingRecentUndo = {previous,remaining,cleared:!id,expiresAt};
        recentUndoTimer = setTimeout(expireRecentUndo,recentUndoDuration);
      }
      refreshRecentPractices();
      updateRecentFeedback(id ? "已移除呢個課程紀錄。" : "已清除最近練過嘅課程。").focus();
      return;
    }
    case "undo-recent-change": {
      if (!pendingRecentUndo) return;
      const {previous,remaining,cleared,expiresAt} = pendingRecentUndo;
      if (performance.now() >= expiresAt) return expireRecentUndo();
      const current = readRecentCourseIds();
      if (current.length !== remaining.length || current.some((courseId,index) => courseId !== remaining[index])) {
        cancelRecentUndo();
        refreshRecentPractices();
        updateRecentFeedback("課程紀錄已喺另一個分頁更新。").focus();
        return;
      }
      if (!replaceRecentCourseIds(previous)) {
        updateRecentFeedback("暫時未能恢復課程紀錄，請再試。");
        return;
      }
      cancelRecentUndo();
      refreshRecentPractices();
      updateRecentFeedback(cleared ? "已按原本次序還原所有課程。" : "已將課程放返原本位置。").focus({preventScroll:true});
      return;
    }
    case "toggle-filters":
      expandedFilters = !expandedFilters;
      syncFilterDisclosure();
      return;
    case "edit-catalogue":return guideFocus(screen.querySelector("#catalog-search"));
    case "shorter-catalogue":
    case "relax-catalogue": {
      const previous={...catalogue};
      let message;
      if(data.shorter){
        catalogue.search=data.shorter;
        message="已改用「"+data.shorter+"」";
      }else{
        if(!catalogueSuggestion)return;
        const {keys,label}=catalogueSuggestion;
        for(const key of keys) catalogue[key]=initialCatalogue[key];
        if(keys.includes("year")) catalogue.autoYear=false;
        message="已放寬"+label;
      }
      catalogue.page=1;
      catalogue.browse=true;
      const directory=screen.querySelector("[data-course-directory]");
      directory.innerHTML=catalogueContents({message,search:!!data.shorter});
      directory.querySelector('[data-action="undo-catalogue"]').onclick=()=>{
        Object.assign(catalogue,previous);
        directory.innerHTML=catalogueContents();
        focusCatalogueItem(directory.querySelector("#catalog-count"));
      };
      focusCatalogueItem(directory.querySelector("#catalog-count"));
      return;
    }
    case "reset-catalogue":
      return changeCatalogueFilter();
    case "switch-course":
      // Keep explicit filters only. A previous school or parsed year should not hide other courses.
      if (catalogue.autoYear) setCatalogueYear("");
      catalogue.search = "";
      catalogue.byJob=false;
      catalogue.job="";
      catalogue.browse=false;
      catalogue.page = 1;
      go(switchCoursePage);
      screen.querySelector("#catalog-heading")?.focus({preventScroll:true});
      return;
    case "catalog-scope":
      return openDialog("名錄覆蓋及來源", `<p class="hint">預設顯示 ${catalogueRows.filter(row=>inYear(row,"")).length} 個課程及專修選項，另有 ${catalogueRows.filter(row=>row.intake).length} 個停收、更名或合併條目供查閱，不同途徑及學年可有不同資助。名錄以中六可報讀嘅學士、副學士同高級文憑為範圍，直接招生課程按可核對嘅官方來源納入。</p>
        <p class="hint">收生學年按已收錄的招生或資助資料顯示。都大與李嘉誠專業進修學院的同一指定課程合併展示，詳情保留原來源。</p>
        <h3>資助類別點分？</h3>
        <p class="hint">按課程同報讀途徑分類，同一間院校可以同時有 UGC 資助同自資課程。實際學費同個人資助資格以所屬學年嘅官方公布為準。</p>
        <ul class="list">
          <li><strong>UGC 資助</strong>　由大學教育資助委員會撥款資助。<a href="https://www.jupas.edu.hk/tc/programmes-offered/by-funding-category/" target="_blank" rel="noopener noreferrer">聯招資助類別 ↗</a></li>
          <li><strong>SSSDP</strong>　「指定專業／界別課程資助計劃」下設有資助學額嘅自資課程。</li>
          <li><strong>一般自資</strong>　名錄中其餘嘅自資課程，部分可申請其他學費資助。</li>
          <li><strong>其他公帑資助</strong>　包括職業訓練局全日制高級文憑同香港演藝學院學士課程。</li>
        </ul>
        <h3>課程名錄</h3>
        <ul class="list">
          ${catalogueCoverage.map(entry => `<li><strong>${escapeHTML(entry.title)}</strong><p>${escapeHTML(entry.detail)}</p>
          <a href="${escapeHTML(entry.url)}" target="_blank" rel="noopener noreferrer">開啟官方名錄 ↗</a></li>`).join("")}
        </ul>
        <p class="hint">課程安排及試題來源以院校公佈為準。遊戲內題目標示為模擬練習；已核實嘅官方公開甄選資料列喺相關課程頁。</p>`,true);
    case "sources":
      return openDialog("題庫參考", `<p>各課程嘅官方資料同公開甄選題目會列明出處。雙語模擬題庫按課程資料編寫，供個人練習。</p>
        <ul class="list">
          <li><a href="https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement" target="_blank" rel="noopener noreferrer">香港理工大學 · 聯招面試安排</a></li>
          <li><a href="https://www.jupas.edu.hk/en/application-procedures/other-information/interviews-or-assessments" target="_blank" rel="noopener noreferrer">大學聯招辦法 · 面試及評核</a></li>
          <li><a href="https://www.vtc.edu.hk/admission/en/faq/" target="_blank" rel="noopener noreferrer">職業訓練局 · 中六或以上入學常見問題</a></li>
        </ul>`);
    case "notice":
      return openDialog("面試通知",noticeBody());
    case "reference":
      return openDialog("面試資料卡",`<h3>${escapeHTML(officialCourse().title)}</h3><p>${escapeHTML(programme().info)}</p>
        <button class="outline small prep-note" data-action="notice">查看面試通知</button>`);
    case "close": return dialog.close();
    case "confirm-exit": {
      const next = pendingExit;
      pendingExit = undefined;
      dialog.close();
      if (next) return next();
      return;
    }
    case "show-documents": {
      const slot = programme().slot;
      if (state.page !== 4 || state.queue || state.venue !== interviewRoomLabel(slot)) return;
      return playScreenMotion("walk",() => {
        state.queue = issueWaitingTicket(slot.block);
        go(4);
      },"waiting");
    }
    case "enter":
      if (state.page !== 4 || !state.queue || waitingCall(state.queue).remaining) return;
      state.index = 0;

      return playScreenMotion("door",() => go(5));
    case "group-toggle": {
      if (state.short || state.retry || state.page !== 5 || question() !== "collaboration" || (content("collaboration").activity && !state.groupTask)) return;
      const change = () => {
        state.groupTask = state.groupTask ? null : groupPractice(catalogueRows[state.course].area,questionLanguage("collaboration"),state.round);
        state.answers.delete("collaboration");
        drafts.delete("collaboration");
        go(5);
      };
      if (!hasDraft(response) && !microphone.busy && !state.answers.has("collaboration")) return change();
      pendingExit = change;
      return openDialog("更換協作題？", `<p>更換後會清除這題的回答及錄音，其他題目會保留。</p>
        <div class="actions"><button class="quiet" data-action="close">保留原題</button>
        <button class="cta" data-action="confirm-exit">更換題目</button></div>`);
    }
    case "previous": return previousQuestion();
    case "speak":
      if (!microphone.busy) return readQuestion();
      return;
    case "clarify": {
      if (state.page !== 5) return;
      haltTimer();
      const key = question();
      const language = questionLanguage(key);
      return openDialog("解釋題目",`
        <p class="eyebrow">${speakerFor(key)}</p>
        <p class="note prep-note" lang="${language}">${escapeHTML(questionClarification(key,content(key),language))}</p>
        <p class="hint prep-note">原題</p>
        <p lang="${language}">${escapeHTML(currentPrompt(key))}</p>`,false,"繼續答原題");
    }
    case "think": {
      const wasBusy=microphone.busy;
      if(wasBusy) microphone.stop();
      haltTimer();
      const key = question();
      const replies = {
        en:"「May I have a moment to think?」 “Of course. Take your time.”",
        "cmn-Hant":"「可以讓我想一想嗎？」老師回答：「可以，準備好再開始。」",
        "zh-HK":"「可唔可以俾我幾秒諗一諗？」老師答「可以，諗好先開始。」"
      };
      document.querySelector("#speech-status").textContent = (wasBusy ? "咪高峰已停止。如有錄音，可回聽或重新錄音。" : "") + replies[questionLanguage(key)];
      return;
    }
    case "timer": return toggleTimer();
    case "record":
      silenceSpeech();
      pausePlayback();
      return microphone.start(response);
    case "cancel-record-request":
    case "stop-record": return microphone.stop();
    case "skip": return submit(true);
    case "submit": return submit();
  }
});
document.addEventListener("change",event => {
  const {field,catalogFilter} = event.target.dataset;
  if(state.page===2&&state.grade===6&&event.target.matches("#screen [data-chain]")){
    state.chained=event.target.checked;
    return;
  }
  if(state.page===2&&state.grade===6&&event.target.id==="mock-language"&&Object.hasOwn(languages,event.target.value)){
    state.lang=event.target.value;
    screen.querySelector("[data-notice-lang]").innerHTML=noticeLanguage();
    return;
  }
  if (event.target.id === "interviewer-style" && state.page===2) {
    const id=event.target.value;
    if (id==="auto"||Object.hasOwn(interviewerStyles,id)) {
      state.styleChoice=id;
      state.style=id==="auto"?autoInterviewer(catalogueRows[state.course]).style:id;
      document.getElementById("style-description").textContent=styleDescription(id,catalogueRows[state.course]);
    }
    return;
  }
  if (event.target.id === "retry-select") {
    if(state.grade===6){
      pausePlayback();
      coach.changeTopic(screen,reportEntries(false),event.target.value);
    }
    document.getElementById("retry-buttons").innerHTML=retryButtons(event.target.value);
    return;
  }
  if(event.target.hasAttribute("data-apply-pick")){
    return planning.pickPractice(event.target.value);
  }
  if (event.target.id === "shared-device") {
    if((paused||planning.hasTrip||planning.hasWorksheet)&&!confirm("轉換模式會清除本分頁所有年級的遊戲進度、收藏、答案、錄音及未另存的資料。確定轉換？")){
      event.target.checked=sharedDevice;
      return;
    }
    clearPractice();haltTimer(true);catalogueOrigin=null;
    sharedDevice = sharedEntrance || event.target.checked;
    planning.reset(undefined,planning.focused);
    screen.querySelector(".privacy-controls [data-finish-shared]").hidden=!sharedDevice;
    resetPaths();
    resetCatalogues();
    if(!planning.focused)screen.querySelector("[data-course-directory]").innerHTML=catalogueContents();
    cancelRecentUndo();
    recentDraws.clear();
    recentCourseIds = [];
    refreshRecentPractices();
    updateRecentFeedback("");
    document.querySelector("#privacy-hint").textContent = privacyHint();
    return;
  }
  if (catalogFilter) changeCatalogueFilter(catalogFilter,event.target.value);
  if (field === "library-course") openLibrary(Number(event.target.value));
  if (field === "admission-course") openAdmissions(Number(event.target.value));
});
window.addEventListener("storage",event => {
  if (sharedDevice) return;
  if (event.key === null || event.key === recentCourseStorageKey && event.newValue === null) recentDraws.clear();
  if (event.key?.startsWith(drawPrefix)) recentDraws.delete(event.key);
  if (event.key !== recentCourseStorageKey && event.key !== null) return;
  if (event.newValue === null) recentCourseIds = [];
  refreshRecentPractices();
  if (pendingRecentUndo) {
    cancelRecentUndo();
    const undo = screen.querySelector("#recent-undo");
    const wasFocused = undo && document.activeElement === undo;
    const status = updateRecentFeedback("課程紀錄已喺另一個分頁更新。");
    if (wasFocused) status.focus({preventScroll:true});
  }
});
document.addEventListener("input",event => {
  const target = event.target;
  const field = target.dataset.field;
  if (state.page===6 && state.short && target.dataset.observe!==undefined) {
    notes.values[notes.role][Number(target.dataset.observe)]=target.value;
    return;
  }
  if (state.page===6 && target.hasAttribute("data-competency-check"))
    return updateCompetencyReview(target,reportEntries(false),competencyChecks);
  if (state.page===6 && target.dataset.compareKey) {
    const item=comparisons.get(target.dataset.compareKey);
    if (target.type==="checkbox") item.checks[Number(target.dataset.comparePoint)]=target.checked;
    else item.note=target.value;
    return;
  }
  if (target.id==="occupation") {
    catalogue.job=target.value;
    catalogue.page=1;
    updateCourseResults();
    return;
  }
  if (target.hasAttribute("data-catalog-search")) {
    catalogue.search = target.value;
    catalogue.page = 1;
    updateCourseResults();
    // Reveal long first results without moving focus or hiding the search field.
    if (innerWidth <= 550 && !expandedFilters && !event.isComposing) {
      const card = screen.querySelector("#catalog-results .course-tile");
      if (card) {
        const overflow = card.getBoundingClientRect().bottom + 8 - innerHeight;
        const available = target.getBoundingClientRect().top - 72;
        if (overflow > 0 && available > 0) window.scrollBy({top:Math.ceil(Math.min(overflow,available)),behavior:"instant"});
      }
    }
  }
  if (target.dataset.self !== undefined) {
    state.selfReview[Number(target.dataset.self)] = target.checked;
    updateMotivationFeedback();
  }
  if (field === "typed") {
    response[field] = target.value;
    if (response.materialCitation==="none") response.materialCitation="";
    document.querySelector('[data-action="submit"]').disabled = !canSubmit();
  }
});

// Keep the caret and confirm button together when the keyboard leaves enough
// space. Never move the page during typing, zooming or manual scrolling.
let keyboardFrame;
function fitAnswer(){
  cancelAnimationFrame(keyboardFrame);
  keyboardFrame=requestAnimationFrame(()=>{
    const input=document.activeElement;
    const view=window.visualViewport;
    if(!input?.matches("#typed,textarea[data-compare-key]")||innerWidth>=900||dialog.open||view?.scale>1)return;
    const top=(view?.offsetTop??0)+8;
    const bottom=top+(view?.height??innerHeight)-16;
    const box=input.getBoundingClientRect();
    const submit=(input.id==="typed" ? screen.querySelector('[data-action="submit"]')
      : input.closest(".comparison")?.querySelector(".retry-buttons"))?.getBoundingClientRect();
    const end=submit && submit.bottom-box.top<=bottom-top ? submit.bottom : box.bottom;
    const delta=box.top<top ? box.top-top : Math.min(box.top-top,Math.max(0,end-bottom));
    if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:"instant"});
  });
}
document.addEventListener("focusin",event=>{if(event.target.matches("#typed,textarea[data-compare-key]"))fitAnswer();});
window.visualViewport?.addEventListener("resize",fitAnswer);
function pauseForBackground() {
  if (state.page===5) haltTimer();
  if (microphone.busy) microphone.stop();
  pausePlayback();
  silenceSpeech();
}
window.addEventListener("pagehide", pauseForBackground);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseForBackground();
});
// One history entry per active practice, never one per answer. No student
// content goes into the URL, history state, localStorage or sessionStorage.
function guardPractice() {
  if (history.state?.practice) return;
  try {history.pushState({practice:true},"");} catch { /* beforeunload remains available */ }
}
window.addEventListener("popstate",()=>{
  if (!paused && ![5,6,7,8].includes(state.page)) return;
  if (screenMotion) sceneView.skip();
  const guide=document.querySelector("dialog[data-student-guide][open]");
  if(guide){
    guardPractice();
    guide.close();
    return;
  }
  if (dialog.open) {
    guardPractice();
    dialog.close();
    return;
  }
  if (hasAnswerRecords()) guardPractice();
  exitWithConfirmation(()=>{clearPractice();go(invitation?9:0);});
});
window.addEventListener("beforeunload",event=>{
  if(!hasAnswerRecords()) return;
  event.preventDefault();
  event.returnValue=true;
});
go(entryParams.has("lesson") ? 9 : 0);
if(schoolEntry&&!entryParams.has("lesson"))planning.action({planner:"junior"});
// Opening a teacher's QR URL from ?shared=1 can change only the fragment.
// The browser then keeps the current document, including any teacher dialog.
window.addEventListener("hashchange",()=>{
  if(entryParams.has("lesson")||!location.hash.startsWith("#school="))return;
  if(!sharedEntrance||state.page!==0)return location.reload();
  document.querySelector("dialog[data-student-guide][open]")?.close();
  planning.action({audience:"choose"});
  planning.action({entryAction:"junior"});
});
