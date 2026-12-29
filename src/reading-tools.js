// Reading preferences belong to the open page. Resizing must never redraw a
// form, reset a timer, close a guide or write to storage on a shared device.
const large=()=>document.documentElement.classList.contains("reading-large");
export const readingControl=()=>`<button type="button" data-large-text aria-label="大字模式" aria-pressed="${large()}">大字</button>`;
export const returnControl=where=>`<button type="button" class="back small reading-return" data-reading-return="${where}" hidden>↑ 回到頂部</button>`;

function returnTarget(button){
  if(button.dataset.readingReturn==="catalogue"){
    return document.querySelector("#occupation")??document.querySelector("#catalog-search");
  }
  const dialog=button.closest("dialog");
  const search=[...dialog.querySelectorAll('input[type="search"]')].find(el=>!el.disabled&&el.getClientRects().length);
  return search??dialog.querySelector(".dialog-head [data-action=close]");
}

// Native single-line selects do not wrap. Show a second line only when the
// current choice would be truncated. The original accessible name is unchanged.
function displayChoice(select,measure){
  let caption=select.nextElementSibling;
  if(!caption?.matches(".reading-choice"))caption=null;
  const option=select.selectedOptions[0];
  const text=option?.label.trim()??"";
  let clipped=false;
  if(select.clientWidth&&option&&!option.disabled&&text.length>=4){
    const css=getComputedStyle(select);
    measure.font=css.font||[css.fontWeight,css.fontSize,css.fontFamily].join(" ");
    const space=select.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-22;
    clipped=measure.measureText(text).width>space;
  }
  if(!clipped){caption?.remove();return;}
  if(!caption){
    caption=document.createElement("span");
    caption.className="reading-choice";
    caption.setAttribute("aria-hidden","true");
    select.after(caption);
  }
  if(caption.textContent!==text)caption.textContent=text;
}

let measure;
export function layoutChoices(root){
  measure??=document.createElement("canvas").getContext("2d");
  if(!measure)return;
  for(const select of root.querySelectorAll("label > select:not([multiple]),.catalog-field > select"))displayChoice(select,measure);
}

export function setupReading(screen,dialog){
  const html=document.documentElement;
  let frame;
  function update(){
    frame=undefined;
    const root=dialog.open?dialog:screen;
    layoutChoices(root);
    const button=root.querySelector("[data-reading-return]");
    if(!button)return;
    const target=returnTarget(button);
    const container=dialog.open?dialog:screen.querySelector("#catalog-results");
    const available=dialog.open?dialog.clientHeight:innerHeight;
    if(!target||!container){if(!button.hidden)button.hidden=true;return;}
    const height=container.scrollHeight-(dialog.open?button.offsetHeight:0);
    const hide=height<=available*1.35;
    if(button.hidden!==hide)button.hidden=hide;
    const label=target.matches("input")?"↑ 返回搜尋":"↑ 回到頂部";
    if(button.textContent!==label)button.textContent=label;
  }
  function schedule(){
    frame??=requestAnimationFrame(update);
  }
  function resize(){
    const viewport=window.visualViewport;
    // Keep native pinch-zoom in charge when magnified.
    const height=viewport&&viewport.scale===1?Math.round(viewport.height):innerHeight;
    if(height<innerHeight-80)html.style.setProperty("--available-height",height+"px");
    else html.style.removeProperty("--available-height");
    html.classList.toggle("short-view",height<460);
    schedule();
  }
  document.addEventListener("click",event=>{
    const control=event.target.closest("[data-large-text],[data-reading-return]");
    if(!control)return;
    if(control.hasAttribute("data-large-text")){
      html.classList.toggle("reading-large");
      for(const button of document.querySelectorAll("[data-large-text]"))button.setAttribute("aria-pressed",String(large()));
      schedule();
      return;
    }
    const target=returnTarget(control);
    if(!target)return;
    if(target.matches("input"))target.scrollIntoView({block:"center",behavior:"instant"});
    else dialog.scrollTop=0;
    target.focus({preventScroll:true});
  },true);
  // Observe the two application roots once. Batch option rebuilds (some
  // selectors contain over a thousand courses) into one measurement per frame.
  const changed=new MutationObserver(records=>{
    if(records.some(r=>r.type==="attributes"||r.target.matches?.("select")||
        r.addedNodes[0]?.nodeType===1||r.removedNodes[0]?.nodeType===1))schedule();
  });
  const bounds=new ResizeObserver(schedule);
  for(const root of [dialog,screen]){
    changed.observe(root,{childList:true,subtree:true,attributeFilter:["open","hidden","selected"]});
    bounds.observe(root);
  }
  document.addEventListener("change",schedule);
  window.addEventListener("resize",resize);
  window.visualViewport?.addEventListener("resize",resize);
  resize();
  return ()=>{
    cancelAnimationFrame(frame);
    update();
  };
}
