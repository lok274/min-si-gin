import {readingControl} from "./reading-tools.js";

// Each example is a self-contained sequence. It never uses the live form,
// clicks a control, or copies a student's subjects, grades or answers.
const activity={
  title:"試一個科目活動",
  steps:[
    ["揀一樣有興趣的事","在「探索科目」按「畫畫及設計」，或在搜尋欄打「畫畫」。","[data-j-topic='畫畫及設計'], #jr-query"],
    ["看看「試一試」","照卡上的小任務做一次。想了解這科平日學甚麼，可展開「我適合讀這科嗎？」。","[data-j-subject] details > summary"],
    ["想想哪一步最好玩","試講一句「我最鍾意＿＿，因為＿＿」。再按「再試一個活動」比較一下。","[data-j-again]"]
  ],
  demo:[
    ["阿晴喜歡畫畫","畫畫及設計","她揀了這個興趣，在結果找到「視覺藝術」。"],
    ["試做海報","同一個跑手，兩個位置","她畫兩張校運會海報，一張把跑手放中間，另一張放左邊，請同學說出第一眼看到甚麼。"],
    ["說出自己的發現","「跑手移到左邊，大家就先睇到日期！」","阿晴發現自己鍾意安排畫面。下次她想試試為故事畫分鏡。"]
  ],
  terms:[
    ["試一試","做個小任務，睇吓自己鍾唔鍾意。唔使交功課，亦唔計分。"],
    ["學習領域","將有關連嘅科目放埋一組，例如音樂同視覺藝術都屬於藝術教育。"]
  ]
};
const pair={
  title:"對照兩個科目活動",
  steps:[
    ["搵第一科","在「探索科目」搜尋「做實驗」，或輸入科目名稱。","#jr-query"],
    ["加入兩科","在第一張科目卡按「加入對照」，再揀另一科。改搜尋詞會保留第一科。","[data-pair-id][aria-pressed=false]"],
    ["比較做法","在「活動對照」看看兩個任務，揀一科繼續了解。想改選，可按「換走」其中一科。","[data-j-pair] h3"]
  ],
  demo:[
    ["小文想做實驗","生物　1 / 2","她在生物卡按「加入對照」，打算比較樹蔭下和空地上的植物。"],
    ["再揀一科","生物、化學　2 / 2","她搜尋「化學」，再按「加入對照」。化學活動是比較兩件鐵製品的鏽跡。"],
    ["揀想追查的問題","「點解有油漆嗰邊冇乜鏽？」","她想研究金屬為何生鏽，展開「分開看每科的升學方向」，再按「了解化學」。"]
  ],
  terms:[
    ["活動對照","將兩個活動放埋一齊睇，諗吓想再做邊種。唔會改動首選或後備。"],
    ["探索方向","可以繼續了解嘅學科或工作。你仲可以試其他方向。"]
  ]
};
const plan={
  title:"排首選和後備",
  steps:[
    ["揀首選","在「探索科目」找到想讀的科目，逐科按「加入首選」。","[data-j-add][data-j-plan='0'][aria-pressed=false]"],
    ["核對學校選科欄","按「比較組合」，照學校的選科表填欄。同欄時先問清楚有沒有其他時段，才改欄或換科。","[data-j-combination='0'] [data-j-block]"],
    ["再排一個可接受的組合","按「排後備」再選科。在「比較組合」查看兩邊保留了甚麼科目，帶着問題問老師。","[data-plan-guide='2']"]
  ],
  demo:[
    ["小澄的首選","生物、化學","她在兩張科目卡按「加入首選」，再到「比較組合」。"],
    ["發現撞欄","生物第 2 欄　化學第 2 欄","兩科同一時間上堂。這份虛構選科表顯示生物還有第 3 欄，化學只有第 2 欄。"],
    ["改一欄，保留兩科","生物第 3 欄　化學第 2 欄","時段分開了。她再試排後備，並向學校核對實際開科及學額。"]
  ],
  terms:[
    ["首選、後備","首選係最想讀嘅組合。萬一派唔到，可以考慮第二個組合，叫做後備。"],
    ["撞欄","兩科排喺同一節上堂，可能只可以揀一科。要用自己學校嘅選科表核對。"],
    ["M1、M2","數學延伸部分。M1 係微積分與統計，M2 係代數與微積分，最多揀一個。"]
  ]
};
const school={
  title:"核對校本選科表",
  steps:[
    ["找學校通告","先核對學年及選科數目，按通告設定最少和最多選修科數。",".jr-grid-editor select"],
    ["逐科對照","在「快速找欄次」搜尋科目，勾選校方列出的所有可選欄次。不要猜測未公布的時段。","[data-grid-query]"],
    ["再看組合","確認開科和欄次後，按「套用並安排欄次」。看看首選和後備有沒有撞欄。",".jr-apply button"]
  ],
  demo:[
    ["小澄查看示例通告","最少 2 科　最多 3 科","她先把選修科數目填入表格。這些只是虛構的示範數字。"],
    ["核對各科欄次","生物第 2、3 欄　化學第 2 欄","她在生物一行勾選兩欄，在化學一行只勾選第 2 欄。"],
    ["套用並安排欄次","生物第 3 欄　化學第 2 欄","兩科可分開上堂。小澄還要問學校有多少學額。"]
  ],
  terms:[["校本選科表","你學校列出嘅科目同上堂時段。每間學校可以唔同。"],["草稿","改咗但未套用嘅選科表。套用之後先會用新表排欄。"]]
};
const guides={
  role:{
    title:"由興趣搵職業",
    steps:[
      ["試講你鍾意做甚麼","在「搜尋職業名稱」打「我想幫人」或「我鍾意動物」。已有目標也可直接打職業名稱。","#occupation-query"],
      ["揀一份工作","打開「選擇職業」，揀一個感興趣的例子。沒有結果時可試較短的字詞。","#occupation-role"],
      ["看看日常任務","看看這份工作每日做甚麼。想知道要讀甚麼，可按「配對相關課程」。","[data-occ-match]"]
    ],
    demo:[
      ["阿言想照顧動物","我鍾意動物","他輸入這句話，找到與動物照顧有關的職業。"],
      ["揀一個職業","獸醫","他想知道除了照顧動物，獸醫還要怎樣向主人解釋病情。"],
      ["看看入行準備","配對相關課程","他記下要核對的問題：「讀完呢個課程，可唔可以申請註冊？」再查看相關院校及專業機構的要求。"]
    ],
    terms:[["入行準備","做呢份工之前要學嘅技能、要讀嘅課程或者要攞嘅資格。"],["註冊","有啲工要符合專業機構嘅要求，獲准登記先做得。讀完有關課程都要再核對。"]]
  },
  match:{
    title:"按興趣探索課程",
    steps:[
      ["從一個興趣開始","在「感興趣的活動」勾選一項，例如「教學與助人」。可以多選。","input[name=areas]"],
      ["按需要加條件","想縮小範圍，可填職業目標。未有目標就留空，直接按「探索合適課程」。","[data-guide-submit]"],
      ["看看配對原因","先看課程卡列出的興趣或強項，再按「詳情」核對課程內容和學年。","[data-guide-course]"]
    ],
    demo:[
      ["阿欣愛幫同學溫習","教學與助人","她勾選這項興趣，暫時留空職業目標。"],
      ["探索合適課程","興趣 · 教學與助人","她看見教育及社會服務方向的建議，留意每張卡上的配對原因。"],
      ["試一個小任務","設計五分鐘教學","她試向同學解釋一道數學題，發現自己喜歡用圖解說。之後再按「詳情」看看課程會學甚麼。"]
    ],
    terms:[["強項","你做得比較順手嘅事，例如解釋、分析或者製作。"],["配對原因","話你知點解會見到呢個建議。實際入學資格要另外核對。"]]
  },
  catalogue:{
    title:"搵課程練面試",
    steps:[
      ["輸入一個關鍵字","在「搜尋課程」試打「護理」或課程編號。未有方向，可按「瀏覽全部課程」。","#catalog-search"],
      ["認清課程和學年","看看院校、編號和學年。展開「詳情、出路及教師同題」可先看課程詳情。","#catalog-results .tile-more summary"],
      ["揀練習長度","想先練兩題可按「5 分鐘短練」。有充足時間才揀「完整面試」。","#catalog-results [data-quick]"]
    ],
    demo:[
      ["阿鋒想學寫程式","VTC 軟件工程","他把機構和學科一起輸入搜尋欄。"],
      ["確認課程","IT114105 · 軟件工程高級文憑","他對照課程編號和報讀學年，展開詳情，先看題庫。"],
      ["試練兩題","5 分鐘短練","他核對課程名稱及作答語言，再按「開始短練」。"]
    ],
    terms:[["學年","課程所屬嘅入學年度，例如 2027/28。唔同學年嘅要求可能會變。"],["課程編號","院校用嚟分辨課程嘅代號。兩個課程個名好似，可以再核對編號同院校。"]]
  },
  dse:{
    title:"用預計成績配對課程",
    steps:[
      ["先填一科","例如在「中國語文」揀預計等級。未知的科目留空。填選修科時記得同時揀科目和等級。","#dse-zh"],
      ["看看初步結果","按「先看初步結果」或「配對課程」。想找指定課程，可在結果區輸入關鍵字。","[data-dse-check]"],
      ["分清欠成績和待核實","有「補填」按鈕可回去填成績。若要向院校核實，展開「查看完整要求及來源」。",".dse-details summary"]
    ],
    demo:[
      ["阿琳只知道中文成績","中國語文　4 級","其他先留空，她按「先看初步結果」，再搜尋「VTC 軟件工程」。"],
      ["補一科成績","英國語文　3 級","看到「尚欠成績」，她按「補填英文成績」，揀 3 級，再按「更新並返回課程」。"],
      ["回到原課程","還要核對其他科目","搜尋詞仍然保留。她展開完整要求，記下還欠哪些成績。試算不能預測取錄。"]
    ],
    terms:[["預計成績","估計自己有機會考到嘅等級。未有把握就留空，唔好當成零分。"],["尚欠成績","仲有資料未填，暫時核對唔到部分要求。"],["須向院校核實","有要求要再查院校公布。即使填齊成績，都未必判斷得到。"]]
  },
  practice:{
    title:"開始 5 分鐘短練",
    steps:[
      ["核對課程","看看課程名稱和學年。想改選，可在「課程與學年」揀另一項。","#lesson-form [name=course]"],
      ["按需要改設定","可改主題、語言和作答時間。想慢慢想，選「自行計時」。","#lesson-form [name=topic]"],
      ["開始答兩題","按「開始短練」，答第一題和追問。答完看回饋，揀一點試改。","[data-launch]"]
    ],
    demo:[
      ["阿琪想練自我介紹","自我介紹 · 廣東話 · 自行計時","她核對課程，改好設定後按「開始短練」。"],
      ["先答題，再補充","「我鍾意幫同學整筆記。」","她在追問補充一次整理筆記的經歷，解釋自己做過甚麼。"],
      ["看回顧，再說一次","「我將實驗步驟畫成流程圖，方便大家核對。」","重答時，她補上一個聽得明、看得見的例子。"]
    ],
    terms:[["追問","答完第一題，面試官再問多一條，等你講多啲細節。"],["自行計時","你可以按自己步速練習。五分鐘係建議用時。"]]
  },
  interview:{
    title:"答一道面試題",
    steps:[
      ["先聽清楚問題","可按「朗讀題目」。想問清楚，可展開「需要幫忙？」再按「解釋題目」。",".question-tools summary"],
      ["用自己舒服的方式回答","可按「打字」先寫一句，再補一個例子。揀錄音時，錄完可先回聽。","[data-mode=type]"],
      ["檢查再確認","有引用材料可標記資料。準備好才按「確認回答」。按鈕未能使用時，先檢查有沒有填寫答案。","[data-action=submit]"]
    ],
    demo:[
      ["看看模擬題目","你怎樣解決小組合作的困難？","小健揀「打字」，先想起一次同學重複做了同一部分的經歷。"],
      ["寫下做法","「我開咗一張分工表，每人揀一項工作。」","他再補充結果：「大家知道邊個做緊咩，冇再重複做。」"],
      ["確認再聽追問","「如果有人趕唔切，你會點做？」","他按「確認回答」，再想下一步怎樣協調。你的題目和追問可能不同。"]
    ],
    terms:[["引用材料","用題目提供嘅資料去支持自己嘅講法，例如講出一個數字，再解釋佢有咩意思。"],["重答","再試一次，集中改一點，例如補一件自己做過嘅事。"]]
  }
};

