// Small original vector scenes drawn at the same scale on the walking map
// and on the desk for the selected discovery. No text is baked into a picture.
const ink="#244b4b",paper="#fff8db",red="#f27959",blue="#4bb9b8",gold="#ffc552";
const copy=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
const glyph=(name,x,y,w)=>`<use href="#cf-${name}" transform="translate(${x} ${y})scale(${w/64})"/>`;
const sign=(name,x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${paper}"/>${glyph(name,x-r*.8,y-r*.8,r*1.6)}`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y})scale(${s})">
  <ellipse rx="16" ry="5" fill="#6bb976" stroke="none"/><path d="M0 0v-25" stroke="#976334" stroke-width="5"/>
  <path d="M-15-27Q-10-54 0-54Q10-54 16-27Q22-10 1-10Q-19-10-15-27Z" fill="#2da574"/>
  <path d="M-13-28Q-8-52 0-52Q6-47 6-32Q6-19-10-16Q-16-18-13-28" fill="#88cf69" stroke="none"/>
  <path d="M-7-37l3-6" stroke="#f3f5a6" stroke-width="3"/></g>`;
const windows=(x,y,n,w=15)=>copy(n,i=>`<g transform="translate(${x+i*(w+5)} ${y})">
  <rect width="${w}" height="17" rx="2" fill="#80d8df"/><path d="M3 12l8-9" stroke="#d6ffef" stroke-width="2"/>
  <path d="M-1 18h${w+2}"/></g>`);
const roof=(x,y,w,c)=>`<g transform="translate(${x} ${y})">
  <path d="M0 0l9-21h${w-18}l9 21Z" fill="${c}"/>
  ${copy(Math.floor((w-14)/11),i=>`<path d="M${10+11*i}-3l2-14" stroke="#fff1c5" opacity=".47"/>`)}
  <rect x="-2" y="-2" width="${w+4}" height="6" rx="2" fill="${paper}"/></g>`;
const shopfront=(x,y,w,c)=>`<g transform="translate(${x} ${y})">
  <path d="M0 0L9-19H${w-9}L${w} 0Z" fill="${paper}"/>
  ${copy(7,i=>{
    const d=w/7, j=i*d;
    return `<path d="M${j} 0L${9+i*(w-18)/7}-19h${(w-18)/7}L${j+d} 0v4q${-d/2} 9 ${-d} 0Z" fill="${i%2?paper:c}" stroke-width="1.5"/>`;
  })}</g>`;
const art={
  studio:pick=>`${tree(22,92,.82)}
    <rect x="31" y="42" width="93" height="53" rx="3" fill="#ffd783"/>
    <path d="M31 77h93v18H31Z" fill="${red}"/>${windows(38,54,2)}
    <rect x="84" y="57" width="24" height="38" rx="2" fill="#268d89"/><path d="M90 78v6" stroke="#ffefab"/>
    ${roof(25,45,105,red)}
    <path d="M32 59h-9m0 0v26" stroke-width="4"/>${sign("art",27,77,18)}
    <path d="M114 26V5" stroke-width="3"/>
    <path d="M114 7h40l-4 14 4 14h-40Z" fill="${pick===1?"#fff3a5":"#d7f9f4"}"/>
    ${glyph(pick===1?"flower":pick===0?"rocket":"art",121,8,26)}
    <path d="M121 97l12-36 13 36M119 88h28" stroke="#835537" stroke-width="4"/>
    <rect x="119" y="65" width="29" height="22" rx="1" fill="#fff7dc"/>
    ${glyph(pick===1?"flower":"rocket",124,66,19)}`,
  garden:pick=>`<ellipse cx="85" cy="77" rx="70" ry="26" fill="#88dde7"/>
    <path d="M37 87h16m23 8h19m24-10h9M52 74h41" stroke="#efffeb" stroke-width="3"/>
    ${tree(32,72,1.03)}${tree(49,69,.76)}${tree(133,71,1.12)}
    <path d="M53 69Q83 46 113 69v7Q83 54 53 76Z" fill="#f9ad52"/>
    <path d="M56 66V52M82 57V43M109 66V52M52 57Q80 32 114 57" stroke="#b64f3c" stroke-width="4"/>
    <path d="M13 89Q7 74 18 86Q26 71 28 89M133 91q-3-16 9-3 8-21 11 3" fill="#99cf62"/>
    ${pick===0?`${glyph("pond",54,48,55)}<ellipse cx="81" cy="86" rx="27" ry="6" stroke="#f5ffff" stroke-width="2"/>`:glyph("flower",30,69,22)}
    ${pick===1?`<g transform="translate(85 26)">
      <path d="M-17 10Q-19-8 1-14Q25-22 17 3Q14 19-17 10L-27 6Z" fill="#ffdb66"/>
      <path d="M17-7L27-1L17 3Z" fill="${red}"/><circle cx="8" cy="-6" r="2" fill="${ink}"/>
      <path d="M-16 1q12-7 17 2-7 7-17-2" fill="#f8875e"/></g>`:glyph("flower",119,70,24)}`,
  fair:pick=>`<rect x="32" y="41" width="89" height="53" fill="#ffc155"/>
    <rect x="41" y="47" width="70" height="30" fill="#674437"/>
    <path d="M40 73l9-14 15 7v10m3 0V56h15v20m3 0V64h17v12" fill="#7ddcc8"/>
    <path d="M28 74h97v21H28Z" fill="${red}"/><path d="M27 75h99" stroke="#fff6dd" stroke-width="4"/>
    <path d="M76 25V4l24 6-24 9" fill="${red}"/>${shopfront(24,46,105,red)}
    ${sign("ticket",77,35,17)}${tree(141,88,.73)}
    <g transform="translate(${pick===0?38:135} 54) scale(${pick===undefined?".42 1":1})">
     <path d="M0 0v42m-9 0H9" stroke-width="4"/>
     <path d="M-26 0q7-28 26-27Q19-28 26 0q-6 9-13 0-13 9-26 0-6 9-13 0" fill="${blue}"/>
     <path d="M-13 0Q-10-22 0-27Q10-22 13 0Q0 9-13 0Z" fill="${paper}"/></g>`,
  shop:pick=>`${tree(24,92,.8)}
    <rect x="32" y="30" width="101" height="65" rx="4" fill="#ffe19b"/>
    <rect x="43" y="47" width="78" height="34" fill="#664639"/>
    ${shopfront(26,44,114,"#28b398")}
    <rect x="47" y="7" width="70" height="20" rx="5" fill="#f9fff1"/>
    <path d="M56 14h25m-18 6h12" stroke-width="3" stroke="#28958b"/>${glyph("flower",86,2,30)}
    <rect x="28" y="77" width="109" height="18" rx="4" fill="#3ab9a4"/><path d="M29 79h106" stroke="#fff4d1" stroke-width="3"/>
    ${copy(3,i=>`<g transform="translate(${pick===undefined?76+i*5:pick===1?82:58+24*i} 88) rotate(${pick===1?(i-1)*40:0})">
      <path d="M-10-32H10V5L0 0-10 5Z" fill="${[gold,"#ff998b","#a0dff3"][i]}"/>
      <circle cy="-24" r="2" fill="white"/><path d="M-4-16h8m-8 5h5" stroke-width="2.5"/></g>`)}
    ${pick===1?glyph("cash",117,71,31):glyph("flower",126,77,23)}`,
  hall:pick=>`<rect x="18" y="49" width="132" height="45" rx="2" fill="#ffd885"/>
    ${roof(13,49,142,"#5185aa")}${windows(25,59,2,12)}${windows(113,59,2,12)}
    <path d="M55 95V27L84 8l29 19v68Z" fill="#fff3cc"/>
    <path d="M50 28L84 5l34 23" stroke-linecap="round" stroke="#bd5736" stroke-width="7"/>
    <rect x="66" y="61" width="35" height="34" rx="8" fill="#2c8c91"/>
    <path d="M84 64v30M28 85h22m66 0h21" stroke="#e9ae57" stroke-width="5"/>
    ${sign(pick===1?"mic":pick===0?"ball":"clock",84,40,19)}
    ${pick===1?glyph("music",14,62,41)+glyph("drum",110,66,39):pick===0?glyph("hoop",14,60,42)+glyph("ball",117,78,26):tree(18,95,.6)+tree(144,95,.73)}`,
  street:pick=>`<rect x="11" y="42" width="47" height="51" rx="3" fill="#fbaf88"/>
    ${roof(8,42,53,red)}${windows(17,52,2,13)}
    <rect x="105" y="34" width="47" height="60" rx="3" fill="#ffc45d"/>
    ${roof(103,35,52,"#349795")}${windows(116,44,2,12)}
    <rect x="47" y="24" width="72" height="73" fill="#f8d792"/>
    <rect x="45" y="18" width="76" height="11" rx="3" fill="#368ea1"/>
    <rect x="57" y="54" width="52" height="39" fill="#95513e"/>
    ${shopfront(40,55,85,"#9a81d3")}
    ${sign(pick===0?"art":pick===1?"bot":"idea",82,26,22)}
    <path d="M47 83h72v14H47Z" fill="#4fc0a5"/>${tree(23,94,.52)}${tree(141,95,.64)}
    ${glyph(pick===0?"art":pick===1?"bot":"guitar",67,65,30)}`
};
export const building=(id,pick)=>`<svg class="cf-building" aria-hidden="true" viewBox="0 0 166 110" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="83" cy="94" rx="73" ry="11" fill="#21523d" opacity=".22" stroke="none"/>${art[id](pick)}</svg>`;

// The same six destinations sit on two columns on a phone or three on a
// wider screen. Paths, ponds and trees are entirely decorative under buttons.
export function grounds(compact){
  const cols=compact?2:3,rows=compact?3:2;
  const w=cols*200,h=rows*190;
  const roads=copy(cols,i=>`M${100+200*i} 80V${h-74}`)+copy(rows,i=>`M0 ${104+i*190}H${w}`);
  const lines=copy(rows-1,i=>`M-12 ${(i+1)*190}Q70 ${(i+1)*190-35} 99 ${(i+1)*190}T211 ${(i+1)*190}`);
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="cf-land ${compact?"cf-tall":"cf-wide"}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <rect width="100%" height="100%" fill="#b9df91"/>
    <path d="M0 84Q95 40 191 51T401 46T616 51V0H0Z" fill="#74c681"/>
    ${copy(24,i=>`<ellipse cx="${(i*243+28)%w}" cy="${(i*59+74)%h}" rx="29" ry="14" fill="#9bd879"/>`)}
    <path d="M${w+3} ${h-133}q-55 30-47 67t-130 83" stroke="#fbefb8" stroke-width="66"/>
    <path d="M${w+3} ${h-133}q-55 30-47 67t-130 83" stroke="#77cdd7" stroke-width="48"/>
    <path d="M${w-25} ${h-98}q-24 28-21 46t-89 55" stroke="#daf8e4" stroke-width="4" stroke-dasharray="12 16"/>
    <path d="${lines}" stroke="#76c674" stroke-width="35"/>
    <path d="${roads}" stroke="#dcad65" stroke-width="34"/><path d="${roads}" stroke="#ffe6a9" stroke-width="29"/>
    <path d="${roads}" stroke="#fff8dc" stroke-dasharray="9 11" stroke-width="4"/>
    <g stroke="${ink}" stroke-width="2">
     ${copy(cols,i=>tree(i*200+8,69,1.35)+tree(i*200+29,71,.87)+tree(i*200+182,58,1.15))}
     ${copy(rows-1,i=>copy(cols,j=>tree(200*j+9,193+190*i,1.23)+tree(200*j+188,209+190*i,.79)+tree(200*j+22,215+190*i,.93)))}
     ${copy(cols-1,i=>tree(i*200+40,h,.84)+tree(i*200+19,h,1.18)+tree(i*200+194,h-10,.78))}
    </g>
    ${copy(42,i=>{
      const x=(i*127+38)%w,y=(i*73+9)%h;
      return `<g transform="translate(${x} ${y})"><circle r="3" fill="${i%2?"#fff2aa":"#fff9e6"}"/><circle cx="6" cy="-4" r="2" fill="#fff9e7"/></g>`;
    })}
  </svg>`;
}
