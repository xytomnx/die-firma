// Testet ein Update an einer lokalen Kopie einer echten Welt (Pfad als Argument, Datei liegt NICHT im Repo)
import fs from 'fs';import * as E from '../src/engine.js';
const f=process.argv[2];if(!f){console.log('Pfad fehlt');process.exit(1)}
const S0=JSON.parse(fs.readFileSync(f,'utf8')).state,S=structuredClone(S0);
const pick=s=>JSON.stringify({ch:s.ch,kr:Object.fromEntries(Object.entries(s.kr||{}).map(([k,v])=>[k,v&&v.f])),b:s.b,s:s.s,e:s.e,g:s.g,L:s.L,M:s.M,S:s.S,oil:s.oil,mood:s.mood,net:s.net,spies:(s.spies||[]).map(x=>x.n),pe:Object.fromEntries(Object.entries(s.pe).filter(([k])=>s0pe.includes(k)).map(([k,v])=>[k,[v.know,v.st,v.loy]])),at:Object.fromEntries(Object.entries(s.at).filter(([k])=>s0at.includes(k))),t:s.t,players:s.players.map(p=>p.id+p.roles)});
const s0pe=Object.keys(S0.pe),s0at=Object.keys(S0.at);
const now=S.last||S.t;const before=pick(S0);
for(const p of S.players)E.view(S,p.id,now);
const after=pick(S);let ok=before===after;
console.log(ok?'ok Fortschritt unverändert nach Migration':'FEHLER Fortschritt verändert');
if(!ok){const a=JSON.parse(before),b=JSON.parse(after);for(const k in a)if(JSON.stringify(a[k])!==JSON.stringify(b[k]))console.log(' Unterschied:',k)}
const v=E.view(S,S.players[0].id,now);const nL=Object.keys(S.at).length,nP=Object.keys(S.pe).length;console.log('Länder',nL,'Personen',nP);
// weiterspielen
let t=now,err=0;try{for(let i=0;i<1500;i++){t+=10000;for(const p of S.players)p.seen=t;S.speed=2;E.tick(S,t);if(i%100==0)for(const p of S.players){const x=E.view(S,p.id,t);if(/undefined|NaN/.test(JSON.stringify(x.log.slice(-5))))throw 'Text'}}}catch(e){err=1;console.log('FEHLER beim Weiterspielen',e)}
if(!err)console.log('ok weitergespielt bis',new Date(S.t).toISOString().slice(0,10));
process.exit(ok&&!err?0:1)
