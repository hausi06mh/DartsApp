import test from 'node:test';import assert from 'node:assert/strict';
import {botVisit,evaluate,rng} from '../dist/engine.js';
const base={model:2,target:41,doubles:25,variance:10,strength:.29};
function scores(b){const random=rng(317);return Array.from({length:2000},()=>{const v=botVisit(501,b,'double',random);assert.equal(evaluate(501,v.detail).score,v.score);return v.score;});}
const sd=xs=>{const mean=xs.reduce((a,b)=>a+b,0)/xs.length;return Math.sqrt(xs.reduce((a,b)=>a+(b-mean)**2,0)/xs.length);};
test('quiet 41-average bot uses legal scoring visits and excludes the 120/1 extremes',()=>{const xs=scores(base);assert.ok(Math.min(...xs)>=20);assert.ok(Math.max(...xs)<=85);assert.ok(sd(xs)<18);});
test('variance control actually changes the spread, and v1 stays backward compatible',()=>{const quiet=scores(base),wide=scores({...base,variance:100}),old=scores({...base,model:1});assert.ok(sd(wide)>sd(quiet)*2);assert.ok(sd(old)>sd(quiet)*2);});
