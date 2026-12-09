import * as E from '../src/engine.js';
const N=+(process.argv[2]||60),YEARS=+(process.argv[3]||2);let seed=1;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const pk=a=>a[Math.floor(R()*a.length)];
const strat={
 idle:()=>{},
 random(S,now,ids){for(const v of[...S.evs])if(R()<.4)E.op(S,pk(ids),{o:'opt',e:v.id,i:Math.floor(R()*E.EV[v.id].o.length)},now);if(R()<.3){const a=pk(Object.keys(E.ACTS));E.op(S,pk(ids),{o:'act',a,tg:pk(Object.keys(E.ACTS[a].t==='p'?E.PERSONS:E.LANDS))},now)}},
 careful(S,now,ids){for(const v of[...S.evs]){const e=E.EV[v.id];const sc=o=>o.r_.reduce((a,r)=>a+r.w*((r.f.g||0)*1.5+E.OIL.reduce((x,l)=>x+(r.f.at?.[l]||0),0)),0)/o.r_.reduce((a,r)=>a+r.w,0)-(o.c||0)*.1;const i=e.o.map((o,i)=>[E.optWhy(S,o)?-99:sc(o),i]).sort((a,b)=>b[0]-a[0])[0][1];E.op(S,pk(ids),{o:'opt',e:v.id,i},now)}
  const tg=['ng','iq','kz'];if(S.b>90){const l=pk(['ng','iq','kz','ve']);E.op(S,ids[1],{o:'net',l,k:pk(['i','w'])},now);E.op(S,ids[0],{o:'net',l,k:pk(['f','u'])},now)}if(S.b>60)E.op(S,ids[0],{o:'act',a:'aid',tg:pk(tg)},now);if(S.b>40)E.op(S,ids[0],{o:'act',a:'dipl',tg:pk(tg)},now);if(S.g<55)E.op(S,ids[1],{o:'act',a:'press',tg:'us'},now);if(S.b>200)E.op(S,ids[0],{o:'up',k:pk(['slots','tech','shell','net'])},now)},
 hart(S,now,ids){for(const v of[...S.evs]){const e=E.EV[v.id];const sc=o=>o.r_.reduce((a,r)=>a+r.w*((r.f.g||0)*.3+E.OIL.reduce((x,l)=>x+(r.f.at?.[l]||0),0)+(r.f.pt?.B||0)*3),0)/o.r_.reduce((a,r)=>a+r.w,0);const i=e.id==='wahl_start'?1:e.o.map((o,i)=>[E.optWhy(S,o)?-99:sc(o),i]).sort((a,b)=>b[0]-a[0])[0][1];E.op(S,pk(ids),{o:'opt',e:v.id,i},now)}const tg=S.ch.id==='de'?'de':pk(['ng','iq','kz']);for(const a of['coup','elect','curr','bribe','black','watch','train','dipl']){const p=a==='curr'&&S.at[tg]>=50;if(!p&&R()<.3)E.op(S,pk(ids),{o:'act',a,tg:E.ACTS[a].t==='p'?pk(Object.keys(E.PERSONS).filter(p=>E.PERSONS[p][2]===tg)):tg},now)}if(S.g<35)E.op(S,ids[1],{o:'act',a:'press',tg:'us'},now)},
 aggro(S,now,ids){for(const v of[...S.evs]){const e=E.EV[v.id];let i=e.o.findIndex(o=>o.r==='M'||o.a);if(i<0)i=e.o.length-2;if(i<0)i=0;E.op(S,pk(ids),{o:'opt',e:v.id,i},now)}
  const tg=pk(['ng','iq','kz','ve']);for(const a of['coup','raid','elect','sabo','arm','kill','drill','bribe'])if(R()<.2)E.op(S,ids[1],{o:'act',a,tg:E.ACTS[a].t==='p'?pk(Object.keys(E.PERSONS).filter(p=>E.PERSONS[p][2]===tg)):tg},now)}};
const K=Object.keys(strat);const out={};for(const k of K){const o=out[k]={ch1:0,ch2:0,n:0,inq:0,b:0,g:0,e:0,rep:0,evs:0,xp:0,hist:0};
 for(let i=0;i<N;i++){const S=E.newWorld('T',1000+i*77,0),ids=['a','b'];E.addPlayer(S,{id:'a',name:'A',roles:['L']},0);E.addPlayer(S,{id:'b',name:'B',roles:['M','S']},0);let now=0,inq=0,was=false;const seen=[];const orig=S.seen;
  let lastEv=new Set;while(S.t<E.T0+YEARS*365*E.DAY){now+=10000;for(const p of S.players)p.seen=now;if(S.speed<4)E.op(S,'a',{o:'speed',v:4},now);E.tick(S,now);for(const v of S.evs)if(!lastEv.has(v.id+v.t)){lastEv.add(v.id+v.t);seen.push(v.id)}
   if(now%30000===0)strat[k](S,now,ids);for(const x of[...S.appr])if(x.st==='wait'&&x.to!=='stab')E.op(S,x.to,{o:'appr',id:x.id,d:R()<.85?'ok':'no'},now);
   if(S.inq&&!was)inq++;was=!!S.inq;if(!Number.isFinite(S.b+S.g+S.e+S.s)||S.g<0||S.g>100)throw Error('Werte '+k)}
  o.n++;o.ch1+=!!S.hist?.[0]?.win;o.ch2+=!!S.hist?.[1]?.win;o.hist+=S.hist?.length||0;o.inq+=inq;o.b+=S.b;o.g+=S.g;o.e+=S.e;o.evs+=seen.length;o.rep+=1-new Set(seen).size/seen.length;o.xp+=S.players[0].xp}
 for(const q in o)if(q!=='n')o[q]=+(o[q]/o.n).toFixed(2)}
console.table(out);
