// Test des echten Servers mit drei Spielern
const F='https://yqkzkzdywgosmamvpwvn.supabase.co/functions/v1/firma';const post=async b=>{const r=await fetch(F,{method:'POST',body:JSON.stringify(b)});return r.json()};
let bad=0;const ok=(c,n)=>{console.log(c?'ok  ':'FEHL',n);if(!c)bad++};
const a=await post({o:'create',name:'TestAnna',pin:'1234'});ok(a.token,'Welt anlegen');const code=a.v.code;console.log(code);
const b=await post({o:'join',code,name:'TestBen',pin:'2222'}),c=await post({o:'join',code,name:'TestCem',pin:'3333'});ok(b.token&&c.token,'Beitreten');
ok((await post({o:'join',code,name:'TestDora',pin:'4444'})).err,'vierter abgelehnt');
ok((await post({o:'join',code,name:'TestBen',pin:'9999'})).err==='Falscher PIN','falscher PIN');
ok((await post({o:'join',code,name:'TestBen',pin:'2222'})).token,'richtiger PIN');
const cmd=(p,x)=>post({o:'cmd',token:p.token,c:x});
ok(!(await cmd(a,{o:'roles',r:['L']})).err&&!(await cmd(b,{o:'roles',r:['M']})).err&&!(await cmd(c,{o:'roles',r:['S']})).err,'Rollen');
ok((await cmd(c,{o:'roles',r:['M']})).err,'vergebene Rolle');
ok((await post({o:'cmd',token:code+'.'+a.v.me.id+'.falsch'})).out,'fremdes Token');
let r=await cmd(a,{o:'act',a:'coup',tg:'ve'});ok(r.err,'Putsch ohne Rang: '+r.err);
r=await cmd(a,{o:'act',a:'watch',tg:'bassey'});ok(!r.err&&r.v.run.length===1,'Aktion');
r=await cmd(a,{o:'act',a:'watch',tg:'__proto__'});ok(r.err,'kaputtes Ziel: '+r.err);
r=await cmd(a,{o:'speed',v:5});ok(!r.err&&r.v.speed!==5,'5x noch nicht');await cmd(b,{o:'speed',v:5});r=await cmd(c,{o:'speed',v:5});ok(r.v.speed===5,'5x gemeinsam');
let ev;for(let i=0;i<30&&!ev;i++){await new Promise(z=>setTimeout(z,1500));const q=await Promise.all([cmd(a),cmd(b),cmd(c)]);ok(q.every(x=>x.v),'gleichzeitige Abfrage');ev=q[0].v.evs[0];if(q[0].v.speed<4)await cmd(a,{o:'speed',v:4})}
ok(ev,'Ereignis '+ev?.id);
r=await cmd(a,{o:'msg',x:'<b>geheim</b>',to:b.v.me.id});const vc=(await cmd(c)).v;ok(!vc.msg.length,'private Nachricht bleibt privat');ok(!JSON.stringify(vc).includes('"hash"')&&vc.players.every(p=>!p.sec),'keine Geheimnisse in der Ansicht');
// Freigabe: M-Option suchen oder Hilfsaktion mit fremder Rolle
const E=await import('../src/engine.js');let done=false;for(const e of(await cmd(a)).v.evs){const i=E.EV[e.id].o.findIndex(o=>(o.r&&o.r!=='L')||o.a);if(i<0)continue;r=await cmd(a,{o:'opt',e:e.id,i});if(r.err)continue;const x=r.v.appr[0];ok(x,'Freigabe angefragt');const who=[b,c].find(p=>p.v.me.id===x.to),oth=[b,c].find(p=>p!==who);ok((await cmd(oth,{o:'appr',id:x.id,d:'ok'})).err,'nur der Gefragte');await cmd(who,{o:'appr',id:x.id,d:'no'});r=await cmd(a,{o:'appr',id:x.id,d:'again'});ok(!r.err,'erneut senden');r=await cmd(a,{o:'appr',id:x.id,d:'other'});ok(r.v.appr.find(q=>q.id===x.id).to===oth.v.me.id,'anderen fragen');r=await cmd(a,{o:'appr',id:x.id,d:'code'});ok(!r.err&&r.v.me.codes===2,'Code benutzt');done=true;break}
if(!done)console.log('keine Freigabe-Option offen');
const t1=(await cmd(a)).v.t;await new Promise(z=>setTimeout(z,40000));const t2=(await cmd(a)).v.t;ok((t2-t1)<=16e3*5*1440,'Zeit steht ohne Spieler: '+((t2-t1)/864e5).toFixed(2)+' Tage');
console.log(bad?bad+' Fehler':'alles ok',code);
