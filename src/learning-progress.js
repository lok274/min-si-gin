// A visit is an in-memory shortcut, never a second copy of the pupil's work.
// The home page uses fixed labels and counts only. Do not echo text or marks.
const steps={intro:"選科入門",pick:"探索科目",compare:"比較組合",school:"校本選科"};
const year=["","中一","中二","中三","中四","中五","中六"];
export function progressHint({tab,visit,career,study},state,saved){
  if(study){
    if(tab==="match")return ["按興趣找課程","再揀一個課程比較","繼續比較兩個課程"][state.pair?.length??0];
    if(state.mode==="plan")return state.plan.done?"回顧已完成的行動":`已收藏 ${state.plan.saved.length} 個課程`;
    if(state.mode==="routes")return "比較不同升學途徑";
    return state.dse?.checked?"查看配對及入學要求":"核對預計成績";
  }
  if(career){
    if(tab==="role")return ["從興趣找工作例子","再揀一個職業比較","繼續比較兩個職業"][state.pair?.length??0];
    if(state.plan?.done)return "回顧這次體驗";
    return state.plan?.action.trim()?"已寫下行動計劃":"整理強項和下一步";
  }
  if(visit?.fair){
    if(visit.fair.inMission)return visit.fair.mission?.end?"隨機任務已完成，重溫結局":"繼續隨機任務";
    const {log,phase}=visit.fair;
    return phase==="done"?"三關已完成，打開探索護照":log.length===3?"已過三關，回顧今次體驗":`今局完成 ${log.length} / 3 關`;
  }
  const {junior,match,dse,progress,profile}=state;
  switch(tab){
    case "junior":{
      const step=visit.step??junior.step;
      if(step==="activity")return ["試一個科目活動","再揀一科對照","比較兩科的學習方式"][junior.pair?.length??0];
      const pair=visit.taskMode!==1&&visit.pair?.length;
      if(pair&&step==="pick")return pair===1?"已揀 1 科，再揀一科對照":"已揀 2 科，對照學習活動";
      const [first,backup]=junior.plans.map(p=>p.ids.length);
      if(step==="school")return junior.school?"已套用校本表，核對欄次":"繼續核對校本選科表";
      if(first||backup)return `首選 ${first} 科，後備 ${backup} 科`;
      return steps[step];
    }
    case "match":{
      const n=match.areas.length+match.skills.length+match.styles.length;
      return n?`已選 ${n} 項興趣、強項或學習方式`:match.job?"按職業查看課程":"試揀一項興趣";
    }
    case "role":return visit.occupation?.title?"繼續看工作內容和入行準備":"試換一個職業或興趣";
    case "dse":{
      const n=visit.dsePair?.length;
      if(dse.checked)return n===2?"繼續比較 2 個課程":n===1?"已選 1 個課程，可再選一個":"查看配對及入學要求";
      const {zh,en,math,csd,extGrade,electives}=dse.input;
      return [zh,en,math,csd,extGrade,...electives.map(pair=>pair[1])].some(Boolean)?"已填部分資料，繼續配對":"可以先填一科成績";
    }
    case "find":return "核對申請途徑和學年";
    case "list":return saved?`已收藏 ${saved} 項，核對申請進度`:"看看如何收藏課程";
    case "path":return "查看升學途徑和預計開支";
    case "progress":return progress.history.length?`已記錄 ${progress.history.length} 次練習，可再練習`:"看看面試準備清單";
    case "updates":return "核對課程及院校消息";
    case "portfolio":return profile.targets.length?`已設 ${profile.targets.length} 個課程目標`:"整理興趣和下一步";
    case "catalogue":return "返回課程搜尋和面試練習";
  }
}

// One recent view per tool. Normal openings still follow the current grade.
// Resume recovers the original view without changing the grade on the home page.
export function continuation(entries,state,saved,tabs,practice,shared,exploring=false){
  if(!entries.length&&!practice)return "";
  const items=entries.map(entry=>{
    const {tab,visit}=entry;
    const grade=year[visit.grade];
    const activity=entry.choice&&visit.step==="activity";
    const title=entry.choice?(activity?"探索興趣":"揀高中選修科"):
      visit.fair?"校園嘉年華":tab==="catalogue"&&!entry.apply?"課程名錄":tabs[tab];
    return {id:activity?"activity":tab,title:(grade?grade+" · ":"")+title,hint:progressHint(entry,state,saved)};
  });
  if(practice)items.unshift(practice);
  const row=({id,title,hint},first=false)=>`<div class="continue-row">
    <div><strong>${title}</strong><p>${hint}</p></div>
    <button type="button" class="${first?"cta":"outline"} small" data-resume="${id}" aria-label="繼續${title}">繼續 →</button>
  </div>`;
  return `<section class="continue-card" aria-label="本分頁進度">
    <div class="continue-head"><h2>接住做</h2>${shared?'<button type="button" class="back small" data-finish-shared>清除並交機</button>':""}</div>
    ${row(items[0],true)}
    ${items.length>1?`<details><summary>其他進度（${items.length-1}）</summary>${items.slice(1).map(item=>row(item)).join("")}</details>`:""}
    ${exploring&&!shared?"":`<p class="continue-hint">重新載入或關閉分頁會清除接續位置${entries.some(e=>e.visit.fair)?"、遊戲進度和印章":""}。${shared?"用完請按「清除並交機」。":"可在生涯檔案另存規劃。"}${practice?"答案和錄音不會存入檔案。":""}</p>`}
    <div class="continue-options">
      ${practice?'<button type="button" class="path-text" data-discard-practice>清除這次練習</button>':""}
      ${entries.length?'<button type="button" class="path-text" data-toggle-visits aria-expanded="true">隱藏進度</button>':""}
    </div>
  </section>`;
}
