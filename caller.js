const KEY='oche-caller-v1';
let settings={enabled:true,volume:0.85};
try{settings={...settings,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
export const callerSettings=()=>({...settings});
const available=new Set([0,1,2,3,4,5,6,7,8,9,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,174,175,177,180]);
let audio=null;
export function configureCaller(p){settings={...settings,...p};try{localStorage.setItem(KEY,JSON.stringify(settings))}catch{}if(audio){audio.volume=settings.volume;if(!settings.enabled){audio.pause();audio=null;}}}
function play(name){if(!settings.enabled)return;try{if(audio)audio.pause();audio=new Audio(new URL('./caller-audio/'+name+'.wav',import.meta.url));audio.volume=settings.volume;audio.play().catch(()=>{});}catch{}}
export function speakCaller(text){if(/eighty/i.test(text))play(180);}
export function announceVisit(v,after,config){const score=v.bust?0:v.score;if(available.has(score))play(score);}
