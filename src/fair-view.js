import {juniorOptions,subjectGroups} from "./junior-subjects.js";
import {subjectNames} from "./junior-plan.js";
import {escapeHTML as esc} from "./interview-view.js";
import {routes,program,grid,advance,stamp,retry,reflect,newGame,ready,preferences,pickEvent,swapEvent,
  eventSlots,itinerary,prices,sales,motifs,places,extras} from "./fair-game.js";
import {campusArt,icon,pieces,seal} from "./fair-art.js";
import {button,boardFor} from "./fair-boards.js";
import {setLayout,bindPoster,shiftPart} from "./fair-poster.js";
import {newMission,repeatMission,walk,trade,till,huntResult,shopResult} from "./fair-missions.js";
import {work,workResult} from "./fair-work.js";
import {missionBar,missionScreen,invitation,confirmNew} from "./fair-mission-view.js";
import {bridges,connectionsFor,interests,careerCard,exampleScreen} from "./fair-discovery.js";
import "./fair.css";
import "./fair-missions.css";

const years=["","中一","中二","中三"];
const stories=["","發現自己","體驗不同工作","選擇自己的路"];
const firstSteps=["","去海報工房","去義賣攤位","去活動廣場"];
const sections=[...subjectGroups,{label:"其他選擇",ids:["apl","lang"]}];
const headline=(t,cls="")=>`<h3 tabindex="-1" class="${cls}" data-cf-title>${t}</h3>`;
const mainButton=(action,text,enabled=true)=>button(action,text,"",null,`class="cf-main" ${enabled?"":"disabled"}`);
const goOn=game=>!game||game.onlyMission?"開始冒險":game.phase==="done"?"重溫冒險":"繼續冒險";
const replayButton=()=>button("restart","重新玩今個年級","",null,`class="cf-link"`);
const portrait=(grade,words)=>`<div class="cf-bubble"><span>${icon(grade===2?"partner":"guide")}</span><p>
  <b>${grade===2?"阿朗":"阿晴"}</b>　${words}</p></div>`;
const comparison=g=>`<div class="cf-compare">
  <div><b>首選</b><p>${itinerary(g.first)}</p></div>
  <div><b>後備</b><p>${itinerary(g)}</p></div>
</div>`;

function journey(g,grade){
  const cleared=g?.log.length??0;
  return `<div class="cf-journey">
    <img class="cf-banner" width="840" height="310" src="${campusArt}" alt="">
    <ol>${routes[grade].map(([title,,symbol],index)=>`<li ${cleared===index?'aria-current="step"':""}>
      ${index<cleared?seal(symbol):icon(symbol)}
      <b>${title}</b><small>${index<cleared?"已過關":index===cleared?"而家喺呢度":`第 ${index+1} 關`}</small></li>`).join("")}</ol>
  </div>`;
}

function challenge(g,swap,message){
  const [title,,,prompt]=routes[g.grade][g.log.length];
  const {art,tools,outcome,cta,adjust=""}=boardFor(g,swap);
  return `<div class="cf-stage" data-cf-level="${g.grade}-${g.log.length+1}">
    <div class="cf-mission">${headline(title)}${portrait(g.grade,prompt)}</div>
    <div class="cf-scene"><div class="cf-picture">${art}</div>${adjust}</div>
    <div class="cf-panel">${tools}
      <p class="cf-response" data-cf-feedback>${message||outcome}</p>
      ${mainButton("stamp",cta+" →",ready(g))}
    </div>
  </div>`;
}

function award(g){
  const n=g.log.length-1;
  const [,label,symbol]=routes[g.grade][n];
  return `<div class="cf-award">
    <div class="cf-reveal">${seal(symbol)}</div>
    <p class="cf-kicker">第 ${n+1} 關完成 · 護照已蓋章</p>${headline(label)}
    <p class="cf-result">${g.log[n].text}</p>
    ${g.grade===3&&n===2?comparison(g):""}
    <div class="cf-actions">${mainButton("next",n===2?"回顧今次冒險 →":"下一關 · "+routes[g.grade][n+1][0]+" →")}
    ${button("retry","今關再試一次")}</div>
    ${bridges(connectionsFor(g,n),"呢關同咩工作、科目有關？")}</div>`;
}

