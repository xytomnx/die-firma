import * as E from '../src/engine.js';
const S=E.newWorld('T',123,0);E.addPlayer(S,{id:'a',name:'A',roles:['L']},0);E.addPlayer(S,{id:'b',name:'B',roles:['M','S']},0);
let n=0;for(let now=0;now<6e6;now+=5000){for(const p of S.players)p.seen=now;E.tick(S,now);if(S.speed<4)E.op(S,'a',{o:'speed',v:4},now);
 for(const v of[...S.evs])if(Math.random()<.3){E.op(S,Math.random()<.5?'a':'b',{o:'opt',e:v.id,i:Math.floor(Math.random()*E.EV[v.id].o.length)},now)}
 for(const x of[...S.appr])if(x.st==='wait')E.op(S,x.to,{o:'appr',id:x.id,d:Math.random()<.8?'ok':'no'},now);
 const ks=Object.keys(E.ACTS),a=ks[Math.floor(Math.random()*ks.length)];const tg=E.ACTS[a].t==='p'?Object.keys(E.PERSONS):Object.keys(E.LANDS);E.op(S,'a',{o:'act',a,tg:tg[Math.floor(Math.random()*tg.length)]},now);JSON.stringify(E.view(S,'a',now));n++}
console.log(n,new Date(S.t).toISOString(),S.b,S.s,S.e,S.g,S.ch.n,S.hist,JSON.stringify(S).length,S.log.slice(-5).map(x=>x.x),S.players.map(p=>p.xp));
