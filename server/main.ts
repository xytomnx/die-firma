// Supabase Edge Function "firma". Einziger Zugang zu den Welten; prüft Name, PIN und Sitzung selbst.
import * as E from "../src/engine.js";
const U=Deno.env.get("SUPABASE_URL")!,K=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H={apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"};
const C={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"content-type,apikey,authorization","Access-Control-Allow-Methods":"POST,OPTIONS"};
const out=(x:unknown,s=200)=>new Response(JSON.stringify(x),{status:s,headers:{...C,"Content-Type":"application/json"}});
const hex=(b:ArrayBuffer|Uint8Array)=>[...new Uint8Array(b as ArrayBuffer)].map(x=>x.toString(16).padStart(2,"0")).join("");
const rand=(n:number)=>hex(crypto.getRandomValues(new Uint8Array(n)));
const sha=async(s:string)=>hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
async function kdf(pin:string,salt:string){const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(salt),iterations:60000},k,256))}
async function get(code:string){const r=await fetch(`${U}/rest/v1/worlds?code=eq.${encodeURIComponent(code)}&select=*`,{headers:H});if(!r.ok)throw Error("db "+r.status);return(await r.json())[0]}
async function put(w:any){const r=await fetch(`${U}/rest/v1/worlds?code=eq.${w.code}&ver=eq.${w.ver}`,{method:"PATCH",headers:{...H,Prefer:"return=representation"},body:JSON.stringify({state:w.state,auth:w.auth,ver:w.ver+1,updated:new Date().toISOString()})});if(!r.ok)throw Error("db "+r.status);return(await r.json()).length===1}
const AB="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const clean=(s:unknown)=>String(s??"").replace(/[^\p{L}\p{N} _.-]/gu,"").trim().slice(0,16);
async function change(code:string,f:(w:any)=>Promise<any>){for(let i=0;i<7;i++){const w=await get(code);if(!w)return{err:"Diese Welt gibt es nicht"};const r=await f(w);if(r?.err&&!r.save)return r;if(await put(w))return r;await new Promise(z=>setTimeout(z,40+Math.random()*120*(i+1)))}return{err:"Bitte noch einmal versuchen"}}
async function token(w:any,id:string){const t=rand(24),a=w.auth[id];a.tok=[...(a.tok||[]),await sha(t)].slice(-6);return`${w.code}.${id}.${t}`}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:C});
 if(req.method!=="POST")return out({err:"POST"},405);
 try{
  const raw=await req.text();if(raw.length>4000)return out({err:"Zu lang"},413);
  const b=JSON.parse(raw),now=Date.now();
  if(b.o==="create"||b.o==="join"){
   const name=clean(b.name),pin=String(b.pin||""),roles=(Array.isArray(b.roles)?b.roles:[]).filter((r:string)=>["L","M","S"].includes(r));
   if(name.length<2)return out({err:"Der Name braucht mindestens zwei Zeichen"});if(!/^\d{4,8}$/.test(pin))return out({err:"Der PIN braucht 4 bis 8 Ziffern"});
   const salt=rand(12),hash=await kdf(pin,salt),id=rand(4);
   if(b.o==="create"){
    const cnt=await fetch(`${U}/rest/v1/worlds?select=code`,{headers:{...H,Prefer:"count=exact",Range:"0-0"}});await cnt.body?.cancel();if(+(cnt.headers.get("content-range")||"/0").split("/")[1]>300)return out({err:"Zu viele Welten"});
    const code=[...crypto.getRandomValues(new Uint8Array(6))].map(x=>AB[x%AB.length]).join("");
    const S=E.newWorld(code,crypto.getRandomValues(new Int32Array(1))[0],now);E.addPlayer(S,{id,name,roles},now);
    const w:any={code,state:S,auth:{[id]:{salt,hash}},ver:1};const t=await token(w,id);
    const r=await fetch(`${U}/rest/v1/worlds`,{method:"POST",headers:H,body:JSON.stringify(w)});if(!r.ok)throw Error("db "+r.status+" "+await r.text());return out({token:t,v:E.view(S,id,now)})}
   const code=clean(b.code).toUpperCase();
   return out(await change(code,async w=>{const S=w.state,ex=S.players.find((p:any)=>p.name.toLowerCase()===name.toLowerCase());
    if(ex){const a=w.auth[ex.id];if(a.lock>now)return{err:"Zu viele Versuche. Warte fünf Minuten."};if(await kdf(pin,a.salt)!==a.hash){a.fails=(a.fails||0)+1;if(a.fails>=5){a.lock=now+3e5;a.fails=0}return{err:"Falscher PIN",save:1}}a.fails=0;const t=await token(w,ex.id);E.op(S,ex.id,{o:"ping"},now);E.tick(S,now);return{token:t,v:E.view(S,ex.id,now)}}
    if(S.players.length>=3)return{err:"Diese Welt hat schon drei Spieler"};
    E.addPlayer(S,{id,name,roles:roles.filter((r:string)=>!S.players.some((p:any)=>p.roles.includes(r)))},now);w.auth[id]={salt,hash};const t=await token(w,id);return{token:t,v:E.view(S,id,now)}}))}
  if(b.o==="cmd"){const[code,id,t]=String(b.token||"").split(".");if(!code||!id||!t)return out({err:"Nicht angemeldet",out:1});const th=await sha(t);
   return out(await change(code,async w=>{if(!w.auth[id]?.tok?.includes(th))return{err:"Nicht angemeldet",out:1};const S=w.state;E.op(S,id,{o:"ping"},now);E.tick(S,now);const e=b.c?E.op(S,id,b.c,now):"";return{...(e?{err:e,save:1}:{}),v:E.view(S,id,now)}}))}
  return out({err:"Unbekannt"},400)
 }catch(e){console.error(e);return out({err:"Serverfehler"},500)}
});