export function studentGuideFor(kind,grade,section){
  if(grade===6&&kind==="catalogue")return {...guides.catalogue,steps:[
    guides.catalogue.steps[0],
    ["認清課程和學年","核對院校、編號和學年。「面試題庫」可以預覽模擬題目。","#catalog-results [data-library]"],
    ["揀練習長度","短練集中一個主題，完整面試包括報到。兩者都可選「連環追問」。","#catalog-results [data-quick]"]
  ]};
  if(grade===6&&kind==="practice")return {...guides.practice,
    steps:[
      guides.practice.steps[0],guides.practice.steps[1],
      ["試答追問","一般短練有兩題。想練多一次追問，可勾選「連環追問」，再按「開始短練」。","[data-chain]"]
    ],
    demo:[
      ["阿琪想練報讀動機","報讀動機 · 廣東話 · 連環追問","她先說想學護理溝通，再在追問中補充自己探訪長者的經歷。"],
      ["再追問一次","「後來有兩位長者能夠自己完成。」","面試官問她可以怎樣核實。她說會向當天的社工查問。"],
      ["揀一點重答","「我負責用圖卡解釋活動步驟。」","她揀「個人行動」，把這句放進主答，再看兩次對照。"]
    ],
    terms:[["連環追問","主答後最多追問兩次。打字可以觸發不同問題，錄音只供自己回聽。"],guides.practice.terms[1]]
  };
  if(kind!=="junior")return Object.hasOwn(guides,kind)?guides[kind]:null;
  if(section==="school")return school;
  if(section==="compare")return {...plan,steps:[
    ["核對首選","看看首選組合。未揀科目時，先回「探索科目」加入首選。","[data-j-combination='0'] h4"],
    ...plan.steps.slice(1)
  ]};
  const selected=grade===1?activity:grade===2?pair:{...plan,steps:[
    plan.steps[0],
    [...plan.steps[1].slice(0,2),"[data-j-step=compare]"],
    ["揀後備","回到「探索科目」，按「加入後備」。再到「比較組合」核對兩邊的欄次。","[data-j-add][data-j-plan='1'][aria-pressed=false]"]
  ]};
  if(section==="intro")return {...selected,steps:[
    ["先開「探索科目」","選好自己的年級，再按「探索科目」。","[data-j-step=pick]"],
    ...selected.steps
  ]};
  return selected;
}

