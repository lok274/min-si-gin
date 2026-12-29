// Coordinates are in the SVG viewBox, independent of zoom and CSS size.
import {directions} from "./fair-game.js";

export const paper={left:78,right:402,top:28,bottom:239};
export function posterParts(g){
  if(g.positions)return g.positions;
  return g.center
    ? {art:{x:240,y:108,w:128,h:128},text:{x:240,y:202,w:142,h:48}}
    : {art:{x:240,y:168,w:96,h:96},text:{x:240,y:74,w:184,h:62}};
}
export function setLayout(g,big){
  g.center=big;
  delete g.positions;
  delete g.editing;
}
export const partName=id=>id==="art"?"圖案":"標題";
export const available=(g,id)=>id==="art"?Boolean(g.motif):id==="text"&&g.headline!==null;

export function placePart(g,id,x,y){
  if(!available(g,id)||![x,y].every(Number.isFinite))return false;
  const parts=posterParts(g);
  const p=parts[id],other=parts[id==="art"?"text":"art"];
  // Reserve space for the other sticker even before it is picked. A newly
  // chosen headline can never obscure the picture the pupil just moved.
  const minX=paper.left+p.w/2,maxX=paper.right-p.w/2;
  const minY=paper.top+p.h/2,maxY=paper.bottom-p.h/2;
  const dx=(p.w+other.w)/2+4,dy=(p.h+other.h)/2+4;
  x=Math.max(minX,Math.min(maxX,Math.round(x)));
  y=Math.max(minY,Math.min(maxY,Math.round(y)));
  const options=[[x,y],[other.x-dx,y],[other.x+dx,y],[x,other.y-dy],[x,other.y+dy]];
  const distance=([i,j])=>(i-x)**2+(j-y)**2;
  const best=options.filter(([i,j])=>i>=minX&&i<=maxX&&j>=minY&&j<=maxY&&
    (Math.abs(i-other.x)>=dx||Math.abs(j-other.y)>=dy)).sort((a,b)=>distance(a)-distance(b))[0];
  if(!best||(p.x===best[0]&&p.y===best[1]))return false;
  g.positions={...parts,[id]:{...p,x:best[0],y:best[1]}};
  return true;
}
export function shiftPart(g,key){
  if(!Object.hasOwn(directions,key)||!available(g,g.editing))return "";
  const {x,y}=posterParts(g)[g.editing];
  const [dx,dy,label]=directions[key];
  if(!placePart(g,g.editing,x+dx*16,y+dy*16))return "呢邊冇位喇。可以先移開另一件，或者試另一個方向。";
  return partName(g.editing)+"向"+label+"移咗。"+locationText(g,g.editing);
}
function locationText(g,id){
  const {x,y}=posterParts(g)[id];
  const offset=(value,a,b)=>Math.round(100*(value-a)/(b-a))+"%";
  return `中心由左起 ${offset(x,paper.left,paper.right)}，由上起 ${offset(y,paper.top,paper.bottom)}。`;
}

const translate=p=>`translate(${p.x} ${p.y})`;
export function posterSticker(g,id,contents){
  const p=posterParts(g)[id];
  return `<g transform="${translate(p)}" ${available(g,id)?`data-cf-drag="${id}"`:""}>
    <rect x="${-p.w/2}" y="${-p.h/2}" width="${p.w}" height="${p.h}" rx="10" fill="transparent"
      stroke="${g.editing===id?"#17695b":"none"}" stroke-dasharray="7 6" stroke-width="3"/>
    ${contents}</g>`;
}

// Keep the captured pointer on the same SVG node for the entire gesture.
// A cancelled gesture restores the prior position, including an untouched layout.
export function bindPoster(root,current,report){
  let drag;
  function point(svg,event){
    const matrix=svg.getScreenCTM();
    if(matrix)return new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
  }
  root.addEventListener("pointerdown",event=>{
    const g=current(),target=event.target.closest("[data-cf-drag]");
    if(!g||!target||drag||event.button!==0||!event.isPrimary)return;
    const id=target.dataset.cfDrag,svg=target.ownerSVGElement;
    const start=point(svg,event);
    if(!start)return;
    const {x,y}=posterParts(g)[id];
    target.setPointerCapture(event.pointerId);
    drag={g,target,svg,id,pointer:event.pointerId,before:g.positions,dx:x-start.x,dy:y-start.y};
  });
  function move(event){
    if(!drag||event.pointerId!==drag.pointer)return;
    const {g,target,svg,id,dx,dy}=drag;
    const pos=point(svg,event);
    if(pos&&placePart(g,id,pos.x+dx,pos.y+dy))target.setAttribute("transform",translate(posterParts(g)[id]));
  }
  root.addEventListener("pointermove",move);
  function end(event){
    if(!drag||event.pointerId!==drag.pointer)return;
    const {g,target,id,before}=drag;
    if(event.type==="pointerup")move(event);
    else{
      if(before)g.positions=before;
      else delete g.positions;
      target.setAttribute("transform",translate(posterParts(g)[id]));
    }
    drag=null;
    if(current()===g&&target.isConnected&&g.positions!==before)report(partName(id)+"放好喇！"+locationText(g,id));
  }
  for(const name of ["pointerup","pointercancel","lostpointercapture"])root.addEventListener(name,end);
}
