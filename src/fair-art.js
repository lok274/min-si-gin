// Original vector pieces shared by the interactive boards, map and stamps.
// Every board also describes its changing values with real HTML.
import {grid,headlines,places,events,times,directions,stepTo} from "./fair-game.js";
import {posterSticker,posterParts} from "./fair-poster.js";

export const campusArt=new URL("./fair-campus.svg",import.meta.url).href;
const ink="#173f46", gold="#ffbe38", coral="#f57a55", mint="#43b79e", blue="#499ec3", paper="#fffbea";
const glyphs={
  poster:`<rect x="9" y="8" width="46" height="48" rx="6" fill="#fff6ce"/><path d="M18 19h28M32 19v21m-7 0h14" stroke="#127766" stroke-width="5"/>
    <path d="M17 49h30" stroke="${coral}" stroke-width="4"/>`,
  arrow:`<path d="M27 16h9v42h-9Z" fill="#cd894b"/><path d="M5 12h37V6l18 18-18 18v-7H5Z" fill="#ffd155"/><path d="M15 23h27m-6-6 6 6-6 6" stroke-width="4"/>`,
  stop:`<path fill="${coral}" d="M20 6h24l14 14v24L44 58H20L6 44V20Z"/><path d="M19 32h26" stroke="#fff8dc" stroke-width="8"/>`,
  pond:`<ellipse cx="31" cy="40" rx="28" ry="15" fill="#7ad5ed"/><path d="M15 36q5-4 10 0m9 10q5-4 10 0" stroke="#fff8e3"/>
    <path d="M20 24Q8 16 12 11q5-4 16 9 10-16 17-10 4 6-10 14l-7-2Z" fill="#fbe585"/><path d="m33 14-9 16" stroke-width="4"/>`,
  cash:`<rect x="4" y="11" width="47" height="31" rx="4" fill="#6fc9a1"/><path d="M10 21v11m34-11v11"/><circle cx="27" cy="26" r="9" fill="#fff8cf"/>
    <circle cx="43" cy="42" r="15" fill="#ffbe38"/><circle cx="43" cy="42" r="8" stroke="#fff5c9"/>`,
  mic:`<g transform="rotate(34 32 31)"><rect x="26" y="23" width="12" height="35" rx="5" fill="${blue}"/><circle cx="32" cy="20" r="15" fill="#dbefea"/>
    <path d="M18 21h28M23 13h18M23 28h18M32 39v4"/></g>`,
  drum:`<path d="M8 24v24q24 16 48 0V24" fill="${coral}"/><path d="M11 30l10 21 11-18 11 18 10-21" stroke="#fff4c2"/>
    <ellipse cx="32" cy="25" rx="24" ry="8" fill="#fffdec"/><path d="M5 7l20 17m34-17L39 24" stroke-width="4"/>`,
  guitar:`<path d="M24 24q-8-1-10 8Q1 36 6 49q7 15 21 6 4-3 4-8 12-3 8-13Z" fill="#f9ab3b"/>
    <path d="M23 38 49 8l7 6-26 30Z" fill="#a36542"/><path d="m45 12 8-7 6 6-7 8Z" fill="${coral}"/>
    <circle cx="22" cy="41" r="6" fill="${ink}"/><path d="m14 45 5 5"/>`,
  hoop:`<rect x="5" y="5" width="54" height="33" rx="6" fill="#e1f5ee"/><path d="M21 29V16h22v13"/>
    <path d="m15 32 8 24h18l8-24-24 22m-8-22 22 22" fill="#fff9e3"/><path d="M11 31h42" stroke="#d45436" stroke-width="6"/>`,
  art:`<path fill="#ffd48b" d="M32 5C13 5 4 18 5 35q2 22 25 24c15 1 2-12 11-16 5-2 17 3 18-10C60 17 46 5 32 5Z"/>
    <circle cx="17" cy="26" r="5" fill="${coral}"/><circle cx="30" cy="17" r="5" fill="${mint}"/><circle cx="18" cy="42" r="5" fill="${blue}"/>
    <path d="M39 39 53 8q5-8 7 0L47 43Z" fill="#ed7748"/><path d="M27 54q8-2 8-11 2-11 12-4 8 13-20 15Z" fill="${mint}"/>`,
  tree:`<path d="M29 56h7V36h-7Z" fill="#b88141"/><path d="M16 22Q11 7 32 5q16 0 16 17 17 9 7 21-6 9-23 1-26 9-26-11 0-7 10-11Z" fill="#73c469"/><path stroke="#f5fbcb" d="M18 19q1-6 8-7"/><path d="M32 52V21m0 14 10-9m-10 14-10-9M7 57h50"/>`,
  bot:`<path d="M32 7v12"/><circle cx="32" cy="8" r="4" fill="${coral}"/><rect x="3" y="27" width="58" height="14" rx="4" fill="${gold}"/>
    <rect x="9" y="16" width="46" height="37" rx="12" fill="#f6fcf4"/><rect x="14" y="23" width="36" height="21" rx="8" fill="#134753"/>
    <path d="M23 30v4m18-4v4m-13 3q4 5 8 0" stroke="#97f0cf"/><path d="M20 53v4m24-4v4" stroke-width="6"/>`,
  shop:`<path d="M10 22v35h44V22Z" fill="#ffe19b"/><path d="M17 57V35h13v22M36 35h11v10H36Z" fill="#76d0cf"/>
    <path d="M4 21l7-13h42l7 13v4q-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0Z" fill="${coral}"/>
    <path d="M22 8l-4 13v4q7 10 14 0V8M42 8l4 13v4q7 10 14 0v-4L53 8Z" fill="#fff2cd"/>`,
  ticket:`<g transform="rotate(-22 32 32)"><path d="M4 14H60V26a6 6 0 0 0 0 12V50H4V38a6 6 0 0 0 0-12Z" fill="#ffd064"/>
    <path d="M44 16v32" stroke-dasharray="4 5"/><path d="M26 20l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z" fill="${coral}"/></g>`,
  idea:`<path d="M25 48c0-12-9-11-9-23a16 16 0 1 1 32 0c0 10-9 14-9 23Z" fill="#ffcf45"/>
    <path d="M25 48h14v7H25Zm4 11h6" fill="${mint}"/><path d="M32 47V33l-6-7m6 7 6-7"/><path d="M6 25h4m44 0h4M10 9l4 4M50 13l4-4" stroke="#e56936" stroke-width="4"/>`,
  map:`<path d="m5 18 18-6 18 6 18-6v38l-18 6-18-6-18 6Z" fill="#a6e0c7"/><path d="M23 12v38l18 6V18Z" fill="#ffda76"/>
    <path d="M13 41q10-8 20 1t18-7" stroke-dasharray="3 6"/><path d="M32 33Q9 6 32 4q23 1 0 29Z" fill="${coral}"/><circle cx="32" cy="15" r="4" fill="#fffbea"/>`,
  clock:`<circle cx="32" cy="35" r="23" fill="#ffd251"/><circle cx="32" cy="35" r="17" fill="${paper}"/>
    <path d="M32 24v11l9 4M9 11l9-5m28 0 9 5" stroke-width="4"/><path d="M14 53l-4 5m40-5 4 5"/>`,
  change:`<path d="M11 30C9 12 30 5 43 14l6-7 7 21-22-3 5-5q-14-7-20 10Z" fill="#f9c242"/>
    <path d="M53 34c2 18-19 25-32 16l-6 7-7-21 22 3-5 5q14 7 20-10Z" fill="${mint}"/>`,
  music:`<path d="M20 47V14l33-7v35M20 24l33-7" stroke-width="5"/><ellipse cx="13" cy="49" rx="9" ry="8" fill="${coral}"/><ellipse cx="46" cy="42" rx="9" ry="8" fill="${gold}"/>`,
  ball:`<circle cx="32" cy="32" r="26" fill="#f48c48"/><path d="M13 14l38 36M12 48l39-32M31 7q-1 24 26 26M6 32q22 0 24 26"/>`,
  rocket:`<g transform="rotate(33 32 32)"><path d="M23 30Q6 34 11 51l15-7m15-14q17 4 12 21l-15-7" fill="${mint}"/>
    <path d="M26 43q-2 11 6 17 8-7 6-17Z" fill="${gold}"/><path d="M23 45Q12 19 32 3q20 16 9 42Z" fill="#fffef3"/>
    <path d="M22 16Q25 8 32 3q7 5 10 13Z" fill="${coral}"/><circle cx="32" cy="28" r="6" fill="#76cced"/></g>`,
  flower:`<path d="M32 13C41-7 60 10 48 23c21-4 18 21 1 18 11 16-10 26-17 11-6 15-30 5-17-11C-3 45-5 20 15 23 5 8 25-5 32 13Z" fill="#ff906f"/>
    <circle cx="32" cy="32" r="14" fill="#ffdc64"/><path d="M27 28v2m10-2v2m-9 6q4 5 8 0"/>`,
  ice:`<path d="M16 27L31 59q2 4 4 0l13-32Z" fill="#ffbf58"/><path d="M21 34l14 16m-7-4 10-12" stroke="#b16d33"/>
    <path d="M14 24Q12 6 32 5q18 0 19 18 9 11-4 12-7 2-11-3-6 11-14 3-16 3-8-11Z" fill="#ffa29e"/><path stroke="#fff5d4" d="M24 17l4-3m8 5 5 3"/>`,
  partner:`<path d="M5 65Q9 44 31 43q22 0 28 22" fill="${paper}"/><path d="M23 49l9 7 10-7-6 14h-8Z" fill="#259890"/>
    <path d="M9 30Q6 3 32 3q22 1 23 25c9 0 6 11-1 12q-5 13-22 13T10 40C0 38 3 27 9 30Z" fill="#ffcd99"/>
    <path d="M9 31Q0 14 13 10Q27-2 36 5q26-3 20 27L46 22q-8 0-16-9l3 8q-6 3-13-4L14 28Z" fill="#203b4e"/>
    <circle cx="21" cy="32" r="9"/><circle cx="43" cy="32" r="9"/>
    <path d="M30 32h4m-14-1v2m23-2v2M28 43q4 5 8 0"/>`,
  guide:`<path d="M6 64Q8 44 33 44q21 0 25 20" fill="${paper}"/><path d="M25 48l7 8 6-8v15H26Z" fill="${gold}"/>
    <path d="M15 21C4 15-2 30 7 45L18 52L23 27Z" fill="#2b3a51"/><path d="M12 30Q8 1 35 3q28 0 25 30" fill="#2c3c52"/>
    <path d="M14 29Q4 29 11 37l6 2q7 18 29 10 15-5 12-25-12 1-24-11l2 8-11-4-8 15Z" fill="#ffd4af"/>
    <path d="M27 31q2-4 5-1m11 0q2-4 5 0M34 39q4 7 9 0"/><path d="M17 15l4 3m0-7 4 3" stroke="${gold}"/>`
};
export function pieces(){
  const defs=Object.entries(glyphs).map(([id,shape])=>
    `<g id="cf-${id}" fill="none" stroke="${ink}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${shape}</g>`).join("");
  return `<svg width="0" height="0" aria-hidden="true" class="cf-defs"><defs>${defs}
    <linearGradient id="cf-sky" x2="0" y2="1"><stop stop-color="#a3e1ee"/><stop offset="1" stop-color="#f4fae1"/></linearGradient>
    <pattern id="cf-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="1.6" fill="#fffada" opacity=".53"/></pattern>
  </defs></svg>`;
}
const use=(id,x,y,size)=>`<use href="#cf-${id}" transform="translate(${x} ${y}) scale(${size/64})"/>`;
export const icon=(id,cls="")=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="cf-icon ${cls}">${use(id,0,0,64)}</svg>`;
export function seal(id){
  const ring=Array.from({length:16},(_,i)=>`<circle cy="-38" r="10" transform="rotate(${i*22.5})"/>`).join("");
  return `<svg viewBox="-50 -50 100 100" class="cf-seal" aria-hidden="true"><g fill="currentColor">${ring}<circle r="41"/></g>
    <circle r="39" fill="#fffbe8" stroke="#ffeab3" stroke-width="2"/>
    <circle r="35" stroke="currentColor" stroke-width="2" stroke-dasharray="2 4" fill="none"/>${use(id,-30,-30,60)}</svg>`;
}

const frame=(body,height=248)=>`<svg viewBox="0 0 480 ${height}" class="cf-illustration" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</svg>`;
const text=(x,y,t,size=20,color=ink)=>`<text x="${x}" y="${y}" font-weight="800" fill="${color}" text-anchor="middle" font-size="${size}">${t}</text>`;
const tree=(x,y,r=1)=>`<g transform="translate(${x} ${y})scale(${r})">
  <ellipse rx="31" ry="8" fill="#328d6c" opacity=".33"/><path d="M0-23v21" stroke="#85543e" stroke-width="8"/>
  <path d="M-21-46Q-19-70 0-72Q18-71 22-48Q42-9 2-15Q-38-10-21-46Z" fill="#278468"/>
  <path d="M-20-47Q-15-72 2-72Q17-69 10-46Q9-20-12-25Q-28-29-20-47Z" fill="#72bf63"/></g>`;
const stall=(x,y,r=1,color=coral)=>`<g transform="translate(${x} ${y})scale(${r})">
  <ellipse cx="0" cy="1" rx="52" ry="9" fill="#226055" opacity=".22"/>
  <rect x="-41" y="-53" width="82" height="53" fill="#f7d999" rx="3"/>
  <rect x="-35" y="-50" width="70" height="30" fill="#735145"/>
  <rect x="-45" y="-19" width="90" height="19" rx="3" fill="${color}"/>
  <rect x="-47" y="-23" width="94" height="6" rx="2" fill="#fff4c2"/>
  <path d="M-48-56L0-85L48-56V-45H-48Z" fill="#fff8df"/>
  <path d="M-48-56L0-85L-29-56V-44Q-38-39-48-44ZM-10-56L0-85L10-56V-44Q0-39-10-44ZM29-56L0-85L48-56V-44Q38-39 29-44Z" fill="${color}"/>
  <path d="M0-84v-20" stroke="${ink}" stroke-width="2"/><path d="M1-105l20 6-20 6Z" fill="${color}"/></g>`;
const sky=`<path d="M0 0h480v248H0Z" fill="url(#cf-sky)"/><circle cx="404" cy="52" r="31" fill="#ffcd63" stroke="#fff3b5" stroke-width="6"/>
  <path fill="#fffdf1" d="M28 48q4-18 25-15 8-34 37-6 21-3 24 21ZM264 61q4-13 20-12 7-21 25-4 12-3 18 16Z"/>
  <path d="M0 141Q52 90 139 123L238 87Q249 83 283 103L337 128Q450 76 480 103V200H0Z" fill="#68bc98"/>
  <path d="M0 148Q214 136 480 156V248H0Z" fill="#afcf77"/>`;
const bunting=`<path d="M-12 7Q210 72 501 4" stroke="${ink}" stroke-width="2"/>${Array.from({length:13},(_,i)=>{
  const x=9+i*37;
  return `<path d="M0 0L10 21L21 0Z" fill="${[coral,"#ffb42f","#208f88"][i%3]}" transform="translate(${x} ${37-(x-210)**2/1820})rotate(${(210-x)/14})"/>`;
}).join("")}`;

export function poster(g){
  const bg={rocket:"#a1dedb",ice:"#ffd3c4",flower:"#ffe27b"}[g.motif]||"#eee7ce";
  const size=posterParts(g).art.w;
  return frame(`<path d="M0 0h480v288H0Z" fill="#afcf77"/>${sky}${tree(26,184,1.4)}${tree(451,193,1.4)}${stall(32,236,.92,"#188c86")}${bunting}
    <ellipse cx="243" cy="269" rx="171" ry="10" fill="#639557"/>
    <path d="M116 268l21-164M365 268L342 104" stroke="#99633c" stroke-width="14"/>
    <rect x="65" y="21" width="350" height="235" rx="12" fill="#9d6334"/>
    <rect x="69" y="17" width="342" height="230" rx="9" fill="${bg}" stroke="#fffbee" stroke-width="8"/>
    <rect x="74" y="21" width="332" height="221" fill="url(#cf-dots)"/>
    <path d="M206 6h68v18h-68Z" fill="#e5993d" opacity=".85"/>
    ${posterSticker(g,"art",g.motif?use(g.motif,-size/2,-size/2,size):`<circle r="37" stroke="#82988c" stroke-dasharray="6 7" stroke-width="3"/>${text(0,14,"?",40,"#617464")}`)}
    ${posterSticker(g,"text",g.headline===null?`<path d="M-65 0h130" stroke="#819384" stroke-dasharray="10 9" stroke-width="6"/>`:text(0,g.center?11:15,headlines[g.headline],g.center?32:42))}
    ${use("guide",404,193,82)}`,288);
}
export function mapScene(g){
  const sites={gate:[172,206],trees:[238,116],court:[384,108]};
  const site=sites[g.place];
  const [x,y]=site||[0,0];
  const markers=Object.entries(sites).map(([id,[cx,cy]],i)=>`<g transform="translate(${cx} ${cy})">
    ${g.place===id?stall(0,0,.86)+use(g.motif,-17,-39,34):`<circle cy="-11" r="19" fill="#fff9d8" stroke="${ink}" stroke-width="2.5"/>${text(0,-4,["A","B","C"][i],22)}`}</g>`).join("");
  const additions={
    sign:`<path d="M105 212v-37" stroke="#996139" stroke-width="6"/><path d="M77 170h40l16 12-16 11H77Z" fill="#ffd05b" stroke="${ink}" stroke-width="2"/>
      <path d="M91 181h25m-9-6 9 6-9 6" stroke="${ink}" stroke-width="3"/>`,
    rail:`<path d="M${x-100} ${y+8}h60m-60 12h60" stroke="#cc604d" stroke-width="5"/>${[0,1,2].map(i=>`<path d="M${x-100+30*i} ${y+5}v19" stroke="${ink}" stroke-width="5"/>`).join("")}`,
    shade:`<g transform="translate(${x-72} ${y})"><path d="M0 0v-46" stroke="${ink}" stroke-width="4"/><path d="M-32-35Q-6-78 32-35Z" fill="#267697"/><path d="M-13-35Q-2-72 13-35Z" fill="#fff4bc"/><ellipse rx="32" ry="7" opacity=".3" fill="#264867"/></g>`
  };
  return frame(`${sky}<path d="M0 89Q197 72 480 97V248H0Z" fill="#b1d57d"/>
    <path d="M280 68l169 7 15 60-181-5Z" fill="#e3946b" stroke="#fff1db" stroke-width="4"/>
    <path d="M361 72l15 60M281 95l25 1v15l-24-1" stroke="#fff4d6" stroke-width="3"/>
    <path d="M-4 231Q50 192 87 188T210 161Q254 133 282 139L466 161M269 137L230 81M229 160L336 265" stroke="#f7d193" stroke-width="31"/>
    <path d="M-4 231Q50 192 87 188T210 161Q254 133 282 139L466 161" stroke="#fff5d4" stroke-width="3" stroke-dasharray="6 10"/>
    ${tree(22,144,1.4)}${tree(103,128,1.35)}${tree(152,111,1.04)}${tree(235,124,1.1)}
    <g fill="#b96946" stroke="#fff9d6" stroke-width="3"><rect x="22" y="163" width="14" height="62"/><rect x="57" y="149" width="14" height="61"/>
    <path d="M12 166l68-23 2 17-67 23Z" fill="#ffc05b"/></g>
    ${markers}${additions[g.extra]||""}
    ${Object.keys(sites).map((id,i)=>`<g transform="translate(${sites[id][0]} ${sites[id][1]+23})"><rect x="-55" y="-14" width="110" height="28" rx="13" fill="${g.place===id?ink:paper}"/>
     ${text(0,7,"ABC"[i]+" "+places[id].name,19,g.place===id?paper:ink)}</g>`).join("")}
    ${Object.entries(sites).map(([id,[cx,cy]])=>`<rect data-cf-pin="place" data-value="${id}" x="${cx-60}" y="${cy-52}" width="120" height="92" fill="transparent"/>`).join("")}`);
}

export function robotBoard(g){
  const goal=places[g.place].target;
  const px=i=>78+81*(i%grid.cols), py=i=>47+81*Math.floor(i/grid.cols);
  const tiles=Array.from({length:grid.rows*grid.cols},(_,i)=>{
    const wall=grid.blocked.includes(i);
    return `<g transform="translate(${px(i)} ${py(i)})">
      <rect x="-38" y="-38" width="76" height="76" rx="12" fill="${wall?"#b4da90":i===goal?"#ffe498":i===grid.start?"#91d9d2":"#fffbe6"}"/>
      ${wall?tree(0,31,.89):i===goal?stall(0,29,.69)+use(g.motif,-13,-3,26):i===grid.start?text(0,29,"校門",17):""}</g>`;
  }).join("");
  const route=g.path.map(i=>px(i)+","+py(i)).join(" ");
  const end=g.path.at(-1);
  return frame(`<path d="M0 0h480v257H0Z" fill="#75b592"/><path d="M0 0h480v257H0Z" fill="url(#cf-dots)"/>
    ${tiles}<polyline points="${route}" stroke="#168275" stroke-width="7" stroke-dasharray="3 11"/>
    <g data-bot-art transform="translate(${px(end)-32} ${py(end)-36})">${use("bot",0,0,64)}</g>
    ${Object.keys(directions).map(key=>{
      const to=stepTo(end,key);
      return to===null||end===goal||g.moves.length>=12?"":`<rect data-cf-pin="move" data-value="${key}" x="${px(to)-37}" y="${py(to)-37}" width="74" height="74" rx="12" fill="transparent" stroke="#177260" stroke-width="3" stroke-dasharray="6 6"/>`;
    }).join("")}`,257);
}

export function shopBoard(g,stats,rush=false){
  const n=rush?24:g.sales,price=rush?g.newPrice:g.price;
  const inv=Array.from({length:30},(_,i)=>`<rect x="${188+i%10*24}" y="${113+Math.floor(i/10)*33}" width="17" height="27" rx="4" fill="${i<n?(!stats||i<stats.needed?"#11887b":"#f0a23c"):"#dbdfd0"}"/>`).join("");
  return frame(`<rect width="480" height="248" fill="#95d3cf"/><rect width="480" height="248" fill="url(#cf-dots)"/>
    <path d="M0 14h480v34H0Z" fill="#1c5661"/>
    ${Array.from({length:10},(_,i)=>`<path d="M${i*48} 0h48v23a24 21 0 0 1-48 0Z" fill="${i%2?"#fff4d0":"#f48561"}"/>`).join("")}
    <rect x="0" y="195" width="480" height="53" fill="#bd7251"/><rect y="191" width="480" height="11" fill="#ffcf8f"/>
    <g transform="rotate(-12 65 131)"><rect x="31" y="68" width="57" height="128" rx="6" fill="#fbdf72" stroke="${ink}" stroke-width="3"/>
      ${use("flower",35,78,50)}<path d="M59 138v37" stroke="#31957e" stroke-width="4"/></g>
    <g transform="rotate(10 112 120)"><rect x="87" y="62" width="55" height="141" rx="6" fill="#ffb899" stroke="${ink}" stroke-width="3"/>
      ${use("rocket",90,74,50)}<path d="M106 134v20m13-20v37" stroke="white" stroke-width="3"/></g>
    <rect x="39" y="154" width="99" height="58" rx="8" fill="#fff8d2" stroke="${ink}" stroke-width="3"/>
    ${text(88,193,price?"$"+price:"$ ?",32)}
    <rect x="169" y="63" width="272" height="165" rx="12" fill="#fffcef" stroke="${ink}" stroke-width="3"/>
    ${text(305,96,n?"已賣 "+n+" / 30 張":"書籤義賣 · 30 張",22)}${inv}`);
}

function person(x,y,i,waiting){
  const skin=["#ffcca2","#fedabb","#ba785c"][i%3],shirt=[mint,gold,blue,coral][i%4];
  return `<g transform="translate(${x} ${y})" opacity="${waiting?1:.75}">
    <ellipse cy="14" rx="15" ry="4" fill="#165c4a" opacity=".2"/>
    <path d="M-12 12q0-16 12-16T12 12Z" fill="${shirt}" stroke="${ink}" stroke-width="1.5"/>
    <circle cy="-9" r="10" fill="${skin}" stroke="${ink}" stroke-width="2"/>
    <path d="M-11-9Q-13-21 0-21T11-8L2-15Q-2-11-11-9Z" fill="${ink}"/>
    ${waiting?'<path d="M-4-9v2m8-2v2" stroke="#194249" stroke-width="2"/>':'<path d="M-4 6l3 3 6-7" stroke="#123d42" stroke-width="3"/>'}</g>`;
}
export function gateBoard(mode,q){
  const {people}=q;
  const left=mode?q.left:people;
  const line=(start,n)=>Array.from({length:n},(_,i)=>person(58+i%8*52,start+Math.floor(i/8)*41,i,start<120)).join("");
  return frame(`<path d="M0 0h480v248H0Z" fill="#c3ebe0"/><path d="M0 0h480v130H0Z" fill="#ffe1b2"/>
    <path d="M0 130h480" stroke="white" stroke-width="6" stroke-dasharray="10 6"/>
    ${text(240,31,"等緊入場 · "+left+" 位",23)}${line(67,left)}
    ${!left?text(240,85,"大家入晒場喇！",24,"#994a2d"):""}
    ${text(240,163,"已入場 · "+(people-left)+" 位",23)}${line(194,people-left)}
    ${!mode?text(240,209,"揀一種排隊方法試吓",22,"#327262"):""}`);
}

export function eventBoard(g){
  const locations=[[87,77],[238,54],[388,77],[97,190],[245,166],[389,190]];
  return frame(`${sky}<path d="M0 86Q114 27 289 78T480 62V248H0Z" fill="#b4d67d"/>
    <path d="M-20 188Q90 130 233 118T510 119M154 5Q204 46 152 118T180 254M317 31Q365 80 313 133T327 250" stroke="#ffde9f" stroke-width="22"/>
    <path d="M-20 188Q90 130 233 118T510 119" stroke="#fffdec" stroke-width="3" stroke-dasharray="7 9"/>
    ${tree(14,104,.8)}${tree(452,204,1.1)}${tree(198,236)}${tree(446,89,.84)}
    ${Object.entries(events).map(([id,[name,key]],i)=>{
      const [x,y]=locations[i],selected=g.ids.includes(id);
      return `<g transform="translate(${x} ${y})">
        <circle r="35" fill="${selected?"#fff3a5":paper}" stroke="${selected?ink:"#6d9b63"}" stroke-width="${selected?5:2}"/>
        ${use(key,-27,-27,54)}
        <rect x="-61" y="25" width="122" height="28" rx="14" fill="${selected?ink:paper}"/>
        ${text(0,46,name,19,selected?"white":ink)}
        ${selected?`<circle cx="31" cy="-22" r="14" fill="${ink}"/>${text(31,-15,"✓",20,"white")}`:""}
        <rect data-cf-pin="event" data-value="${id}" x="-63" y="-38" width="126" height="92" fill="transparent"/></g>`;
    }).join("")}`);
}

export function timeBoard(g){
  const slots=g.first?["1","2","3","4"]:["1","2","3"];
  const size=412/slots.length;
  return frame(`<rect width="480" height="218" fill="#b2e1dc"/><rect width="480" height="218" fill="url(#cf-dots)"/>
    <rect x="20" y="25" width="440" height="172" rx="13" fill="${paper}" stroke="${ink}" stroke-width="3"/>
    ${[0,1,2,3,4,5].map(i=>`<path d="M${56+i*73} 14v24" stroke="${ink}" stroke-width="9"/>`).join("")}
    ${slots.map((slot,n)=>{
      const ids=g.ids.filter(id=>g.blocks[id]===slot);
      const full=g.first&&ids.includes(g.first.ids[0])&&slot===g.first.blocks[g.first.ids[0]];
      const problem=full||ids.length>1;
      return `<g transform="translate(${34+size*(n+.5)} 70)">
        ${text(0,0,times[slot],22)}
        <rect x="${-size/2+3}" y="13" width="${size-6}" height="99" rx="9" fill="${problem?"#fed0b4":ids.length?"#cfefce":"#e8eee2"}"/>
        ${ids.map((id,i)=>use(events[id][1],(i-(ids.length-1)/2)*23-24,18+i*3,48)).join("")}
        ${text(0,98,full?"滿額":problem?"撞時間":ids.length?"已排好":"空檔",18,problem?"#922e19":ink)}
      </g>`;
    }).join("")}`,218);
}