function reflection(g){
  const title=["","邊樣最好玩？","邊份工作想再試？","你最想保留邊個活動？"][g.grade];
  return `<div class="cf-review">${headline(title)}
    ${g.grade===3?comparison(g):`<div class="cf-recap">${g.log.slice(0,g.grade===2?2:3).map(({text},n)=>{
      const [title,,symbol]=routes[g.grade][n];
      return `<div>${icon(symbol)}<b>${title}</b><p>${text}</p></div>`;
    }).join("")}</div>`}
    <p>${g.grade===3?"選科時可以先諗一科想保留嘅科目，再核對其他科有冇撞堂。":"揀你自己嘅感受，冇標準答案。"}未決定都可以攞齊印章。</p>
    <div class="cf-options">${preferences(g).map((label,i)=>button("reflect",label,i)).join("")}</div>
    </div>`;
}

function passport(grade,getGame,selected){
  const game=getGame(grade);
  const seen=getGame(selected);
  const count=[1,2,3].reduce((sum,y)=>sum+(getGame(y)?.earned??0),0);
  const ids=[...new Set(seen?.log.flatMap(record=>record.ids)??[])];
  const favorite=seen?interests(seen):[];
  const latest=seen?.latest;
  const done=game?.phase==="done";
  return `<div class="cf-book">
    <div class="cf-bookhead">${headline("我的探索護照")}<span>${count} / 9 枚印章</span></div>
    <p>點一下年級，睇返你玩過嘅活動。</p>
    <div class="cf-shelves">${[1,2,3].map(y=>{
      const earned=getGame(y)?.earned??0;
      const stamps=routes[y].map(([,title,key],i)=>`<span class="cf-badge ${i>=earned?"is-empty":""}">
        ${seal(key)}<small>${title}</small><span class="cf-sr">${i<earned?"已取得":"未取得"}</span></span>`).join("");
      return button("shelf",`<span>${years[y]} · ${stories[y]}</span><span class="cf-stamps">${stamps}</span>`,y,selected===y);
    }).join("")}</div>
    <div class="cf-journal">
      <h4>${years[selected]} · ${seen?.phase==="done"?"今局完成":"活動紀錄"}</h4>
      ${seen?.favorite?`<p class="cf-favorite">${seen.favorite==="我仲未知道"?"我仲未知道 · 慢慢試，唔使急。":`${selected===3?"我想保留":"我想再試"} · ${seen.favorite}`}
      ${selected===grade?button("rethink","改一改",selected):""}</p>`:""}
      ${latest?`<p class="cf-last"><b>上次任務 · ${latest.title}</b>${latest.text}</p>`:""}
      ${bridges([...favorite,...(latest?.links??[]),...ids],"由活動認識工作同科目")}
      ${ids.length?`<div class="cf-diary">${seen.log.map(({text},i)=>`<p><b>${routes[selected][i][0]}</b>　${text}</p>`).join("")}</div>
        <p>試過呢啲活動，可以再了解以下科目。遊戲唔會替你揀科。</p>
        <div class="cf-options">${ids.map(id=>button("subject",subjectNames[id]+" ↗",id)).join("")}</div>`:
      `<p>${selected===grade?"完成第一關，就會有今局嘅活動紀錄。":"想試呢條路線，可以關閉視窗，喺首頁揀「"+years[selected]+"」。"}</p>`}
      ${button("catalogue","查看全部 22 個選項 →","",null,'class="cf-link"')}
    </div>
    <div class="cf-actions">${invitation(game,grade)}${done?mainButton("restart","再玩一次 · "+years[grade]):game&&!game.onlyMission?replayButton():""}</div>
    </div>`;
}

