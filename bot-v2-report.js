import {calibrateBot,simulateBot,botVisit,evaluate,rng} from '../dist/engine.js';
const report=[];
for(const target of [20,30,41,50,60,70,80,100]){
 const bot=calibrateBot({model:2,target,doubles:25,variance:10,tempo:1200});
 const result=simulateBot(bot,{legs:3000,seed:889});
 const random=rng(317),scores=[];let legal=true;
 for(let i=0;i<5000;i++){const v=botVisit(501,bot,'double',random);const check=evaluate(501,v.detail);legal&&=check.score===v.score&&check.darts===3;scores.push(v.score);}
 scores.sort((a,b)=>a-b);const mean=scores.reduce((a,b)=>a+b,0)/scores.length;
 report.push({target,doublesTarget:25,variance:10,strength:bot.strength,...result,scoringSamples:scores.length,scoringMin:scores[0],scoringP05:scores[250],scoringMedian:scores[2500],scoringP95:scores[4750],scoringMax:scores.at(-1),scoringSD:Math.sqrt(scores.reduce((a,b)=>a+(b-mean)**2,0)/scores.length),allLegal:legal});
}
const result={model:2,generated:new Date().toISOString(),note:'Independent bot simulations. Not Sebastian personal results.',report};
console.log(JSON.stringify(result,null,2));
for(const r of report){if(!r.allLegal||r.truncated||Math.abs(r.doubleRate-r.doublesTarget)>3)throw Error('Illegal or truncated bot simulation');if(r.target===41&&(Math.abs(r.average-41)>3||r.scoringMax-r.scoringMin>50))throw Error('41-average bot too erratic or poorly calibrated');}
