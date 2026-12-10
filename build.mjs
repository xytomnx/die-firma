import fs from 'fs';import esbuild from 'esbuild';
const isP=process.argv.includes('--check');
export function parseFx(s){const f={};for(const t of(s||'').trim().split(/\s+/).filter(Boolean)){let m;
 if(m=t.match(/^@([+-]\d+)$/))(f.at||={})['@']=+m[1];
 else if(m=t.match(/^(g|e|b|s|x|prog|L|M|S|oil|mood)([+-]\d+)$/))f[m[1]]=+m[2];
 else if(m=t.match(/^p([HBSK])([+-]\d+)$/))(f.pt||={})[m[1]]=+m[2];
 else if(m=t.match(/^([a-z]{2})([+-]\d+)$/))(f.at||={})[m[1]]=+m[2];
 else if(m=t.match(/^loy\.(\w+?)([+-]\d+)$/))(f.loy||={})[m[1]]=+m[2];
 else if(m=t.match(/^(know|dead|arr)\.(\w+)$/))(f[m[1]]||=[]).push(m[2]);
 else if(m=t.match(/^\+(\w+)$/))(f.set||=[]).push(m[1]);
 else if(m=t.match(/^-(\w+)$/))(f.clr||=[]).push(m[1]);
 else if(m=t.match(/^>(\w+):(\d+)$/))(f.next||=[]).push([m[1],+m[2]]);
 else if(t==='spy+')f.spy=1;else if(t==='spy-')f.spy=-1;
 else throw Error('fx? '+t)}return f}
export function parseEvents(src,file){const out=[];let e,o,r;src.split('\n').forEach((ln,i)=>{const l=ln.trim();if(!l||l.startsWith('//'))return;try{
 if(l[0]==='#'){const[id,n,land,op='']=l.slice(1).split('|').map(x=>x.trim());e={id,n,l:land,d:6,x:'',o:[],file};o=null;r=null;for(const t of op.split(/\s+/).filter(Boolean)){const[k,v]=t.split('=');
   if(['u','chain','inq','mp','noinq'].includes(k))e[k]=1;else if(['d','rk','w','rep','after','glow','slow'].includes(k))e[k]=+v;else if(k==='ch')e.ch=v;else if(k==='dyn')e.dyn=v;else if(['if','no','p'].includes(k))(e[k]||=[]).push(...v.split(','));else throw Error('kopf? '+t)}out.push(e)}
 else if(l[0]==='!'){const[x,f]=l.slice(1).split('|');e.idle={x:x.trim(),f:parseFx(f)}}
 else if(l[0]==='>'){const[lb,f='']=l.slice(1).split('|');o={l:lb.trim(),r_:[]};for(const t of f.split(/\s+/).filter(Boolean)){let m;if(m=t.match(/^c(\d+)$/))o.c=+m[1];else if(t==='bl')o.bl=1;else if(t==='a')o.a=1;else if(t==='spy')o.spy=1;else if(m=t.match(/^r([LMS])$/))o.r=m[1];else if(m=t.match(/^need\.(\w+)$/))o.need=m[1];else if(m=t.match(/^if=(\w+)$/))o.if=m[1];else throw Error('opt? '+t)}e.o.push(o)}
 else if(l[0]==='~'){const m=l.match(/^~\s*(\d+)?\s*(.*)$/),[x,f]=m[2].split('|');r={w:+(m[1]||100),x:x.trim(),f:parseFx(f)};o.r_.push(r)}
 else if(/^\+\d/.test(l)){const m=l.match(/^\+(\d+)\s+(.*)$/),[x,f]=m[2].split('|');(r.f.later||=[]).push([+m[1],x.trim(),parseFx(f)])}
 else e.x+=(e.x?' ':'')+l}catch(x){throw Error(`${file}:${i+1} ${x.message}: ${l}`)}});return out}
const all=fs.readdirSync('events').filter(f=>f.endsWith('.txt')).sort().flatMap(f=>parseEvents(fs.readFileSync('events/'+f,'utf8'),f.replace('.txt','')));
const IM=[['ship',/Schiff|U-Boot|Kreuzer|Flotte|Seeleute|Fischer|Marine|Kanal|Boot/],['tank',/Tanker|Reeder|Hafen/],['pipe',/Pipeline|Bohr|Ölfeld|Kraftwerk|Mine|Bergwerk|Damm/],['mil',/Panzer|Truppen|Grenze|General|Soldat|Armee|Manöver|Basis|Offizier/],['radar',/Radar|Rakete|Satellit|Pilot|Drohne|Funk/],['serv',/Netz|App|Programm|Hacker|Daten|Code|Verschlüsselung|Kabel|Algorithmus/],['press',/Zeitung|Redakt|Journalist|Film|Artikel|Video|Interview|Roman|Verlag/],['demo',/Menschen stehen|Demonstr|Streik|Volk|Wahl|Straße|Parteitag|Aufst/],['bank',/Konto|Bank|Geld|Börse|Million|Währung|Schein/],['cell',/Gefängnis|Zelle|Verhör|gefangen|verhaftet|Spitzel|Agent|Verräter/],['hotel',/Hotel|Wien|Ball|Dubai|Diplomat|Schweiz/]];
for(const e of all){const t=e.n+' '+e.x;e.im=(IM.find(([,r])=>r.test(t))||[['gov','hotel','gov','bank','radar'][[...e.id].reduce((a,c)=>a*7+c.charCodeAt(0),0)%5]])[0]}
fs.writeFileSync('src/imgs.gen.js','export default new Set('+JSON.stringify(fs.readdirSync('img').filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5)))+');\n');
fs.writeFileSync('src/events.gen.js','export default '+JSON.stringify(all)+';\n');
await esbuild.build({entryPoints:['server/main.ts'],bundle:true,format:'esm',minify:true,outfile:'server/main.js'});
if(fs.existsSync('src/app.js'))await esbuild.build({entryPoints:['src/app.js'],bundle:true,format:'iife',minify:true,target:['safari15','chrome100'],outfile:'app.js',loader:{'.json':'json'}});
console.log(all.length,'Ereignisse');
