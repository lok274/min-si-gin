import {isNegative} from "./interest-words.js";

// Try only a few shorter phrases from the student's own search.
// Keep codes intact and never silently discard a year in a course query.
export function shorterSearch(value,accept){
  const input=value.trim();
  if(!input || input.length>100 || isNegative(input))return "";
  const parts=input.split(/\s+/u);
  const options=parts.length>1?[parts.slice(0,-1).join(" "),parts.slice(1).join(" ")]:
    /^[\p{Script=Han}]{3,}$/u.test(input)?[...new Set([input.slice(0,-1),input.slice(0,2),input.slice(-2)])]:[];
  return options.find(word=>word.length>=2&&accept(word))||"";
}

export function guideFocus(element){
  element.focus({preventScroll:true});
  element.scrollIntoView({block:"center",behavior:"instant"});
}

export function helpButton(parent,text,run){
  const button=document.createElement("button");
  button.type="button";
  button.className="outline recovery";
  button.textContent=text;
  button.onclick=run;
  parent.append(button);
  return button;
}
