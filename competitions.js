import {state,stats} from './engine.js';
export const bands=[[85,100],[75,85],[65,75],[58,65],[52,58],[47,52],[43,47],[35,43]];
export const leagueNames=['World Elite','Professional League','Masters League','Championship','Premier Division','Challenger League','National League','Rookie League'];
const first=['James','Liam','Noah','Oliver','Jack','Finn','Lucas','Ethan','Ben','Max','Daniel','Alex','Tom','Felix','Oscar','Harry','Leo','Adam','Ryan','Sam','Nathan','Josh','Dylan','Charlie','Theo','David','Paul','Leon','Henry','Aaron'];
const last=['Morgan','Reed','Bennett','Walker','Hayes','Brooks','Foster','Miller'];
export const uid=()=>crypto.randomUUID();
export function roster(n,lo,hi,human=true){return Array.from({length:n},(_,i)=>({id:uid(),name:human&&i===0?'Sebastian':`${first[i%first.length]} ${last[Math.floor(Math.random()*last.length)]}`,human:human&&i===0,min:lo,max:hi}));}
export function fixtures(p,rounds=1){const ids=p.map(x=>x.id);if(ids.length%2)ids.push(null);const n=ids.length, out=[];for(let r=0;r<rounds;r++){let ring=[...ids];for(let d=0;d<n-1;d++){for(let i=0;i<n/2;i++){let a=ring[i],b=ring[n-1-i];if(a&&b)out.push({id:uid(),a:r%2?b:a,b:r%2?a:b,day:r*(n-1)+d+1});}ring.splice(1,0,ring.pop());}}return out;}
export function migrateDays(c){if(c.kind==='cup'||c.fixtures.every(f=>f.day))return;const old=[...c.fixtures];for(const f of fixtures(c.players,c.rounds)){let i=old.findIndex(x=>!x.day&&x.a===f.a&&x.b===f.b);if(i<0)i=old.findIndex(x=>!x.day&&x.a===f.b&&x.b===f.a);if(i>=0)old[i].day=f.day;} }
export function ensureWorld(c){if(c.kind!=='career')return;c.world??={};for(let d=1;d<=8;d++){if(d===c.division)continue;if(!c.world[d]){let players=roster(c.players.length,...c.bands[d-1],false);c.world[d]={players,fixtures:fixtures(players,c.rounds)};}}}
export function advanceWorld(c,day){ensureWorld(c);for(const l of Object.values(c.world||{}))for(const f of l.fixtures)if(f.day<=day&&!f.result)f.result=simulate(l.players.find(p=>p.id===f.a),l.players.find(p=>p.id===f.b),c);}
export function simulate(a,b,c,random=Math.random){let legs=[0,0],sets=[0,0],sl=[0,0];const av=[a,b].map(p=>p.min+random()*(p.max-p.min));while(c.unit==='sets'?Math.max(...sets)<c.sets:Math.max(...legs)<c.legs){const w=random()<1/(1+Math.exp((av[1]-av[0])/9))?0:1;legs[w]++;sl[w]++;if(c.unit==='sets'&&sl[w]>=c.legs){sets[w]++;sl=[0,0];}}return {legs,sets,av,winner:(c.unit==='sets'?sets:legs)[0]>(c.unit==='sets'?sets:legs)[1]?a.id:b.id,sim:true};}
export function standings(p,f){let rows=p.map(x=>({...x,played:0,w:0,l:0,lf:0,la:0,pts:0}));for(const m of f){if(!m.result)continue;for(const [i,id] of [m.a,m.b].entries()){let x=rows.find(p=>p.id===id);if(!x)continue;x.played++;x.lf+=m.result.legs[i];x.la+=m.result.legs[1-i];if(m.result.winner===id){x.w++;x.pts+=2;}else x.l++;}}return rows.sort((a,b)=>b.pts-a.pts||(b.lf-b.la)-(a.lf-a.la)||b.lf-a.lf||a.name.localeCompare(b.name));}
export function sync(c,matches){for(const f of [...c.fixtures,...(c.playoffs||[])]){if(!f.matchId)continue;const m=matches.find(x=>x.id===f.matchId);if(!m)continue;const s=state(m);if(!s.done){delete f.result;continue;}const human=c.players.find(p=>p.human),flip=f.b===human.id;const order=flip?[1,0]:[0,1],legs=order.map(i=>s.wins[i]),sets=order.map(i=>s.setsWon[i]);f.result={legs,sets,av:order.map(i=>stats([m],i).average),winner:(c.unit==='sets'?sets:legs)[0]>(c.unit==='sets'?sets:legs)[1]?f.a:f.b};}}
export function nextRound(c){const last=c.fixtures.filter(f=>f.round===c.round);if(!last.length||last.some(f=>!f.result))return;if(last.length===1){c.champion=last[0].result.winner;return;}c.round++;const w=last.map(f=>f.result.winner);for(let i=0;i<w.length;i+=2)c.fixtures.push({id:uid(),a:w[i],b:w[i+1],round:c.round});}

export function manualResult(f,c,a,b,la,lb){
 const parse=v=>{if(!/^\d+$/.test(String(v).trim()))throw Error('Bitte ganze, nichtnegative Zahlen eingeben');return Number(v);};
 a=parse(a);b=parse(b);const target=c.unit==='sets'?c.sets:c.legs;
 if(Math.max(a,b)!==target||Math.min(a,b)>=target)throw Error('Ungültiges Ergebnis: First to '+target);
 let legs=[a,b],sets=[0,0];
 if(c.unit==='sets'){sets=[a,b];legs=[parse(la),parse(lb)];if(legs[0]<a*c.legs||legs[0]>a*c.legs+b*(c.legs-1)||legs[1]<b*c.legs||legs[1]>b*c.legs+a*(c.legs-1))throw Error('Legzahlen passen nicht zum Set-Ergebnis');}
 return {legs,sets,av:[null,null],winner:a>b?f.a:f.b,manual:true};
}