function catalogue(){
  return `<div class="cf-directory">${headline("探索高中科目")}
    <p>可以揀任何一項睇介紹。呢度只供探索，唔會更改選科組合。</p>
    ${sections.map(({label,ids})=>`<h4>${label}</h4>
      <div class="cf-options">${ids.map(id=>button("subject",subjectNames[id],id)).join("")}</div>`).join("")}
    ${button("book","← 返回護照")}</div>`;
}
function information(id,fromList,career=false){
  const o=juniorOptions[id];
  return `<div class="cf-directory">${headline(subjectNames[id])}
    <h4>會學啲咩？</h4><p>${esc(o.learn)}</p>
    <h4>你可以試吓</h4><p>${esc(o.tryIt)}</p>
    <p class="cf-response">你可以欣賞一個活動，同時對其他科目有興趣。開科、欄次同學額要問學校。</p>
    <a href="${esc(o.url)}" rel="noopener noreferrer" target="_blank">查閱官方資料（另開分頁）↗</a>
    <div class="cf-actions">${career?button("career","← 返回工作介紹")+button("back","返回活動"):
      button("book","← 返回護照")+button("catalogue",fromList?"返回全部選項":"查看全部 22 個選項")}</div></div>`;
}

function tourBar(g,grade,pane){
  const progress=g?.log.length??0;
  const resume=pane==="book"&&g?.phase!=="done";
  const book=pane==="play"||(pane==="map"&&g?.phase!=="done");
  return `<div class="cf-toolbar">
    ${pane!=="map"&&pane!=="restart"?button("map","地圖"):""}
    <div class="cf-track"><strong>${years[grade]}</strong><span aria-hidden="true">${[1,2,3].map(i=>
    `<i class="${i<=progress?"cf-got":""}">${i<=progress?"✓":i}</i>`).join("")}</span>
    <span class="cf-sr">今局 3 關，已完成 ${progress} 關</span></div>
    ${resume?button("play",goOn(g)+" →"):book?button("book","護照"+(g?.earned?" "+g.earned+"/3":"")):""}
  </div>`;
}

