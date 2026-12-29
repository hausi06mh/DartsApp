import {calibrateBot,simulateBot} from '../dist/engine.js';
const report=[];
for(const target of [20,30,40,50,60,70,80,100]){const b=calibrateBot({target,doubles:25,variance:25,tempo:0});const r=simulateBot(b,{legs:3000,seed:5521});report.push({target,doublesTarget:25,strength:b.strength,...r});}
for(const doubles of [5,10,40,60,80]){const b=calibrateBot({target:50,doubles,variance:50,tempo:0});report.push({target:50,doublesTarget:doubles,strength:b.strength,...simulateBot(b,{legs:3000,seed:481})});}
console.log(JSON.stringify({generated:new Date().toISOString(),note:'Simulation only; not Sebastian personal results. Extreme target combinations can saturate.',report},null,2));
for(const r of report){if(r.truncated)throw Error('Bot-Legs nicht beendet');if(Math.abs(r.doubleRate-r.doublesTarget)>3)throw Error('Doppelziel stark verfehlt');if(r.strength>.005&&r.strength<.995&&Math.abs(r.average-r.target)>5)throw Error('Kalibriertes Averageziel stark verfehlt');}
