import * as E from '../src/engine.js';import fs from 'fs';
const d=+(process.argv[2]||200);const S=E.newWorld('SOLO',77,0);E.addPlayer(S,{id:'me',name:'Du',roles:['L','M','S']},0);let n=0,r=1;const R=()=>(r=r*16807%2147483647)/2147483647;
while(S.t<E.T0+d*E.DAY){n+=10000;S.players[0].seen=n;S.speed=4;E.tick(S,n);if(R()<.12&&S.evs.length>1){const v=S.evs[0];E.op(S,'me',{o:'opt',e:v.id,i:Math.floor(R()*E.EV[v.id].o.length)},n)}if(R()<.1){const a=['watch','dipl','recruit','bribe','front','tap','train','press','elect'][Math.floor(R()*9)];const k=Object.keys(E.ACTS[a].t==='p'?E.PERSONS:E.LANDS);E.op(S,'me',{o:'act',a,tg:k[Math.floor(R()*k.length)]},n)}}
S.b+=300;S.speed=0;fs.writeFileSync('test-out/mid.json',JSON.stringify(S));console.log(S.evs.length,S.run.length,S.spies.length,S.ch.n);
