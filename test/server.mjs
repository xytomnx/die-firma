// Server lokal mit nachgebauter Datenbank testen (keine Live-Welten)
let h;const db=new Map();let T=Date.now();Date.now=()=>T;
globalThis.Deno={env:{get:k=>k==='SUPABASE_URL'?'http://db':'key'},serve:f=>{h=f}};
const rf=globalThis.fetch;globalThis.fetch=async(u,o={})=>{u=String(u);const q=new URL(u),code=(q.searchParams.get('code')||'').replace('eq.',''),ver=+(q.searchParams.get('ver')||'').replace('eq.','');const J=x=>new Response(JSON.stringify(x),{status:200,headers:{'content-range':'0-0/'+db.size}});
 if(!o.method||o.method==='GET'){if(q.searchParams.get('select')==='code')return J([]);const w=db.get(code);return J(w?[structuredClone(w)]:[])}
 if(o.method==='POST'){const w=JSON.parse(o.body);db.set(w.code,w);return new Response('',{status:201})}
 if(o.method==='PATCH'){const w=db.get(code);if(!w||w.ver!==ver)return J([]);Object.assign(w,JSON.parse(o.body));return J([w])}};
await import('../server/main.js');
const call=async b=>(await (await h(new Request('http://x',{method:'POST',body:JSON.stringify(b)}))).json());
const ok=(c,m)=>{if(!c){console.log('FEHLER',m);process.exit(1)}console.log('ok',m)};
let a=await call({o:'create',name:'Tom',pin:'1234',roles:['L']});ok(a.token,'Welt gegründet');const code=a.v.code;
let b=await call({o:'join',code,name:'Moritz',pin:'4321',roles:['S','M']});ok(b.token,'Zweiter Spieler');
ok(a.v.net&&a.v.rv&&Object.keys(a.v.rv).length===3,'Netz und Gegner im Zustand');
let r=await call({o:'cmd',token:a.token,c:{o:'net',l:'ng',k:'f'}});ok(!r.err&&r.v.bld.length===1,'Eigener Ausbau startet (Tarnfirma)');
r=await call({o:'cmd',token:a.token,c:{o:'net',l:'ng',k:'i'}});ok(!r.err&&r.v.appr.some(x=>x.k==='net'),'Fremder Ausbau braucht Freigabe');
let rb=await call({o:'cmd',token:b.token});const ap=rb.v.appr.find(x=>x.k==='net'&&x.st==='wait');ok(ap,'Freigabe kommt beim anderen an');
rb=await call({o:'cmd',token:b.token,c:{o:'appr',id:ap.id,d:'ok'}});ok(!rb.err&&rb.v.bld.length===2,'Freigabe startet Ausbau');
r=await call({o:'cmd',token:a.token,c:{o:'act',a:'watch',tg:'calloway'}});ok(!r.err&&r.v.appr.some(x=>x.k==='act'&&x.a==='watch'),'Überwachen ohne Rang-Sperre, mit Freigabe (fremde Rolle)');
r=await call({o:'cmd',token:b.token,c:{o:'act',a:'hunt',tg:'ve'}});ok(!r.err,'Gegnernetz angreifbar: '+(r.err||'gestartet'));
await call({o:'cmd',token:a.token,c:{o:'speed',v:4}});
for(let i=0;i<400;i++){T+=12000;await call({o:'cmd',token:a.token});await call({o:'cmd',token:b.token})}
r=await call({o:'cmd',token:a.token});const n=r.v.net.ng;ok(r.v.log.some(x=>/Tarnfirmen jetzt auf Stufe 1/.test(x.x))||n.f>=1,'Ausbau fertig auf dem Server: '+JSON.stringify(n));
ok(r.v.led.some(x=>/Unterhalt der Netze/.test(JSON.stringify(x))),'Unterhalt wird abgebucht');
ok(r.v.log.some(x=>/baut in .* ein Netz auf|aufgeflogen|Boden/.test(JSON.stringify(x))),'Gegner handeln');
console.log('Spielzeit',new Date(r.v.t).toISOString().slice(0,10));
