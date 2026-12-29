// Original layered portraits. The dressing mirror, the walking marker and
// the passport all draw from the same parts, with no uploaded photographs.
import {describeLook,itemFor,looks} from "./fair-trip.js";
import {button} from "./fair-boards.js";
const ink="#173d47";
const skin={light:"#ffdfbf",warm:"#ecad7b",deep:"#a6684d"};
const fabric={lagoon:["#29b599","#0c776d"],sun:["#ffbd3d","#dc791f"],berry:["#f6806d","#bf4b49"],sea:["#59aedb","#296f9a"]};
const hair={short:"#223e50",bob:"#5e3f3e",bun:"#393750"};
const fronts={
  short:`<path d="M25 84Q12 58 29 41L21 31L44 30Q67 12 104 24Q127 22 136 46Q143 60 134 83L125 82L115 57Q100 58 84 43L89 58Q72 57 62 48L66 60Q53 61 48 56L35 83Z"/>
    <path d="M40 46l9-6m3 1l8-5" stroke="#65929c" stroke-width="5"/>`,
  bob:`<path d="M30 97Q16 88 20 60Q22 21 79 19Q134 17 140 59Q144 87 129 101L122 60L97 65L93 52L89 66H62L56 56L55 66L38 64L35 96Z"/>
    <path d="M38 48l8-8m-2 14 8-8" stroke="#ffdc64" stroke-width="5"/>`,
  bun:`<path d="M28 88Q14 82 19 66Q9 49 29 39Q32 19 55 24Q69 9 88 20Q107 11 118 32Q144 33 139 54Q157 73 131 92L123 71Q107 71 107 54Q84 60 78 44Q70 65 50 60Q47 74 36 74L35 91Z"/>
    <path d="M34 52Q39 42 45 45m19-10q8-7 15-3" stroke="#787192" stroke-width="5"/>`
};
function student(face,tone){
  return `<g fill="${hair[face]}">
    ${face==="bob"?'<path d="M20 63Q19 112 11 120Q45 143 80 121Q117 143 149 120Q140 105 140 63Z"/>':""}
    ${face==="bun"?'<circle cx="42" cy="28" r="23"/><circle cx="118" cy="28" r="23"/><path d="M22 29q14-8 25 1m70 0q12-8 22 0" stroke="#ffc44a" stroke-width="6"/>':""}
    <path fill="${skin[tone]}" d="M28 77C20 11 138 10 132 77C149 73 153 103 131 102C124 145 34 145 29 102C8 102 9 74 28 77Z"/>
    ${fronts[face]}
    <path d="M71 112q9 11 18 0" fill="none"/>
  </g>`;
}
function cat(){
  return `<path fill="#ffae49" d="M21 68L23 18Q26 11 47 27L56 34Q80 29 104 34L117 24Q134 10 137 18L140 69C164 151 -5 151 21 68Z"/>
    <path fill="#ff877a" stroke="none" d="M30 53l1-25 18 15ZM130 53l-1-25-18 15Z"/>
    <path d="M66 36l2 12m12-15v19m14-16-2 12" stroke-width="7" stroke="#d77834"/>
    <path d="M26 102Q42 114 60 102Q80 77 100 102Q118 114 134 102C120 139 40 139 26 102Z" fill="#fff6d9" stroke="none"/>
    <path d="M75 102h10l-5 5Z" fill="${ink}"/><path d="M80 107q-3 11-13 5m13-5q3 11 13 5M33 98L8 95m26 10-23 4m116-11 25-3m-26 10 23 4" fill="none"/>`;
}
function accessory(key,light,dark){
  if(key==="glasses")return `<g fill="none"><circle cx="56" cy="86" r="18"/><circle cx="104" cy="86" r="18"/><path d="M74 85q6-5 12 0M38 82l-9-4m93 4 9-4"/>
    <path d="M45 83l5-6m43 6 5-6" stroke="#fff9ea" stroke-width="3"/></g>`;
  if(key==="phones")return `<path d="M16 84Q10 14 80 14T144 84" fill="none" stroke-width="11"/>
    <path d="M16 77Q12 14 80 14T144 77" fill="none" stroke="#ffdb7c" stroke-width="4"/>
    <g fill="${dark}"><rect x="8" y="71" width="24" height="40" rx="11"/><rect x="128" y="71" width="24" height="40" rx="11"/></g>
    <path d="M17 81v15m126-15v15" stroke="${light}" stroke-width="6"/>`;
  if(key==="cap")return `<g transform="rotate(-7 80 54)"><circle cx="78" cy="11" r="6" fill="#ffdf63"/>
    <path d="M23 54Q29 12 77 11Q126 10 135 54Z" fill="${light}"/>
    <path d="M50 51Q56 20 77 12Q96 19 101 51Z" fill="#fff6d2" stroke-width="2.2"/>
    <path d="M69 35l6 5 10-13" stroke="${dark}" stroke-width="5" fill="none"/>
    <path d="M23 54Q78 43 137 52Q160 72 101 62L66 56L24 59Z" fill="${dark}"/></g>`;
  return "";
}
export function avatar(look,pin="",portrait=false){
  const {face,tone,extra,coat}=look;
  const [light,dark]=fabric[coat];
  const badge=itemFor(pin);
  return `<svg aria-hidden="true" class="cf-avatar" viewBox="0 0 160 ${portrait?140:182}" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${portrait?"":`<path d="M20 174Q18 121 80 115Q142 121 140 174Z" fill="${light}"/>
      <path d="M44 174Q40 132 59 125M116 174Q120 132 101 125" stroke-width="15"/>
      <path d="M44 172Q40 132 59 125M116 172Q120 132 101 125" stroke="#f1b450" stroke-width="7"/>
      <path d="M80 144Q22 130 37 116Q80 92 123 116Q138 130 80 144Z" fill="${dark}"/>
      <path d="M80 144V174M58 153v4m40-4v4" stroke-width="3"/><path d="M65 139v16m30-16v16" stroke="#fffce7" stroke-width="4"/>`}
    ${face==="cat"?cat():student(face,tone)}
    <g fill="${ink}" stroke="none">
      <ellipse cx="56" cy="86" rx="5.5" ry="8.5"/><ellipse cx="104" cy="86" rx="5.5" ry="8.5"/>
      <circle cx="58" cy="83" r="2" fill="white"/><circle cx="106" cy="83" r="2" fill="white"/>
      <g fill="#ef775f" opacity=".64"><ellipse cx="44" cy="101" rx="9" ry="4.5"/><ellipse cx="116" cy="101" rx="9" ry="4.5"/></g>
    </g>
    ${accessory(extra,light,dark)}
    ${!portrait&&badge?`<circle cx="116" cy="152" r="21" fill="#fff9d1" stroke-width="3"/>
      <use href="#cf-${badge.icon}" transform="translate(101 137)scale(.47)"/>`:""}
  </svg>`;
}
const choiceIcon=(look,key,id)=>{
  if(key==="face")return avatar({...look,face:id,extra:"plain"},"",true);
  if(key==="tone"||key==="coat")return `<i aria-hidden="true" style="background:${key==="tone"?skin[id]:fabric[id][0]}"></i>`;
  return "";
};
export function mirror(look,pin){
  const chosen=describeLook(look);
  const options=Object.entries(looks).map(([key,list],i)=>{
    if(key==="tone"&&look.face==="cat")return "";
    const label=["角色","膚色","外套","配飾"][i];
    return `<div class="cf-variants" data-part="${key}" role="group" aria-label="${label}"><h4>${label}</h4>
      <div class="cf-options">${Object.entries(list).map(([id,name])=>
        button("dress",choiceIcon(look,key,id)+name,key+"-"+id,look[key]===id)).join("")}</div></div>`;
  }).join("");
  return `<section class="cf-mirror">
    <div class="cf-portrait">
      <div role="img" aria-label="造型預覽，${chosen}">${avatar(look,pin)}</div>
      <p data-cf-feedback>${chosen}</p>
      ${pin?`<small>已佩戴 · ${itemFor(pin).name}</small>`:""}
      ${button("shuffle","隨機試穿 ↻")}
    </div>
    <div class="cf-closet">${options}
      <p class="cf-note">三個年級共用。按「用呢個造型」先會換，唔影響遊戲進度。</p>
      ${button("applyLook","用呢個造型 ✓","",null,'class="cf-main"')}
    </div></section>`;
}
