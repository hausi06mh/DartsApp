const KEY='oche-caller-v1';
let settings={enabled:true,volume:0.85};
try{settings={...settings,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
export const callerSettings=()=>({...settings});
const available=new Set([0,1,2,3,4,5,6,7,8,9,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,174,175,177,180]);
let audio=null;
export function configureCaller(p){settings={...settings,...p};try{localStorage.setItem(KEY,JSON.stringify(settings))}catch{}if(audio){audio.volume=settings.volume;if(!settings.enabled){audio.pause();audio=null;}}}
function play(name,force=false){if(!settings.enabled&&!force)return;try{if(audio)audio.pause();const current=new Audio(new URL('./'+name+'.wav',import.meta.url));audio=current;current.volume=settings.volume|| (force?0.85:0);current.play().catch(err=>{console.warn('Caller:',err);if(force)alert('Audio konnte nicht abgespielt werden: '+err.message);});}catch(err){if(force)alert('Caller: '+err.message);}}
export function speakCaller(text){if(/eighty/i.test(text))play(180,true);}
export function announceVisit(v,after,config){const score=v.bust?0:v.score;if(available.has(score))play(score);}