function currentGuide(kind,grade,root){
  if(kind!=="junior")return studentGuideFor(kind,grade);
  const section=root.querySelector("[data-j-step][aria-current]")?.dataset.jStep;
  // The junior tool has its own year selector, even without a home grade.
  const local=Number(root.querySelector("[data-j-grade][aria-pressed=true]")?.dataset.jGrade);
  const level=local||(root.querySelector("[data-j-topics]")?1:root.querySelector("[data-j-pair]")?2:section==="pick"?3:grade);
  return studentGuideFor(kind,level,section);
}

// A separate modal isolates all sample interactions from the planner and the
// interview. The only operation on the live page is an optional focus jump.
export function openStudentGuide(kind,{grade,trigger,root}){
  if(!root?.isConnected||document.querySelector("dialog[data-student-guide][open]"))return;
  const guide=currentGuide(kind,grade,root);
  if(!guide)return;
  const dialog=document.createElement("dialog");
  dialog.dataset.studentGuide=kind;
  dialog.setAttribute("aria-labelledby","student-guide-title");
  dialog.innerHTML=`
    <header>
      <h2 id="student-guide-title" data-guide-title></h2>
      ${readingControl()}
      <button type="button" data-guide-close aria-label="關閉操作指引">關閉</button>
    </header>
    <div class="sg-modes" role="group" aria-label="選擇指引方式">
      <button type="button" data-guide-mode="steps" autofocus>教我點做</button>
      <button type="button" data-guide-mode="demo">示範一次</button>
      <button type="button" data-guide-mode="terms">我睇唔明</button>
    </div>
    <section data-guide-body tabindex="-1"></section>
    <div class="sg-pages">
      <button type="button" data-guide-back>上一步</button>
      <button type="button" data-guide-next>下一步</button>
      <button type="button" data-guide-repeat>再看一次</button>
    </div>
    <button type="button" data-guide-try>我想自己試</button>`;
  const find=selector=>dialog.querySelector(selector);
  find("[data-guide-title]").textContent=guide.title;
  const body=find("[data-guide-body]");
  const entry=trigger||document.activeElement;
  let mode="steps",page=0;

  function target(){
    const selector=guide.steps[page][2];
    return [...root.querySelectorAll(selector)].find(el=>el.getClientRects().length&&
      !el.matches(":disabled")&&!el.closest("[hidden]"));
  }
  function item(parent,tag,text){
    const el=document.createElement(tag);
    el.textContent=text;
    parent.append(el);
    return el;
  }
  function draw(){
    const list=guide[mode];
    const demo=mode==="demo",terms=mode==="terms";
    const last=page===list.length-1;
    for(const button of dialog.querySelectorAll("[data-guide-mode]")){
      button.setAttribute("aria-pressed",String(button.dataset.guideMode===mode));
    }
    body.replaceChildren();
    if(terms){
      item(body,"h3","用廣東話講清楚");
      const glossary=item(body,"dl","");
      for(const [term,meaning] of list){
        item(glossary,"dt",term);
        item(glossary,"dd",meaning);
      }
    }else{
      const [title,description,detail]=list[page];
      const status=item(body,"div",(demo?"虛構示範":"操作指引")+" · 第 "+(page+1)+" / "+list.length+" 步");
      status.className="sg-progress";
      item(body,"h3",title);
      if(demo){
        item(body,"strong",description);
        item(body,"p",detail);
        item(body,"small","只供示範，不會改動你的資料。");
      }else{
        item(body,"p",description);
        const control=target();
        if(control){
          const jump=item(body,"button","帶我到這一步 →");
          jump.type="button";
          jump.dataset.guideFocus="";
        }else{
          item(body,"small","這個位置暫時未能使用，可先完成前面的操作。");
        }
      }
    }
    find("[data-guide-back]").hidden=terms||page===0;
    find("[data-guide-next]").hidden=terms||last;
    find("[data-guide-repeat]").hidden=terms||!last;
    find(".sg-pages").hidden=terms;
    if(dialog.open){
      body.focus({preventScroll:true});
      dialog.scrollTop=0;
      if(body.getBoundingClientRect().top>dialog.getBoundingClientRect().bottom-80){
        body.scrollIntoView({block:"start",behavior:"instant"});
      }
    }
  }
  function finish(destination){
    dialog.close();
    dialog.remove();
    const node=destination?.isConnected?destination:entry;
    if(!node?.isConnected)return;
    if(destination&&!node.matches("button,input,select,textarea,summary,[tabindex]")){
      node.tabIndex=-1;
      node.addEventListener("blur",()=>node.removeAttribute("tabindex"),{once:true});
    }
    node.focus({preventScroll:true});
    if(destination)node.scrollIntoView({block:"center",behavior:"instant"});
  }
  dialog.onclick=event=>{
    event.stopPropagation();
    const button=event.target.closest("button");
    if(!button)return;
    const d=button.dataset;
    if(d.largeText!==undefined)return;
    if(d.guideClose!==undefined||d.guideTry!==undefined)return finish();
    if(d.guideFocus!==undefined)return finish(target());
    if(d.guideMode){mode=d.guideMode;page=0;}
    else if(d.guideNext!==undefined)page++;
    else if(d.guideBack!==undefined)page--;
    else if(d.guideRepeat!==undefined)page=0;
    draw();
  };
  dialog.oncancel=event=>{event.preventDefault();finish();};
  dialog.onclose=()=>dialog.remove();
  dialog.onkeydown=event=>{
    event.stopPropagation();
    if(event.key!=="Tab")return;
    const first=find("[data-large-text]"),last=find("[data-guide-try]");
    if(event.target===(event.shiftKey?first:last)){
      event.preventDefault();
      (event.shiftKey?last:first).focus();
    }
  };
  draw();
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
