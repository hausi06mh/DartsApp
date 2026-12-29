import {fields,summaryVisit} from './engine.js';
export const onDouble=rest=>rest===50||(rest>=2&&rest<=40&&rest%2===0);
// Enumerate possible checkout-double counts; never reconstruct an actual route.
export function doubleOptions(rest,score,{darts=3,bust=false,out='double'}={}){
 if(!Number.isInteger(darts)||darts<1||darts>3)return [];
 const target=rest-score,memo=new Map();
 function scan(r,left){
  if(!left)return !bust&&r===target?1:0;
  if(!bust&&(r<target||r-target>60*left))return 0;
  const key=r+':'+left;if(memo.has(key))return memo.get(key);
  let mask=0;const chance=out==='double'&&onDouble(r);
  for(const d of fields){
   const next=r-d.v,isBust=next<0||(out==='double'&&(next===1||(next===0&&d.m!==2)));
   let tail=0,finished=false;
   if(isBust){if(bust&&left===1)tail=1;}
   else if(next===0){if(!bust&&target===0&&left===1){tail=1;finished=out==='double';}}
   else tail=scan(next,left-1);
   if(finished)mask|=tail<<1;
   else mask|=chance?(tail|(tail<<1)):tail;
  }
  memo.set(key,mask);return mask;
 }
 const mask=scan(rest,darts);return [0,1,2,3].filter(n=>mask&(1<<n));
}
export function needsDoubleQuestion(rest,score,out='double'){
 if(out!=='double')return false;
 return doubleOptions(rest,score,{out}).some(n=>n>0);
}
export function completeVisit(rest,score,options={}){
 const visit=summaryVisit(rest,score,options);
 const counts=doubleOptions(rest,score,options);
 if(!counts.length)throw Error('Diese Aufnahme ist mit der Dartzahl nicht möglich.');
 if(visit.attempts!==null&&!counts.includes(visit.attempts))throw Error('So viele Checkout-Doppelversuche sind mit dieser Aufnahme nicht möglich.');
 return visit;
}
