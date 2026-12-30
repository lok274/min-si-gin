import {escapeHTML as esc} from "./interview-view.js";
import {baseTopic,turnLabel} from "./interview-turns.js";
import {initialTopic,reviewTopic,focusLabel,focusAdvice,compareTopic} from "./coach-feedback.js";
import {excerpt} from "./answer-signals.js";
import {voiceFeedback} from "./voice-coach.js";

function quote(text,language){
  return `<blockquote class="coach-quote" dir="auto" lang="${esc(language)}">${esc(text)}</blockquote>`;
}
function advice(id,lang){
  const {guide,frame}=focusAdvice(id,lang);
  return `<p>${esc(guide)}</p>
    <div class="coach-frame"><strong>試講一句</strong><p lang="${esc(lang)}">${esc(frame)}</p></div>`;
}
function observation(view){
  const {highlight,clips,written,tried,prompt}=view;
  const line=highlight??(written&&{key:written.key,language:written.language,quote:excerpt({text:written.text,index:0})});
  const title=line?"原答摘錄":clips.length?"回聽作答":tried?"回看作答":"今題未有作答";
  return `<h2>${title}</h2>
    ${line?`<span class="coach-source">${turnLabel(line.key)} · ${highlight?focusLabel(line.id):"原句"}</span>
      ${quote(line.quote,line.language)}`:""}
    <p>${esc(prompt)}</p>`;
}
function recordings(clips,audioPlayer){
  const tips=clips.map(entry=>{
    const feedback=voiceFeedback(entry.voice);
    return feedback?`<strong>${turnLabel(entry.key)}</strong>${feedback}`:"";
  }).join("");
  return clips.map(entry=>`<div class="coach-recording">
    <strong>${turnLabel(entry.key)}錄音</strong>${audioPlayer(entry.clip)}
  </div>`).join("")+(tips?`<details class="coach-voice"><summary>錄音提示</summary>${tips}</details>`:"");
}
function conversation(turns){
  return `<details class="report-card coach-turns">
    <summary>重看本題對答</summary>
    ${turns.map(entry=>`<div class="coach-turn">
      <strong>${turnLabel(entry.key)}${entry.mode==="choice"?" · 已選思路":""}</strong>
      <p class="review-prompt" lang="${esc(entry.language)}">${esc(entry.prompt)}</p>
      ${entry.text?quote(entry.text,entry.language):
        `<p class="hint">${entry.clip?"錄音可在上方回聽。":entry.mode==="skip"?"已略過":"尚未作答"}</p>`}
    </div>`).join("")}
  </details>`;
}
function reference(entry,label){
  return `<details class="report-card reference-answer">
    <summary>${entry.guideOnly?"答題思路":"參考答法"} · ${esc(label(entry.key))}</summary>
    <p class="review-prompt" lang="${entry.language}">${esc(entry.prompt)}</p>
    <blockquote lang="${entry.language}">${esc(entry.example)}</blockquote>
  </details>`;
}

// Keep topic and goal choices only. The original entries and audio remain
// owned by the existing session and are discarded by its ordinary reset.
export function createCoachView(label,audioPlayer){
  let selected;
  const targets=new Map();
  const group=(entries,topic)=>entries.filter(e=>baseTopic(e.key)===topic);
  function cards(entries){
    const turns=group(entries,selected),main=turns[0];
    const view=reviewTopic(turns,targets.get(selected));
    const id=view.target;
    return `<div class="report-cards coach-cards">
      <section class="panel coach-evidence">
        <div data-coach-observation aria-live="polite">${observation(view)}</div>
        ${recordings(view.clips,audioPlayer)}
      </section>
      <section class="panel coach-next">
        <h2>下一步練習 · 中六</h2>
        <div class="coach-choices" role="group" aria-label="選擇重答重點">
          ${view.options.map(key=>`<button type="button" data-coach-focus="${key}" aria-pressed="${key===id}">${focusLabel(key)}</button>`).join("")}
        </div>
        <div data-coach-guide lang="zh-HK" aria-live="polite">${advice(id,main.language)}</div>
      </section>
    </div>${conversation(turns)}${reference(main,label)}`;
  }
  function render(entries,fallback,short,retryButtons){
    if(!entries.some(e=>e.key===selected))selected=initialTopic(entries,fallback);
    const topics=entries.filter(e=>baseTopic(e.key)===e.key);
    return `<div id="report-feedback" class="coach-review">
      ${short?`<div class="coach-kicker">${esc(label(selected))} · 首輪回顧</div>`:`
      <label for="retry-select">選題回顧</label>
      <select class="select" id="retry-select">${topics.map(({key})=>{
        const turns=group(entries,key);
        const n=turns.filter(e=>!["skip","pending"].includes(e.mode)).length;
        return `<option value="${key}" ${selected===key?"selected":""}>${esc(label(key))} · 已答 ${n}/${turns.length}</option>`;
      }).join("")}</select>`}
      <div data-coach-cards>${cards(entries)}</div>
      ${short?"":`<div id="retry-buttons">${retryButtons(selected)}</div>`}
    </div>`;
  }
  function changeTopic(root,entries,topic){
    if(!entries.some(e=>e.key===topic&&baseTopic(topic)===topic))return;
    selected=topic;
    root.querySelector("[data-coach-cards]").innerHTML=cards(entries);
  }
  function changeGoal(root,button,entries){
    const id=button.dataset.coachFocus;
    const turns=group(entries,selected);
    const view=reviewTopic(turns,id);
    if(!view.options.includes(id))return;
    targets.set(selected,id);
    for(const b of root.querySelectorAll("[data-coach-focus]"))b.setAttribute("aria-pressed",String(b===button));
    root.querySelector("[data-coach-observation]").innerHTML=observation(view);
    root.querySelector("[data-coach-guide]").innerHTML=advice(id,turns[0].language);
  }
  function goal(entries,topic){
    return targets.get(topic)??reviewTopic(group(entries,topic)).target;
  }
  return {render,changeTopic,changeGoal,goal,reset(){selected=undefined;targets.clear();}};
}

export function comparisonAdvice(first,retry){
  const {message,highlight,previous}=compareTopic(first,retry,retry.goal);
  return `<div class="coach-change">
    <strong>重答重點 · ${focusLabel(retry.goal)}</strong><p>${esc(message)}</p>
    ${previous?`<small>第一次 · ${turnLabel(previous.key)}</small>${quote(previous.quote,previous.language)}`:""}
    ${previous&&highlight?`<small>今次 · ${turnLabel(highlight.key)}</small>`:""}
    ${highlight?quote(highlight.quote,highlight.language):""}
  </div>`;
}
