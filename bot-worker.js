import {calibrateBot,simulateBot} from './engine.js';
self.onmessage=event=>{try{const {bot,start,out}=event.data;const calibrated=calibrateBot(bot,start,out);calibrated.check=simulateBot(calibrated,{legs:600,seed:514,start,out});self.postMessage({bot:calibrated});}catch(e){self.postMessage({error:e.message});}};
