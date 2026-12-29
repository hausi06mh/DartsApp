// Pure rules, statistics, bot and backup validation. No DOM or network.
export const VERSION=1;
export const fields=[{n:0,m:0,v:0,label:'Miss'},...Array.from({length:20},(_,i)=>[1,2,3].map(m=>({n:i+1,m,v:(i+1)*m,label:(m===1?'S':m===2?'D':'T')+(i+1)}))).flat(),{n:25,m:1,v:25,label:'Bull 25'},{n:25,m:2,v:50,label:'Bull 50'}];
const key=d=>`${d.n}:${d.m}`;
export function dart(n,m){const d=fields.find(d=>d.n===n&&d.m===m);if(!d)throw Error('Ungültiges Feld');return {...d};}
export function evaluate(rest,ds,out='double') {let r=rest,attempts=0;for(let i=0;i<ds.length;i++){const d=fields.find(f=>key(f)===key(ds[i]));if(!d)throw Error('Ungültiger Dart');if(ds[i].aimDouble===true||d.m===2)attempts++;r-=d.v;if(r<0||(out==='double'&&r===1)||(r===0&&out==='double'&&d.m!==2))return {score:0,rest,bust:true,finish:false,thrown:i+1,darts:3,attempts};if(r===0)return {score:rest,rest:0,bust:false,finish:true,thrown:i+1,darts:i+1,attempts};}return {score:rest-r,rest:r,bust:false,finish:false,thrown:ds.length,darts:ds.length,attempts};}
const routeCache=new Map();
export function route(rest,count=3,out='double') {const k=`${rest}/${count}/${out}`;if(routeCache.has(k))return routeCache.get(k);let result=null;if(count>0){const last=fields.find(d=>d.v===rest&&(out==='straight'||d.m===2));if(last)result=[last];else if(count>1){const leaves=[40,32,16,24,20,36,12,8,4,2];const priority=d=>d.m===1&&d.n<=20&&leaves.includes(rest-d.v)?leaves.indexOf(rest-d.v):-1;const preferred=[...fields].filter(d=>d.v>0&&d.m!==2).sort((a,b)=>rest<=60?((priority(a)<0?99:priority(a))-(priority(b)<0?99:priority(b))||a.m-b.m||b.v-a.v):b.v-a.v);for(const d of preferred){const r=rest-d.v;if(r<=1)continue;const sub=route(r,count-1,out);if(sub){result=[d,...sub];break;}}}}routeCache.set(k,result);return result;}
export function reachable(score,count=3){let s=new Set([0]);for(let i=0;i<count;i++){const next=new Set();for(const a of s)for(const d of fields)next.add(a+d.v);s=next;}return s.has(score);}
export function summaryVisit(rest,score,{darts=3,attempts=null,bust=false,out='double'}={}) {if(!Number.isInteger(darts)||darts<1||darts>3)throw Error('Dartzahl muss 1–3 sein');if(attempts!==null&&(!Number.isInteger(attempts)||attempts<0||attempts>darts))throw Error('Doppelversuche prüfen');if(bust)return {score:0,rest,bust:true,finish:false,thrown:darts,darts:3,attempts,detail:null};if(!Number.isInteger(score)||score<0||score>180||!reachable(score,darts))throw Error('Diese Aufnahme ist mit der Dartzahl unmöglich');const r=rest-score;if(r<0||(out==='double'&&r===1))throw Error('Bust: bitte „Überworfen“ wählen');const finish=r===0;if(finish&&!route(rest,darts,out))throw Error('Dieses Finish ist mit der Dartzahl unmöglich');if(finish&&out==='double'&&attempts!==null&&attempts<1)throw Error('Ein Double-Out braucht mindestens einen Doppelversuch');return {score,rest:r,bust:false,finish,thrown:darts,darts,attempts,detail:null};}
export function config(c={}){const x={start:501,mode:'bot',format:'fixed',length:3,unit:'legs',setsFormat:'first',setsLength:2,out:'double',names:['Sebastian','Oche Bot'],category:'bot',bot:{target:50,doubles:25,variance:25,tempo:900,strength:.3},...c};if(![301,501,701].includes(x.start)||!['solo','local','bot'].includes(x.mode)||!['fixed','first','best'].includes(x.format)||!['double','straight'].includes(x.out)||!Number.isInteger(x.length)||x.length<1||x.length>99||(x.format==='best'&&x.length%2===0))throw Error('Ungültige Match-Einstellungen');if(!['legs','sets'].includes(x.unit)||!['first','best'].includes(x.setsFormat)||!Number.isInteger(x.setsLength)||x.setsLength<1||x.setsLength>15||(x.setsFormat==='best'&&x.setsLength%2===0)||(x.unit==='sets'&&x.format==='fixed'))throw Error('Set-Matches brauchen First-to oder Best-of Legs und eine gültige Set-Anzahl');if(c.category===undefined)x.category=x.mode==='local'?'local':x.mode;if((x.mode==='bot'&&x.category!=='bot')||(x.mode==='solo'&&x.category!=='solo')||(x.mode==='local'&&!['local','tournament'].includes(x.category)))throw Error('Statistikgruppe passt nicht zum Spielmodus');if(!['bot','local','tournament','solo'].includes(x.category))throw Error('Ungültige Kategorie');if(!Array.isArray(x.names)||x.names.length!==2||x.names.some(n=>typeof n!=='string'||n.length>60))throw Error('Spielernamen prüfen');for(const [k,min,max] of [['target',20,100],['doubles',5,80],['variance',0,100],['tempo',0,5000],['strength',0,1]])if(!Number.isFinite(x.bot[k])||x.bot[k]<min||x.bot[k]>max)throw Error('Ungültige Bot-Einstellung');if(x.bot.minAverage!==undefined&&(!Number.isFinite(x.bot.minAverage)||!Number.isFinite(x.bot.maxAverage)||x.bot.minAverage<20||x.bot.maxAverage>100||x.bot.minAverage>x.bot.maxAverage))throw Error("Ungültiger Average-Bereich");return x;}
export function newMatch(c){return {id:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`,date:new Date().toISOString(),config:config(c),events:[]};}
export function state(match){
 const c=match.config,n=c.mode==='solo'?1:2;
 const s={rest:Array(n).fill(c.start),wins:Array(n).fill(0),setLegs:Array(n).fill(0),setsWon:Array(n).fill(0),set:1,player:0,leg:1,legDarts:Array(n).fill(0),done:false,legs:[],sets:[]};
 for(const e of match.events){
  if(s.done)throw Error('Match ist beendet');
  if(e.player!==s.player)throw Error('Falscher Spieler');
  const p=s.player,v=e.visit;
  if(v.rest!==s.rest[p]-v.score)throw Error('Inkonsistenter Rest');
  s.rest[p]=v.rest;s.legDarts[p]+=v.darts;
  if(v.finish){
   s.wins[p]++;s.setLegs[p]++;
   s.legs.push({winner:p,set:s.set,darts:[...s.legDarts],finish:v.score});
   if(c.unit==='sets'){
    const setOver=c.format==='first'?s.setLegs[p]>=c.length:s.setLegs[p]>c.length/2;
    if(setOver){s.setsWon[p]++;s.sets.push({winner:p,legs:[...s.setLegs]});s.done=c.setsFormat==='first'?s.setsWon[p]>=c.setsLength:s.setsWon[p]>c.setsLength/2;if(!s.done){s.set++;s.setLegs=Array(n).fill(0);}}
   }else{s.done=c.format==='fixed'?s.legs.length>=c.length:c.format==='first'?s.wins[p]>=c.length:s.wins[p]>c.length/2;}
   if(!s.done){s.leg++;s.rest=Array(n).fill(c.start);s.legDarts=Array(n).fill(0);s.player=(s.leg-1)%n;}
  }else s.player=(p+1)%n;
 }
 return s;
}
export function addVisit(match,visit){const s=state(match);if(s.done)throw Error('Match ist beendet');return {...match,events:[...match.events,{player:s.player,leg:s.leg,set:s.set,visit}]};}
export const CATEGORY_LABELS=['0–20','21–40','41–60','61–80','81–100','101–120','121–140','141–160','161–180'];
export function categoryOf(score){return CATEGORY_LABELS[Math.min(8,Math.max(0,Math.ceil(score/20)-1))];}
export function undo(match){let events=match.events.slice();if(match.config.mode==='bot'){while(events.length&&events.at(-1).player===1)events.pop();}events.pop();return {...match,events};}
export function stats(matches,player=0){const z={points:0,darts:0,average:null,firstPoints:0,firstDarts:0,firstNine:null,attempts:0,hits:0,totalHits:0,unknownVisits:0,knownVisits:0,checkoutVisits:0,finishVisits:0,legs:[],highest:0,categories:Object.fromEntries(CATEGORY_LABELS.map(k=>[k,0]))};for(const m of matches){const legCounts={};for(const e of m.events.filter(e=>e.player===player)){const v=e.visit,k=e.leg,used=legCounts[k]||0;z.points+=v.score;z.darts+=v.darts;const take=Math.min(v.darts,Math.max(0,9-used));if(take===v.darts){z.firstPoints+=v.score;z.firstDarts+=take;}else if(take>0&&v.detail){const prefix=evaluate(m.config.start,v.detail.slice(0,take),m.config.out);z.firstPoints+=v.bust?0:prefix.score;z.firstDarts+=take;}legCounts[k]=used+v.darts;if(v.finish&&m.config.out==='double')z.totalHits++;if(v.attempts===null)z.unknownVisits++;else{z.knownVisits++;z.attempts+=v.attempts;z.hits+=v.finish&&m.config.out==='double'?1:0;if(v.attempts>0){z.checkoutVisits++;z.finishVisits+=v.finish?1:0;}}if(v.finish){z.highest=Math.max(z.highest,v.score);z.legs.push({darts:legCounts[k],date:m.date,match:m.id,leg:k});}const sc=v.score;z.categories[categoryOf(sc)]++;}}z.average=z.darts?3*z.points/z.darts:null;z.firstNine=z.firstDarts?3*z.firstPoints/z.firstDarts:null;z.doubleRate=z.attempts?100*z.hits/z.attempts:null;z.checkoutRate=z.checkoutVisits?100*z.finishVisits/z.checkoutVisits:null;z.best=z.legs.length?Math.min(...z.legs.map(l=>l.darts)):null;return z;}
export function rng(seed=123){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
function legacyBotVisit(rest,b,out='double',random=Math.random){const ds=[],shift=(random()-.5)*b.variance/100*.5,p=Math.max(0,Math.min(1,b.strength+shift));let r=rest;for(let i=0;i<3;i++){const path=route(r,3-i,out);let target=path?.[0]||dart(20,3),d;const double=target.m===2;if(double){if(random()<b.doubles/100)d=target;else d=random()<.65?dart(target.n,1):dart(0,0);}else if(target.m===1&&path){d=random()<.8?target:dart(0,0);}else{const u=random(),v=random(),single=.12+.65*p;const order=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],idx=order.indexOf(target.n);d=u<p?target:v<single?dart(target.n,1):v<single+.18?dart(order[(idx+19)%20],1):v<single+.28?dart(order[(idx+1)%20],1):dart(0,0);}d={...d,aimDouble:double};ds.push(d);const v=evaluate(rest,ds,out);if(v.bust||v.finish)return {...v,detail:ds};r=v.rest;}return {...evaluate(rest,ds,out),detail:ds};}
// v2 conditions real, legal scoring visits on an adjustable band. No invented sums.
export function botVisit(rest,b,out='double',random=Math.random){
 if(b.model!==2||rest<=170)return legacyBotVisit(rest,b,out,random);
 const centre=12+148*b.strength,spread=18+b.variance*.5;
 let best=null,distance=Infinity;
 const proposal={...b,strength:Math.max(.02,Math.min(.98,(centre-15)/120))};
 for(let i=0;i<100;i++){
  const v=legacyBotVisit(rest,proposal,out,random),delta=Math.abs(v.score-centre);
  if(delta<=spread)return v;
  if(delta<distance){best=v;distance=delta;}
 }
 return best;
}
export function simulateBot(b,{legs=1000,seed=123,start=501,out='double'}={}){const random=rng(seed);let points=0,darts=0,attempts=0,hits=0,truncated=0;for(let l=0;l<legs;l++){let rest=start;for(let t=0;t<1000;t++){const v=botVisit(rest,b,out,random);points+=v.score;darts+=v.darts;attempts+=v.attempts;rest=v.rest;if(v.finish){hits++;break;}if(t===999)truncated++;}}return {legs,average:points/darts*3,doubleRate:hits/attempts*100,truncated};}
export function calibrateBot(b,start=501,out='double'){let lo=0,hi=1,best=.5,error=Infinity;for(let i=0;i<10;i++){const strength=(lo+hi)/2,r=simulateBot({...b,strength},{legs:700,start,out,seed:891}),delta=Math.abs(r.average-b.target);if(delta<error){error=delta;best=strength;}if(r.average<b.target)lo=strength;else hi=strength;}const strength=b.model===2?best:(lo+hi)/2;return {...b,strength};}
export function emptyData(){return {schema:VERSION,matches:[],active:null,training:[],camera:null,draft:null};}
export function validateData(raw){if(!raw||raw.schema!==VERSION||!Array.isArray(raw.matches)||!Array.isArray(raw.training)||raw.matches.length>20000||raw.training.length>20000)throw Error('Unbekanntes Sicherungsformat');const data=JSON.parse(JSON.stringify(raw));const ids=new Set();for(const m of [...data.matches,...(data.active?[data.active]:[])]){if(typeof m.id!=='string'||ids.has(m.id)||!Number.isFinite(Date.parse(m.date))||!Array.isArray(m.events)||m.events.length>100000)throw Error('Ungültiges Match');ids.add(m.id);m.config=config(m.config);let replay={...m,events:[]};for(const e of m.events){const s=state(replay);if(e.player!==s.player||e.leg!==s.leg||(e.set!==undefined&&e.set!==s.set))throw Error('Ungültige Ereignisfolge');const v=e.visit;let check;if(Array.isArray(v.detail)){if(v.detail.length<1||v.detail.length>3)throw Error('Darts prüfen');check={...evaluate(s.rest[s.player],v.detail,m.config.out),detail:v.detail};if(check.thrown!==v.detail.length)throw Error('Darts nach Legende');}else check=summaryVisit(s.rest[s.player],v.score,{...v,out:m.config.out});for(const k of ['score','rest','bust','finish','thrown','darts','attempts'])if(check[k]!==v[k])throw Error('Statistik inkonsistent');replay=addVisit(replay,check);}state(m);}for(const t of data.training){if(typeof t.id!=='string'||!Number.isFinite(Date.parse(t.date))||!Array.isArray(t.hits)||t.hits.length>20||t.hits.some(h=>!Number.isInteger(h)||h<0||h>3))throw Error('Ungültiges Training');}if(data.draft){const dr=data.draft;if(!data.active||dr.id!==data.active.id||!Array.isArray(dr.ds)||dr.ds.length<1||dr.ds.length>2)throw Error('Ungültige angefangene Aufnahme');const st=state(data.active);if(st.done||(data.active.config.mode==='bot'&&st.player===1))throw Error('Ungültiger Aufnahmestand');const ev=evaluate(st.rest[st.player],dr.ds,data.active.config.out);if(ev.bust||ev.finish)throw Error('Angefangene Aufnahme ist bereits beendet');}if(data.camera!==null&&data.camera!==undefined){if(!Array.isArray(data.camera)||data.camera.length!==4||data.camera.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>!Number.isFinite(x)||x<0||x>1)))throw Error('Ungültige Kalibrierung');}return data;}

// Select legal visits using feedback from the actual match, not only calibration.
export function controlledBotVisit(match,random=Math.random){
 const s=state(match),b=match.config.bot,rest=s.rest[1],out=match.config.out;
 const z=stats([match],1),lo=b.minAverage??Math.max(20,b.target-3),hi=b.maxAverage??Math.min(100,b.target+3),target=(lo+hi)/2;
 const desired=target*(z.darts+3)/3-z.points;
 const adjusted={...b,strength:Math.max(0,Math.min(1,b.strength+(desired-target)/148))};
 let best=null,cost=Infinity;
 for(let i=0;i<32;i++){
  const v=botVisit(rest,adjusted,out,random),avg=3*(z.points+v.score)/(z.darts+v.darts);
  const outside=Math.max(0,lo-avg,avg-hi);
  const c=(outside>0?10000+outside*100:0)+Math.abs(avg-target)*.25+random()*(2+b.variance/20);
  if(c<cost){best=v;cost=c;}
  if(outside===0&&i===0)return v;
 }
 const gap=v=>{const a=3*(z.points+v.score)/(z.darts+v.darts);return Math.max(0,lo-a,a-hi);};
 if(gap(best)>0){
  // Deterministic legal fallback, never change the recorded score or dart count.
  for(const a of fields)for(const d of fields)for(const f of fields){
   const ds=[a,d,f],v=evaluate(rest,ds,out);
   if(gap(v)<gap(best)){best={...v,detail:ds.slice(0,v.thrown)};if(gap(best)===0)return best;}
  }
 }
 return best;
}
