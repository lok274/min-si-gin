import {scanAnswer,excerpt} from "./answer-signals.js";
import {isUncertain} from "./report-feedback.js";

// Clues locate a student's own words. They are not criteria for a mark.
// Never treat a plan, a denial, a team action or an observation as the
// speaker's past achievement. Do not inspect audio or choice labels.
const future=/(?:我(?:會|打算|想|希望|計劃|預計|準備去|應該|可以|可能)|將會|下次|假如|假設|如果|目標是|有機會|期望|\b(?:would|will|could|should|might|if|plan to|hope to|aim to|want to|intend to|going to)\b|I['’](?:ll|d)\b)/iu;
const denied=/(?:並非|唔係|不是|從未|冇|未曾|未有|沒有|不曾|無法|未能|不會|唔會|不想|唔想|不打算|唔打算|未(?:去|試|負責|參與|核對|做|有)|\b(?:no|not|never|without|cannot|[a-z]+n['’]t)\b)/iu;
const reason=/(?:因為|由於|所以|因此|原因|令我|讓我|使我|為咗|為了|\b(?:because|therefore|so that|so I|which is why|in order to|as a result|that is why|that['’]s why)\b)/iu;
const result=/(?:成功(?:完成|解決|令|讓|做到)|(?:結果|最後|後來|之後|其後|最終).{0,28}(?:能夠|可以|做到|完成|明白|學會|獨立|解決|仍然|懂得|識得|只需|用咗|用了)|由.{1,12}(?:變成|減至|增至|降至|減到)|\b(?:were able to|managed to|(?:as a result|in the end|eventually|later|afterwards|finally).{0,45}(?:finished|completed|understood|learnt|learned|solved))\b)/iu;
const step=/(?:我(?:會|打算|建議|提議)|第一步|先.{1,12}再|然後|接着|接住|跟住|\b(?:I would|I will|first|then|next|step one|I propose|I suggest)\b)/iu;
const respond=/(?:同意|認同|回應|補充|剛才|頭先|組員|你提到|你擔心|你嘅意見|你的建議|聽聽|想聽|\b(?:agree|your (?:point|idea|concern)|you (?:said|mentioned)|building on|hear from)\b)/iu;
const review=/(?:核對|再查|覆核|重新|驗證|確認|檢查|對照|問卷|紀錄|記錄|查閱|複查|跟進|\b(?:ask for feedback|recheck|cross-check|verify|confirm|check|review|compare|record|monitor|measure|survey|test)\w*\b)/iu;
const link=/(?:報讀|報名|入讀|呢個課程|這個課程|這門課|選讀|想學|課程中|希望學|入學後|\b(?:program(?:me)?|course|apply|applying|applied|want to (?:learn|study)|hope to study|module)\b)/iu;
const quality=/(?:我的特點|我嘅特點|我擅長|我善於|我習慣|我重視|細心|耐性|耐心|好奇心|有條理|我發現自己|\b(?:my strength|I am good at|I enjoy|I am (?:careful|patient|curious|organised|organized)|I tend to)\b)/iu;
const ask=/(?:請問|想問|想請教|可唔可以講|\b(?:how|when|what|where|can|could|may|would) (?:do|is|are|can|I|you|students|the)\b)/iu;
const thanks=/(?:多謝|謝謝|感謝|\bthank(?:s| you)\b)/iu;
const preference=/(?:我(?:好|很|特別|一向|一直)?(?:喜歡|鍾意|鐘意|熱愛|有興趣|對.{1,12}(?:感興趣|有興趣))|\bI(?: am|['’]m)? (?:really )?(?:enjoy|like|love|interested in)\b)/iu;
const observed=/(?:我(?:只係|只是|親眼|曾經|曾|有)?(?:見過|睇過|看過|聽過|目睹)|\bI(?: have|['’]ve| had) (?:seen|heard|watched|observed)\b)/iu;
const conditional=/(?:假如|假設|如果|有機會|\bif\b)/iu;
const invite=/(?:試做|跟着做|講一次|再說一次|明白嗎|明唔明|邊一步|哪一步|\b(?:try (?:it|this|the|a)|show me|in your own words|make sense|which step)\b)/iu;
const groupStep=/(?:不如|我哋(?:可以|先|一齊)|我們(?:可以|先|一起)|大家(?:一起|一齊|先)|\b(?:let['’]s|can we|shall we|could we|we (?:can|could|should|will))\b)/iu;

function find(text,pattern){
  for(const part of text.split(/[。！？!?；;，\n]|[.,](?=\s|$)/u)){
    const clause=part.trim();
    const match=pattern.exec(clause);
    if(match&&!denied.test(clause))return {text:clause,index:match.index};
  }
}
// Keep a genuine action even when the last sentence describes a future plan.
// Carry "if" across commas so a hypothetical example isn't treated as history.
function pastClues(text){
  const clues={};
  for(const sentence of text.split(/[。！？!?；;\n]|\.(?=\s|$)/u)){
    let proposed=false;
    for(const part of sentence.split(/[，]|,(?=\s)/u)){
      proposed ||= conditional.test(part);
      if(proposed||future.test(part)||denied.test(part)||preference.test(part)||observed.test(part))continue;
      const cue=scanAnswer(part);
      if(cue.individual)clues.action=cue.individual;
      const outcome=cue.change||cue.result||find(part,result);
      if(outcome)clues.outcome=outcome;
    }
  }
  return clues;
}
export function answerClues(entry){
  if(entry?.mode!=="type"||!entry.text?.trim()||isUncertain(entry))return {};
  const text=entry.text.trim(),cue=scanAnswer(text);
  const proposal=cue.future&&!denied.test(cue.future.text)?cue.future:find(text,step);
  const verified=cue.noProof?null:cue.source||cue.metric||find(text,review);
  const citation=entry.citedMaterial?.detail;
  const at=citation?text.indexOf(citation):-1;
  const items={
    ...pastClues(text),
    team:cue.team,observe:cue.observer||find(text,observed),learning:cue.learning&&!denied.test(cue.learning.text)?cue.learning:null,
    interest:find(text,preference),intent:find(text,future),
    course:find(text,link),listener:find(text,invite),joint:find(text,groupStep),
    reflection:cue.reflection,limit:cue.constraint,reason:find(text,reason),
    plan:proposal,check:verified&&!denied.test(verified.text)?verified:null,reply:find(text,respond),
    quality:find(text,quality),ask:find(text,ask),close:find(text,thanks),
    detail:citation&&(at>=0||text.length<=84)?{text,index:Math.max(0,at)}:null,
    first:cue.noExperience||cue.deniedRole,problem:cue.challenge
  };
  const clues={};
  for(const [kind,part] of Object.entries(items)){
    if(!part||!text.includes(part.text))continue;
    clues[kind]=excerpt(part);
  }
  return clues;
}