// Animation is a replay of the exact path the student has built. The same
// completion action works instantly when reduced motion is on.
async function deliver(root,g){
  const bot=root.querySelector("[data-bot-art]");
  if(!bot?.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const frames=g.path.map(i=>({transform:`translate(${46+81*(i%grid.cols)}px, ${11+81*Math.floor(i/grid.cols)}px)`}));
  const animation=bot.animate(frames,{duration:250*g.moves.length,easing:"linear"});
  await animation.finished.catch(()=>{});
}
export function renderFair(root,{grade,mode,shared,getGame,rememberGame}){
  let g=getGame(grade);
  let pane=mode==="mission"?"mission":mode==="book"||g?.phase==="done"?"book":"play";
  let swap="",selected=grade,topic="",fromList=false,busy=false,previous="book";
  let sourcePane="",job="",elective="";
  const dialog=root.closest("dialog");
  root.innerHTML=pieces()+`<div class="cf-screen"></div>
    <div class="cf-foot"><span>只限本分頁。重新載入就會清除進度同印章。</span>
      ${shared?'<button type="button" data-finish-shared>清除並交機</button>':""}</div>
    <div class="cf-sr" role="status" data-cf-live aria-atomic="true"></div>`;
  const body=root.querySelector(".cf-screen");
  const status=root.querySelector("[data-cf-live]");
  const save=()=>rememberGame(g);
  function startMission(){
    if(!g)g={...newGame(grade),onlyMission:true};
    g.mission??=newMission(grade);
    g.inMission=true;
    selected=grade;
    pane="mission";
    save();
  }
  if(pane==="mission")startMission();
  else if(pane==="play"||g){
    g??=newGame(grade);
    if(pane==="play"){g.onlyMission=false;g.inMission=false;}
    save();
  }
  function screen(){
    if(pane==="mission")return missionScreen(g.mission);
    if(pane==="redeal")return confirmNew();
    if(pane==="career")return careerCard(job);
    if(pane==="sample")return exampleScreen(job,elective);
    if(pane==="read")return information(job,false,true);
    if(pane==="subject")return information(topic,fromList);
    if(pane==="catalogue")return catalogue();
    if(pane==="book")return passport(grade,getGame,selected);
    if(pane==="map")return `<div class="cf-map">
      ${headline(stories[grade]+" · 冒險地圖")}${journey(g,grade)}
      <div class="cf-actions">${mainButton(g?.phase==="done"?"book":"play",g?.phase==="done"?"打開護照":g?goOn(g):firstSteps[grade])}
      ${invitation(g,grade)}${g&&!g.onlyMission?replayButton():""}</div></div>`;
    if(pane==="restart")return `<div class="cf-review">${headline("再玩一次"+years[grade]+"？")}
      <p>會換走主線嘅選擇同活動紀錄。已蓋嘅章、隨機任務同其他年級嘅進度會保留。</p>
      <div class="cf-actions">${mainButton(previous,"保留進度")}${button("again","確認重玩")}</div></div>`;
    if(g.phase==="stamp")return award(g);
    if(g.phase==="reflect")return reflection(g);
    return challenge(g,swap,"");
  }

  function draw(source=null,message="",destination=null,pin=false){
    const y=dialog.scrollTop;
    const bar=["mission","redeal"].includes(pane)?missionBar(years[grade]):
      ["career","sample","read"].includes(pane)?`<div class="cf-toolbar">${button("back","← 返回活動")}<b>工作與選科</b></div>`:tourBar(g,grade,pane);
    body.innerHTML=bar+screen();
    if(message)body.querySelector("[data-cf-feedback]").textContent=message;
    const label=body.querySelector("[data-cf-title]");
    const find=(key,value)=>body.querySelector(`button[data-cf="${key}"][data-value="${value}"]`);
    const target=destination?find(...destination):source&&find(source.dataset.cf,source.dataset.value);
    if(source||destination){
      const feedback=body.querySelector("[data-cf-feedback]");
      status.textContent=(feedback?.textContent||"")+(body.querySelector("[data-cf-detail]")?.textContent||"");
      dialog.scrollTop=y;
      const submit=body.querySelector("[data-cf=stamp]:enabled,[data-cf=finish]:enabled");
      const next=target&&!target.disabled?target:submit??body.querySelector("[data-cf=move]:enabled,.cf-panel button:enabled")??label;
      next.focus({preventScroll:true});
      const bounds=dialog.getBoundingClientRect();
      const top=Math.max(bounds.top,dialog.querySelector(".dialog-head").getBoundingClientRect().bottom);
      const box=next.getBoundingClientRect();
      if(pin)return;
      if(box.top<top||box.bottom>bounds.bottom)
        next.scrollIntoView({block:"nearest",behavior:"instant"});
      // At large text sizes bring the result into view only if the selected
      // control can stay onscreen. Keep the map steady while plotting moves.
      const action=source?.dataset.cf;
      // On a short phone keep the movable object and the active controls
      // visible together, even if keyboard navigation scrolled down first.
      const scene=action==="walk"?body.querySelector(".cf-maze"):
        ["move","piece","shift"].includes(action)?body.querySelector(".cf-picture"):null;
      if(scene&&next!==submit){
        const edge=scene.getBoundingClientRect().top;
        const gap=top+4-edge;
        if(gap>0&&next.getBoundingClientRect().bottom+gap<bounds.bottom-4)
          dialog.scrollBy({top:-gap,behavior:"instant"});
      }
      if(feedback&&!["change","piece","shift","restore","walk"].includes(action)&&(action!=="move"||message||next===submit)){
        const bottom=feedback.getBoundingClientRect().bottom;
        const shift=bottom-bounds.bottom+12;
        if(shift>0&&next.getBoundingClientRect().top-shift>=top+6)
          dialog.scrollBy({top:shift,behavior:"instant"});
      }
      // Avoid leaving a narrow strip of the toolbar under the sticky header
      // after the automatic adjustment. Never intercept the pupil's own scroll.
      const toolbar=body.querySelector(".cf-toolbar button")?.getBoundingClientRect();
      if(toolbar&&toolbar.top<top&&toolbar.bottom>bounds.top){
        const hide=toolbar.bottom-bounds.top+4;
        if(next.getBoundingClientRect().top-hide>top+4)
          dialog.scrollBy({top:hide,behavior:"instant"});
      }
    }else{
      status.textContent="";
      label.focus({preventScroll:true});
      dialog.scrollTop=0;
    }
  }

  const activePoster=()=>pane==="play"&&grade===1&&g.phase==="play"&&!g.log.length?g:null;
  bindPoster(root,activePoster,message=>{
    body.querySelector("[data-cf-feedback]").textContent=message;
    body.querySelector("[data-cf=restore]").disabled=false;
    status.textContent=message;
  });
  root.addEventListener("keydown",event=>{
    if(busy||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!body.contains(event.target))return;
    const direction={ArrowLeft:"left",ArrowUp:"up",ArrowDown:"down",ArrowRight:"right"}[event.key];
    if(!direction)return;
    const action=pane==="mission"&&grade===1?"walk":
      pane==="play"&&grade===1&&g.phase==="play"&&g.log.length===2?"move":
      activePoster()?.editing&&event.target.matches("[data-cf=piece],[data-cf=shift]")?"shift":"";
    const hit=action&&body.querySelector(`[data-cf="${action}"][data-value="${direction}"]:enabled`);
    if(hit){event.preventDefault();hit.click();}
  });

  function playMission(trigger,pin){
    const {cf:key,value}=trigger.dataset;
    const m=g.mission;
    if(grade===3&&(key==="street"||key==="repeat")){
      if(key==="street")m.role="";
      else m.projects[m.role]=[];
      delete m.end;
      return draw();
    }
    if(key==="draw"||key==="repeat"){
      g.mission=key==="repeat"?repeatMission(m):newMission(grade,m);
      pane="mission";
      return draw();
    }
    if(m.end)return;
    if(key==="redeal"){pane="redeal";return draw();}
    if(key==="finish"){
      const result=[null,huntResult,shopResult,workResult][grade](m);
      if(!result)return;
      m.end=result;
      g.latest=result;
      return draw();
    }
    if(grade===1)return draw(trigger,walk(m,value),null,pin);
    if(grade===2){
      const actions={tag:"price",buy:"buy",refund:"return",openShop:"open",sell:"sell",customer:"next"};
      trade(m,actions[key],Number(value));
      if(key==="openShop"||key==="customer")return draw();
      const t=till(m);
      let destination=null;
      if(key==="sell"&&!t.canSell)destination=t.left&&t.space?["buy","1"]:[m.turn===2?"finish":"customer",""];
      if(key==="refund"&&!t.stock)destination=["buy","1"];
      if(key==="buy"&&t.space<Number(value))destination=["tag",m.price];
      return draw(trigger,"",destination);
    }
    const before=m.role;
    work(m,key,["add","remove"].includes(key)?Number(value):value);
    if(key==="visit")return draw();
    if(key==="leave")return draw(null,"",["visit",before]);
    return draw(trigger);
  }
  root.addEventListener("click",async event=>{
    // The map mirrors the labelled buttons. Keep a single keyboard stop per
    // choice and let taps on an illustrated stall use the same action.
    const pin=event.target.closest("[data-cf-pin]");
    const trigger=pin?body.querySelector(`button[data-cf="${pin.dataset.cfPin}"][data-value="${pin.dataset.value}"]`):
      event.target.closest("button[data-cf]");
    if(!trigger||trigger.disabled||busy||!root.isConnected)return;
    const {cf:key,value}=trigger.dataset;
    const n=Number(value);
    if(key==="mission"){
      startMission();
    }else if(key==="connect"){
      sourcePane=pane;job=value;elective=job;pane="career";
    }else if(key==="sample"||key==="career"||key==="read"){
      pane=key;
    }else if(key==="elective"){
      elective=value;return draw(trigger);
    }else if(key==="back"){
      pane=sourcePane;return draw(null,"",["connect",job]);
    }else if(key==="play"){
      g??=newGame(grade);g.onlyMission=false;g.inMission=false;save();selected=grade;
      pane=g.phase==="done"?"book":"play";
    }else if(key==="shelf"){
      selected=n;return draw(trigger);
    }else if(key==="subject"){
      fromList=pane==="catalogue";pane="subject";topic=value;
    }else if(key==="book"||key==="map"||key==="catalogue"||key==="restart"){
      if(key==="catalogue"&&pane==="subject"&&fromList){
        pane=key;return draw(null,"",["subject",topic]);
      }
      if(key==="restart")previous=pane;
      pane=key;
    }else if(pane==="mission"||pane==="redeal"){
      return playMission(trigger,Boolean(pin));
    }else if(key==="again"){
      g={...newGame(grade,g.earned),mission:g.mission,latest:g.latest};save();swap="";selected=grade;pane="play";
    }else if(key==="rethink"){
      g.phase="reflect";g.inMission=false;pane="play";
    }else if(key==="next"){
      advance(g);
    }else if(key==="retry"){
      retry(g);
    }else if(key==="reflect"){
      reflect(g,n);selected=grade;pane="book";
    }else if(key==="stamp"){
      if(!ready(g))return;
      if(grade===1&&g.log.length===2){
        busy=true;
        try{await deliver(root,g);}finally{busy=false;}
        if(!root.isConnected||!dialog.open)return;
      }
      if(!stamp(g))return;
      swap="";
    }else{
      if(pane!=="play"||g.phase!=="play")return;
      let message="",destination;
      if(key==="motif"&&Object.hasOwn(motifs,value))g.motif=value;
      else if(key==="headline")g.headline=n;
      else if(key==="layout"||key==="restore"){
        setLayout(g,key==="layout"?value==="art":g.center);
        if(key==="restore")destination=["layout",g.center?"art":"text"];
      }else if(key==="piece")g.editing=g.editing===value?"":value;
      else if(key==="shift")message=shiftPart(g,value);
      else if(key==="place"&&Object.hasOwn(places,value)){
        if(value!==g.place)g.extra="";
        g.place=value;
      }
      else if(key==="extra"&&Object.hasOwn(extras,value))g.extra=value;
      else if(key==="move")message=program(g,value);
      else if((key==="price"||key==="newPrice")&&prices.includes(n))g[key]=n;
      else if(key==="sales"&&sales.includes(n))g.sales=n;
      else if(key==="queue"||key==="newQueue"||key==="branch")g[key]=value;
      else if(key==="helpers"||key==="newHelpers")g[key]=n;
      else if(key==="event"){
        if(g.ids.length===3&&!g.ids.includes(value))message="已經揀咗三個，先按一個已揀嘅活動取消，再揀新活動。";
        pickEvent(g,value);
      }else if(key==="slot"){
        const [id,t]=value.split("-");
        if(g.ids.includes(id)&&eventSlots(g,id).includes(t))g.blocks[id]=t;
        swap="";
      }else if(key==="change")swap=value===swap?"":value;
      else if(key==="swap"){
        const [id,replacement]=value.split("-");
        swapEvent(g,id,replacement);swap="";
        destination=["change",replacement];
      }
      return draw(trigger,message,destination,Boolean(pin));
    }
    draw();
  });
  draw();
}
