import {interestFor} from "./interest-words.js";
import { profileFor, occupationIndex, matchRoles, englishTitle } from "./career-directory.js";
import { occupationField } from "./occupation-fields.js";
import { payFor } from "./occupation-pay.js";

// Keep a list of complete courses per exact title. Search aliases on each
// course, so two distinct professions can never be merged by a shared keyword.
export function directoryFor(rows) {
  const available=rows.filter(r=>!r.archived && !r.intake);
  const roles=new Map(occupationIndex(available).map(({title})=>[title,[]]));
  for(const row of available) {
    for(const role of profileFor(row.index).roles)roles.get(role.title).push(row);
  }
  for(const entries of roles.values())entries.sort((a,b)=>
    (b.year || "").localeCompare(a.year || "") || a.institution.localeCompare(b.institution,"zh-HK"));
  return {roles,available};
}

export function findOccupations(directory,query="",withPay=false){
  const terms=query.trim().replace(/^(?:我)?(?:將來)?(?:鍾意|鐘意|喜歡|想做|想當|想成為)\s*(?=\S)/u,"");
  const interest=interestFor(query);
  if(interest)return [...directory.roles.keys()].filter(title=>interest.roles.test(title)&&(!withPay||payFor(title,"學士")))
    .sort((a,b)=>Number(/遊戲|獸醫|社會工作者/.test(b))-Number(/遊戲|獸醫|社會工作者/.test(a)));
  const hits=new Set();
  if(terms) {
    for(const row of directory.available) {
      for(const role of matchRoles(row.index,terms))hits.add(role.title);
    }
  }
  return [...directory.roles.keys()].filter(title=>
    (!terms || hits.has(title)) && (!withPay || payFor(title,"學士")));
}
export function occupationDetails(row,title) {
  if(!row || row.intake || row.archived)return null;
  const profile=profileFor(row.index);
  const position=profile?.roles.findIndex(role=>role.title===title);
  const field=occupationField(title);
  if(!(position>=0) || !field)return null;
  const role=profile.roles[position];
  return {field,profile,role,position,english:englishTitle(role),pay:payFor(title,row.level)};
}
