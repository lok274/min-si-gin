import { adaptTimePrompt } from "./answer-timer.js";
import { interviewCue, starterTask } from "./interviewer-style.js";
import { activityLabel } from "./interview-activities.js";
import { answerOption, admissionExamples, courseLibrary, programs, catalogueRows } from "./course-library.js";
import { standardQuestions, practiceQuestionLanguage } from "./practice-plan.js";
import { followModel, openingModel } from "./follow-up-examples.js";
import { resolveMaterialCitation, materialFollowUp } from "./interview-materials.js";
import {gradeAim,gradeCue,motivationAtGrade,juniorFollow} from "./grade-practice.js";
import { typedFollowUp } from "./typed-follow-up.js";
import {baseTopic,interviewTurns,isSecondProbe} from "./interview-turns.js";
import {secondProbe} from "./second-probe.js";

// One interview, with no dependency on storage, DOM or recording hardware.
export function createInterviewSession(state) {
  const questionLabels = {
    intro:"自我介紹", motive:"報讀動機", experience:"個人經歷", scenario:"學科情境", "study-plan":"學習計劃", evidence:"即場材料", collaboration:"小組協作", closing:"學生反問", "final-remarks":"最後補充", "course-case":"課程專題"
  };

  function programme() { return programs[state.course]; }
  function officialCourse() { return admissionExamples[state.course]; }
  function courseDetails() { return courseLibrary[state.course]; }
  function freeQuestion(key) {
    return state.chained || content(key).choices.length === 0;
  }
  function parentOf(key) { return key.endsWith("-follow") ? key.slice(0,-7) : null; }
  function questionLabel(key,index = state.course) {
    if (key === "collaboration" && state.groupTask && index === state.course && [5,6].includes(state.page)) return "自選小組討論";
    const parent = parentOf(key);
    const topic = baseTopic(key);
    const label = activityLabel(topic,admissionExamples[index],catalogueRows[index].area) || questionLabels[topic];
    if(isSecondProbe(key))return label+"再追問";
    return parent ? label + "追問" : label;
  }
  function route() {
    const keys = state.retry?.keys ?? state.short?.keys ?? standardQuestions;
    return interviewTurns(keys,state.answers,state.chained);
  }
  function question() {
    return route()[state.index];
  }
  function isEnglish(key) {
    return questionLanguage(key) === "en";
  }
  function questionLanguage(key) {
    return practiceQuestionLanguage(state.lang,key);
  }
  function parentEntry(key, answers = state.answers) {
    return answers.get(parentOf(key));
  }


  function selectedVariant(key) { return state.draw[baseTopic(key)]; }
  function content(key, answers=state.answers) {
    if(isSecondProbe(key)){
      const topic=baseTopic(key);
      return secondProbe(topic,answers.get(topic),answers.get(parentOf(key)),questionLanguage(key));
    }
    if (state.short?.follow && key === state.short.keys[1]) return state.short.follow;
    if (key === "collaboration" && state.groupTask) return state.groupTask;
    const variant=selectedVariant(key);
    const {questions}=variant;
    if (key==="motive" && automatic() && gradeAim(state.grade)) {
      const info=courseDetails();
      const i=Number(variant.id.endsWith("-1"));
      const topic=info.modules?.[i]??[info.subjects?.[i]??programme().title,info.subjectsEn?.[i]??"this subject"];
      return motivationAtGrade(state.grade,questionLanguage(key),starterTask(catalogueRows[state.course]),topic);
    }
    const parent = parentOf(key);
    const entry = parent ? parentEntry(key,answers) : undefined;
    if (entry?.followUp) return entry.followUp;
    if (questions[key]) return questions[key];
    const parentQuestion = questions[parent];
    const follow = entry?.mode === "choice" ? parentQuestion.choices[entry.choice].follow : parentQuestion.openFollow;
    const thinking = answerOption(
      "我想用幾秒整理，再講返我會點做同點解。","May I take a moment to organise my thoughts before explaining what I'd do and why?",
      "你有禮貌地要求整理思路的時間。","試切換打字或咪高峰，補答原來的追問。"
    );
    const structure = answerOption(
      "我會先直接答問題，再加一個例子或行動說明原因。","I'll answer the question directly, then use one example or action to explain why.",
      "你選了先答重點、再補例子的答法。","試切換打字或咪高峰，說出那個具體例子。"
    );
    return {...follow,answer:parentQuestion.followAnswer,choices:follow.sample ? [follow.sample,thinking] : [structure,thinking]};
  }
  function automatic() { return state.styleChoice==="auto" && !state.short; }
  function cueFor(key,lang=questionLanguage(key),answers=state.answers) {
    if(isSecondProbe(key))return "";
    // Prioritise the actual answer, A/B record or choice over another
    // question. A simulated objection is a condition, not a second task.
    if(automatic() && gradeAim(state.grade)){
      if(key==="motive")return "";
      const cue=gradeCue(state.grade,key,lang);
      if(cue)return cue;
    }
    if (automatic() && parentOf(key)) {
      const entry=parentEntry(key,answers);
      const probe=entry?.followUp?.probe;
      if (key==="evidence-follow" || probe && !["testPlan","planLimit","tradeOff","verifyPlan"].includes(probe)) return "";
      if (state.style==="challenge" && key==="scenario-follow")
        return lang==="en" ? "Assume a teammate disagrees." : "假設有組員提出異議。";
      // Offer an example only for a bare action. A specific plan, however
      // short, already supplies its own setting.
      if (key==="scenario-follow" && probe==="testPlan" && !entry.followUp.sourceKey &&
          /^(?:我)?(?:會|打算)?(?:先)?(?:進行)?(?:一次)?(?:測試|檢查|核對|比較|分析)[。.!！]?$/u.test(entry.text)) {
        const task=starterTask(catalogueRows[state.course]);
        if (task) return lang==="en" ? `For example, imagine you need to ${task[1]}.` :
          (lang==="cmn-Hant" ? `可以用「${task[0]}」作例子。` : `可以用「${task[0]}」做例子。`);
      }
      return "";
    }
    return interviewCue(state,catalogueRows[state.course],key,lang);
  }
  function currentPrompt(key, answers) {
    const details = content(key,answers);
    const cue=cueFor(key,questionLanguage(key),answers);
    return adaptTimePrompt([isEnglish(key) ? details.en : details.zh, cue].filter(Boolean).join(" "),key,state);
  }

  function defaultResponse() {
    const key = question();
    const previous = state.answers.get(key);
    const before = parentEntry(key);
    const freeAnswer = before && ["type","mic"].includes(before.mode) ? before.mode : null;
    return {
      mode:previous && previous.mode !== "skip" ? previous.mode
        : freeQuestion(key) ? ((state.chained||key === "motive-follow") && freeAnswer ? freeAnswer : "type")
        : (freeAnswer || "choice"),
      choice: previous?.choice ?? null,
      typed: previous?.mode === "type" ? previous.text : "",
      materialCitation:previous?.materialCitation ?? "",
      clip: previous?.clip,
      voice: previous?.voice,
      mic: previous?.clip ? "review" : "ready",
      micError: "",
      status: ""
    };
  }

  function choiceOutline(key,index) {
    const lang = isEnglish(key) ? 1 : 0;
    if (parentOf(key)) {
      return (index === 0
        ? ["直接回應條件，再交代一個具體做法","Address the condition and give one concrete action"]
        : ["先整理思路，再交代最優先嘅一步","Take a moment, then explain the first priority"])[lang];
    }
    return selectedVariant(key).approaches[key][index][lang];
  }

  function answeredCount() {
    return [...state.answers.values()].filter(entry => entry.mode !== "skip").length;
  }
  function reportGuidance(key, choice, answers) {
    const details = content(key,answers);
    const variant = selectedVariant(key);
    const lang = isEnglish(key) ? "en" : "zh";
    const guide = details.answer ?? variant.examples[key];
    const selected = choice === undefined ? undefined : details.choices[choice];
    let example;
    if (details.drillFollow) {
      example = details.answer[lang];
    } else if (parentOf(key)) {
      const info = courseDetails();
      const set = variant.id === "base-1" ? 1 : 0;
      const field = lang === "en" ? 1 : 0;
      const topic = info.modules?.[set]?.[field] || (field ? info.subjectsEn : info.subjects)[set] || programme().title;
      example = followModel({key,details,code:officialCourse().code,id:variant.id,
        language:questionLanguage(key),topic,previous:parentEntry(key,answers)});
      if (choice === 1) example = selected[lang] + (lang === "en" ? " " : "") + example;
    } else {
      example = (selected ?? guide ?? details.choices[0])[lang];
    }
    // Leave course-specific reflection in the report when there was no
    // typed or record-specific branch. It must not compete with the live question.
    const reflection = automatic() && key==="scenario-follow" && !details.probe
      ? interviewCue(state,catalogueRows[state.course],key,"zh-HK") : "";
    const improvement = reflection || (selected?.next ?? guide?.next ?? details.sample?.next ??
      (parentOf(key) ? "回應追問新增嘅條件，舉一個具體做法。" : details.choices[0]?.next));
    return {onlyStrategy:choice !== undefined,personalized:details.personalized,
      closingReply:selected?.closingReply?.[lang],
      example,improvement,guideOnly:example === guide?.[lang] && Boolean((details.activity && !details.activity.optional) || key === "final-remarks" || key === "evidence")};
  }
  function reportEntries(sample) {
    const entries = new Map();
    for (const key of route()) {
      if (!sample && state.answers.has(key)) {
        entries.set(key,state.answers.get(key));
        continue;
      }
      const prompt = currentPrompt(key,entries);
      const english = isEnglish(key);
      const language = questionLanguage(key);
      if (sample) {
        const option = content(key,entries).choices[0];
        const guidance = reportGuidance(key,option ? 0 : undefined,entries);
        entries.set(key,{key,prompt,english,language,preceding:parentEntry(key,entries),mode:option ? "choice" : "type",
          choice:option ? 0 : undefined,text:option ? choiceOutline(key,0) : "",skill:option?.skill || "示例報告可預覽回饋。",next:option?.next || guidance.improvement,...guidance});

      } else {
        entries.set(key,{key,prompt,english,language,mode:"pending",text:"",skill:"這一題尚未練習。",next:"揀一種作答方式，先試一次。",...reportGuidance(key,undefined,entries)});
      }
    }
    return [...entries.values()];
  }

  function reflectionFor(key) {
    const details = content(key);
    if (details.answer) return details.answer.next;
    if (parentOf(key)) return "先直接回應這條追問，再補一個例子或具體行動。";
    switch (key) {
      case "intro": return "開場有沒有說清一項自己的特質？試用一段親身經歷支持它。";
      case "motive": return "能否指出一項課程內容，再解釋它與自己做過或想學的事有甚麼關係？";
      case "experience": return "回顧你的答案。你交代了當時的困難、自己採取的行動，以及最後的結果嗎？";
      case "scenario": return details.openFollow.zh;
      case "closing": return "如果還有疑問，你想問哪一項具體的課程安排？試用一句話問清楚。";
    }
  }
  function entryFor(key, skip, response) {
    const selected = !skip && response.mode === "choice" ? response.choice : undefined;
    const rawPrompt=content(key)[isEnglish(key) ? "en" : "zh"];
    const questionDetails = {key, rawPrompt, english:isEnglish(key), language:questionLanguage(key), prompt:currentPrompt(key), preceding:parentEntry(key), ...reportGuidance(key,selected)};
    if(isSecondProbe(key))questionDetails.second=content(key).second;
    if(key==="motive" && automatic() && gradeAim(state.grade))questionDetails.grade=state.grade;
    if (skip) return {...questionDetails, mode:"skip", text:"", skill:"你略過了這一題。",
      next:freeQuestion(key) ? reflectionFor(key) : "可以先用選擇題試一種應對方式。"};
    if (response.mode === "choice") {
      const {skill,next} = content(key).choices[response.choice];
      return {...questionDetails, mode:"choice", choice:response.choice, text:choiceOutline(key,response.choice), skill, next};
    }
    const text = response.mode === "type" ? response.typed.trim() : "";
    const material = key === "evidence" ? content(key).material : undefined;
    const {citation:citedMaterial,needsCitationChoice=false} = material
      ? resolveMaterialCitation(material,text,response.materialCitation) : {};
    let followUp = material ? (citedMaterial || needsCitationChoice ? materialFollowUp(material,citedMaterial) : undefined)
      : text ? typedFollowUp(key,text,questionDetails.language,{previousAnswers:state.answers,
        automatic:automatic(),senior:state.grade===6,task:automatic()?starterTask(catalogueRows[state.course]):undefined}) : undefined;
    if(automatic() && key==="motive")followUp=juniorFollow(state.grade,questionDetails.language,followUp);
    // A first attempt or an observation need not claim a completed project.
    const opening = openingModel(followUp?.probe,questionDetails.language);
    if (opening) {
      questionDetails.example = opening;
      questionDetails.improvement = followUp.answer.next;
    }
    return {
      ...questionDetails, mode:response.mode, text,
      materialCitation:material ? response.materialCitation : undefined,
      citedMaterial, needsCitationChoice, followUp,
      clip:response.mode === "mic" ? response.clip : undefined,
      voice:response.mode === "mic" ? response.voice : undefined,
      skill:response.mode === "mic" ? "回聽錄音，再用下方的提示自評。" : "重讀原答，再用下方的提示自評。",
      next:questionDetails.improvement ?? reflectionFor(key)
    };
  }

  return { programme, officialCourse, courseDetails, freeQuestion, parentOf, questionLabel, route, question, isEnglish, questionLanguage, parentEntry, content, currentPrompt, cueFor, defaultResponse, choiceOutline, answeredCount, reportEntries, entryFor };
}
