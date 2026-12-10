import {catOf,LANDS,OIL,PARTIES,PERSONS,SPIES0,SPYNAMES,ROLES,RANKS,RANKXP,ACTS,UPS,SECRETS,CHAPS} from './data.js';
import {RES} from './results.js';
import EVENTS from './events.gen.js';
export {EVENTS};
export const DAY=864e5,RATE=1440,T0=Date.UTC(2027,0,4,8),ONLINE=25e3;
export const EV=Object.fromEntries(EVENTS.map(e=>[e.id,e]));
const cl=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const rnd=S=>{S.r=(S.r+0x6D2B79F5)|0;let t=Math.imul(S.r^S.r>>>15,1|S.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(S,a,b)=>a+Math.floor(rnd(S)*(b-a+1));
const pick=(S,a)=>a[Math.floor(rnd(S)*a.length)];
const nid=S=>(++S.n).toString(36);
export const attWord=a=>a<20?'feindlich':a<40?'abweisend':a<55?'unentschlossen':a<70?'offen':a<85?'verlässlich':'gefügig';
export const riskWord=r=>['','gering','mittel','hoch'][r];
export const pName=p=>PERSONS[p]?.[0]||p;
export const rankOf=p=>{let k=0;RANKXP.forEach((x,i)=>{if(p.xp>=x)k=i});return k};

export function newWorld(code,seed,now){
 const S={v:1,code,r:seed|0,n:0,t:T0,speed:1,last:now,v5:[],players:[],b:260,s:25,e:30,g:90,L:60,M:60,S:60,oil:70,mood:55,
 at:Object.fromEntries(Object.entries(LANDS).map(([k,l])=>[k,l[4]])),
 pe:Object.fromEntries(Object.entries(PERSONS).map(([k,p])=>[k,{loy:p[3],pw:p[4],know:[],st:''}])),
 spies:SPIES0.map((s,i)=>({id:'s'+i,n:s[0],land:s[1],loy:s[2],busy:0})),firms:[],up:{slots:0,net:0,tech:0,shell:0},
 run:[],evs:[],q:[],fl:{},seen:{},appr:[],msg:[],led:[],log:[],nextEv:T0+DAY*1.2,month:'2027-0',hot:{},ch:null,chn:0,inq:null,tr:{}};
 S.net={iq:{i:1,w:0,f:0,u:0},ng:{i:1,w:0,f:0,u:0},kz:{i:1,w:0,f:0,u:0},co:{i:1,w:0,f:0,u:0},gb:{i:0,w:1,f:0,u:0},de:{i:0,w:0,f:1,u:0}};S.bld=[];
 S.rv={ru:{ru:5,ve:2,kz:2,rs:1,cy:1},cn:{cn:5,pa:1,cd:2,id:1,za:1},ir:{ir:5,iq:2,lb:2}};
 startChapter(S);openEv(S,EV.o01);
 log(S,'Der Dienst hat eine neue Führung. Dein Vorgänger ist seit drei Tagen nicht erreichbar.');
 return S}
export function addPlayer(S,p,now){S.players.push({id:p.id,name:p.name,roles:p.roles||[],xp:0,codes:3,cy:2027,seen:now,cnt:{},sec:null,secDone:0,secAt:0});giveSecret(S,S.players.at(-1));log(S,`${p.name} tritt in den Dienst ein.`)}
export const holders=(S,r)=>S.players.filter(p=>p.roles.includes(r));
function log(S,x,k){S.log.push({t:S.t,x,k});if(S.log.length>160)S.log.splice(0,S.log.length-160)}
function led(S,x,a,acc,who){if(!a)return;S.led.push({t:S.t,x,a,acc,who});if(S.led.length>80)S.led.shift()}
const P=(S,id)=>S.players.find(p=>p.id===id);

// ---------- Folgen ----------
export const evl=v=>v.l||EV[v.id].l;
export const sub=(x,l,p)=>x.replaceAll('{L}',LANDS[l]?.[0]||'').replaceAll('{O}',LANDS[l]?.[1]||'').replaceAll('{P}',PERSONS[p]?.[0]||'die Person');
const fp=(f,p)=>{if(!f||!p)return f;const s=JSON.stringify(f);return s.includes('"P"')?JSON.parse(s.replaceAll('"P"',JSON.stringify(p))):f};
export function apply(S,f,pid,l){if(!f)return;if(f.prog&&S.ch.g==='prog')S.ch.prog=Math.max(0,S.ch.prog+f.prog);
 const prot=.75*(1-.1*S.up.shell);
 if(f.g)S.g=cl(S.g+(f.g<0?f.g*prot:f.g));
 for(const k of['e','L','M','S','mood'])if(f[k])S[k]=cl(S[k]+f[k]);
 if(f.oil)S.oil=cl(S.oil+f.oil,20,200);
 if(f.b){S.b=Math.max(-60,S.b+f.b);led(S,f.b>0?'Zusätzliche Mittel':'Folgekosten',f.b,'b')}
 if(f.s){S.s=Math.max(0,S.s+f.s);led(S,f.s>0?'Schwarzgeld':'Schwarzgeld verloren',f.s,'s')}
 if(f.x&&pid)xp(S,pid,f.x);
 for(const q in f.at||{}){const k=q==='@'?l||S.ch.land:q;if(k in S.at)S.at[k]=cl(S.at[k]+f.at[q])}
 for(const k in f.loy||{})S.pe[k].loy=cl(S.pe[k].loy+f.loy[k]);
 for(const k of f.know||[])reveal(S,k);
 for(const k of f.dead||[])S.pe[k].st='tot';
 for(const k of f.arr||[])S.pe[k].st='aus dem Spiel';
 for(const k of f.set||[])S.fl[k]=S.t;
 for(const k of f.clr||[])delete S.fl[k];
 for(const[id,d]of f.next||[])S.q.push({t:S.t+d*DAY,ev:id});
 for(const[d,x,ff]of f.later||[])S.q.push({t:S.t+d*DAY,x:l?sub(x,l):x,f:ff,l});
 if(f.spy>0)addSpy(S,pick(S,Object.keys(LANDS).filter(l=>l!=='us')));
 if(f.spy<0&&S.spies.length)loseSpy(S,pick(S,S.spies));
 if(f.pt&&S.ch?.id==='de')for(const k in f.pt)S.ch.pt[k]=cl(S.ch.pt[k]+f.pt[k],3,60)}
export const knows=(S,k,pid)=>{const x=S.pe[k];if(!S.players)return x.know;const me=P(S,pid);return x.know.filter(i=>x.cls?.[i]?!!me?.roles.includes(x.cls[i])||x.who?.[i]===pid:!x.who?.[i]||x.who[i]===pid)};
function reveal(S,k,pid,role){const p=S.pe[k],n=PERSONS[k][6].length;if(p.know.length<n){p.know.push(p.know.length);const i=p.know.length-1;if(role&&S.players.length>1&&PERSONS[k][6][i][0]==='*')(p.cls||={})[i]=role;else if(pid&&S.players.length>1)(p.who||={})[i]=pid;return PERSONS[k][6][p.know.length-1].replace('*','')}return''}
function addSpy(S,land){const used=S.spies.map(s=>s.n),n=SPYNAMES.find(x=>!used.includes(x)&&!S.fl['x_'+x])||'Agent '+(S.n+10);S.spies.push({id:nid(S),n,land,loy:60+S.up.net*8,busy:0});return n}
function loseSpy(S,s){S.spies=S.spies.filter(x=>x!==s);S.fl['x_'+s.n]=1;log(S,`Der Kontakt zu ${s.n} (${LANDS[s.land][1]}) ist abgerissen. Niemand rechnet mit seiner Rückkehr.`,'!')}
function xp(S,id,n){const p=P(S,id);if(!p)return;const a=rankOf(p);p.xp+=n;const b=rankOf(p);if(b>a)log(S,`${p.name} steigt auf: ${RANKS[b]}.`,'+')}
function xpAll(S,id,n){for(const p of S.players)xp(S,p.id,p.id===id?n:Math.ceil(n*.35))}

// ---------- Geheimaufträge ----------
const secVal=(S,p,m)=>({act:()=>p.cnt['a:'+m[2]]||0,actl:()=>p.cnt['l:'+m[2]]||0,deny:()=>p.cnt.deny||0,grant:()=>p.cnt.grant||0,code:()=>p.cnt.code||0,bud:()=>S.b,att:()=>S.at[m[2]],secr:()=>S.g,infl:()=>S.e,blk:()=>S.s,stand:()=>S[m[2]],know:()=>S.pe[m[2]].know.length})[m[1]]();
const CNT=['act','actl','deny','grant','code'];
export const secOf=p=>p.sec&&SECRETS[p.sec.r][p.sec.i];
export function secProg(S,p){const m=secOf(p);return m?Math.max(0,secVal(S,p,m)-(CNT.includes(m[1])?p.sec.base:0)):0}
function giveSecret(S,p){const rs=p.roles.length?p.roles:['S'],pool=[];for(const r of rs)SECRETS[r].forEach((m,i)=>{if((p.secSeen||[]).includes(r+i))return;if(!CNT.includes(m[1])&&secVal(S,p,m)>=m[3])return;if(['deny','grant','code'].includes(m[1])&&S.players.length<2)return;pool.push([r,i])});
 if(!pool.length){p.secSeen=[];return}
 const[r,i]=pick(S,pool);p.sec={r,i,base:0};p.sec.base=CNT.includes(SECRETS[r][i][1])?secVal(S,p,SECRETS[r][i]):0;(p.secSeen||=[]).push(r+i)}
function checkSecrets(S){for(const p of S.players){if(p.sec&&secProg(S,p)>=secOf(p)[3]){p.sec=null;p.secDone++;p.codes++;p.xp+=25;p.secAt=S.t+6*DAY;p.secMsg=S.t}else if(!p.sec&&S.t>=p.secAt)giveSecret(S,p)}}
const track=(S,pid,k)=>{const p=P(S,pid);if(p)p.cnt[k]=(p.cnt[k]||0)+1};

// ---------- Kapitel ----------
function startChapter(S){S.chn++;
 if(S.chn===1){S.ch={id:'oil',n:'Der Dollar',k:'Fünf Ölstaaten wollen ihr Öl nicht mehr in Dollar verkaufen. Bei der Abstimmung müssen mindestens drei von ihnen beim Dollar bleiben.',start:S.t,end:S.t+365*DAY};}
 else if(S.chn===2){S.ch={id:'de',n:'Die Wahl',k:'In Deutschland ist die Regierung zerbrochen. Neuwahlen. Entscheidet, wen ihr stützt, und sorgt dafür, dass diese Partei regiert.',start:S.t,end:S.t+210*DAY,pt:Object.fromEntries(Object.entries(PARTIES).map(([k,p])=>[k,p[2]])),back:''};S.q.push({t:S.t+DAY,ev:'wahl_start'})}
 else{const c=pick(S,CHAPS.filter(c=>c.id!==S.lastCh)),lands=c.lands.filter(l=>l!==S.lastLand),land=pick(S,lands.length?lands:c.lands),sub=x=>x.replaceAll('{L}',LANDS[land][0]);
  S.lastCh=c.id;S.lastLand=land;S.ch={id:c.id,gen:1,n:sub(c.n),k:sub(c.k),start:S.t,end:S.t+c.days*DAY,land,prog:0,need:c.need,g:c.g,min:c.min?c.g==='att'?Math.max(c.min,Math.min(90,S.at[land]+12)):c.min:0};if(c.hit)S.g=cl(S.g+c.hit,10)}
 log(S,`Neues Kapitel: ${S.ch.n}. ${S.ch.k}`,'K')}
export const coalition=pt=>{const o=Object.entries(pt).sort((a,b)=>b[1]-a[1]),g=[o[0][0]],bad=(a,b)=>[a,b].sort().join('')==='HK'||[a,b].sort().join('')==='HS';const tot=o.reduce((a,x)=>a+x[1],0);let sum=o[0][1];for(const[k,v]of o.slice(1)){if(sum>tot/2)break;if(g.some(x=>bad(x,k)))continue;g.push(k);sum+=v}return g};
function endChapter(S){const c=S.ch;let win=false,tx='';
 if(c.id==='oil'){const r=OIL.map(l=>[l,S.at[l]+ri(S,-3,3)+S.e/25>=55]);const y=r.filter(x=>x[1]);win=y.length>=3;tx=`Die Abstimmung ist vorbei. Beim Dollar bleiben: ${y.length?y.map(x=>LANDS[x[0]][0]).join(', '):'kein einziges Land'}. `+(win?'Der Dollar hält.':'Der Ölmarkt ordnet sich neu, ohne uns.');if(!win){S.b-=40;S.fl.dollarlost=S.t}else S.fl.dollarwon=S.t}
 else if(c.id==='de'){const co=coalition(c.pt),o=Object.entries(c.pt).sort((a,b)=>b[1]-a[1]);win=!!c.back&&co.includes(c.back);tx='Wahlabend in Berlin. '+o.map(([k,v])=>`${PARTIES[k][0]} ${Math.round(v*100/o.reduce((a,x)=>a+x[1],0))} %`).join(', ')+`. Es regiert: ${co.map(k=>PARTIES[k][0]).join(' mit ')}. `+(c.back?win?'Unsere Seite sitzt am Tisch.':'Unsere Seite sitzt in der Opposition.':'Wir haben niemanden gestützt. Niemand schuldet uns etwas.');S.at.de=cl(S.at.de+(win?12:c.back?-8:0));S.fl['gov_'+co[0]]=S.t}
 else{win=c.g==='att'?S.at[c.land]>=c.min:c.g==='prog'?c.prog>=c.need:S.g>=c.min;tx=`${c.n}: `+(win?'Das Ziel ist erreicht.':'Das Ziel ist verfehlt.')}
 log(S,tx,'K');
 if(win){S.b+=120;S.e=cl(S.e+8);led(S,'Sondermittel',120,'b');for(const p of S.players)xp(S,p.id,40)}else{S.e=cl(S.e-8);S.L=cl(S.L-8)}
 (S.hist||=[]).push({n:c.n,win,t:S.t});startChapter(S)}
export function chapterProg(S){const c=S.ch;if(c.id==='oil')return OIL.map(l=>[LANDS[l][0],attWord(S.at[l]),S.at[l]>=55,l]);
 if(c.id==='de')return Object.entries(c.pt).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[PARTIES[k][0],Math.round(v*100/Object.values(c.pt).reduce((a,b)=>a+b))+' %',k===c.back,'de']);
 if(c.g==='att')return[[LANDS[c.land][0],attWord(S.at[c.land])+', nötig: '+attWord(c.min),S.at[c.land]>=c.min,c.land]];
 if(c.g==='prog')return[['Fortschritt',`${c.prog} von ${c.need}`,c.prog>=c.need,c.land]];return[['Geheimhaltung',`${Math.round(S.g)} %, nötig: ${c.min} %`,S.g>=c.min]]}

// ---------- Aktionen ----------
export const slots=S=>3+S.up.slots;
export const spyCap=S=>4+S.up.net*2;
export function actWhy(S,p,id,tg){const a=ACTS[id];if(!a)return'Unbekannte Aktion';
 if(S.inq&&a.st>=3)return'Während der Untersuchung gesperrt';
 if(S.run.length>=slots(S))return'Alle Plätze belegt';
 if((a.bl?S.b+S.s:S.b)<a.c)return'Zu wenig Geld';
 if(tg){if(a.t==='p'){const x=S.pe[tg];if(!x)return'Unbekannt';if(x.st==='tot'||x.st==='aus dem Spiel'||x.st==='verschwunden')return'Nicht mehr erreichbar';if(id==='watch'&&x.know.length>=PERSONS[tg][6].length)return knows(S,tg,p.id).length<x.know.length?'Ein anderer weiß es':'Alles bekannt';if(id==='black'&&!knows(S,tg,p.id).length)return'Kein Material';if(id==='black'&&x.st==='erpresst'&&x.loy>=50)return'Bereits erpresst';if(id==='bribe'&&x.st==='gekauft'&&x.loy>=50)return'Bereits gekauft';if(id==='black'&&x.st==='erpresst'&&(x.pr||0)<=0&&x.loy>=50)return'';if(EL_ACTS.includes(id)&&!elOf(S,tg))return'Kein Kandidat einer anstehenden Wahl';if(['inflp','inflc'].includes(id)&&!infOwn(S).length)return'Kein Influencer in unserer Hand';if(['gestürzt','zurückgetreten'].includes(x.st)&&id!=='watch')return'Hat keine Macht mehr'}
  else{if(!LANDS[tg])return'Unbekannt';if(tg==='us'&&!['press','tap','front','dipl'].includes(id))return'Nicht im eigenen Land';if(id==='recruit'&&S.spies.length>=spyCap(S))return'Spitzelnetz voll';if(id==='front'&&nl(S,tg).f>=5)return'Voll ausgebaut';if(RIVACT.includes(id)&&!rvTop(S,tg))return'Kein fremdes Netz bekannt'}
  if(S.run.some(r=>r.a===id&&r.tg===tg))return'Läuft bereits';if(S.appr.some(x=>x.st==='wait'&&x.k==='act'&&x.a===id&&x.tg===tg))return'Wartet auf Freigabe'}
 return''}
const own=(p,r)=>p.roles.includes(r);
export const actNeeds=(S,p,id)=>{const a=ACTS[id];return !!(a.a||a.c>=50||!own(p,a.role))};
export const optNeeds=(S,p,o)=>!!(o.a||(o.c||0)>=50||(o.r&&!own(p,o.r)));
function approver(S,pid,role,asked=[]){const o=S.players.filter(p=>p.id!==pid&&!asked.includes(p.id));if(!o.length)return null;return(o.find(p=>own(p,role))||o.find(p=>own(p,'L'))||o[0]).id}
function chance(S,r){const a=ACTS[r.a];let c=a.ch+S.up.tech*4+(S[a.role]-50)*.2;const land=a.t==='p'?PERSONS[r.tg][2]:r.tg;
 if(r.spy)c+=12;if(['ru','cn','ir'].includes(land))c-=10;if(r.a==='bribe')c+=(S.pe[r.tg].loy-40)*.3;if(S.hot[land])c-=Math.min(24,S.hot[land]*5);
 if(['coup','raid','war'].includes(r.a)&&S.fl['crisis_'+land]>S.t-60*DAY)c+=15;if(r.a==='coup'){if(S.fl['train_'+land])c+=10;if(S.fl['rebels_'+land])c+=12}
 if(S.net){const n=nl(S,land);c+=(n.i+n.w)*2.5+(['drill','train','sabo','raid','arm','coup'].includes(r.a)?n.u*2:0)}
 return cl(c,8,95)}
function pay(S,c,bl,x,who){if(!c)return;if(bl){const u=Math.min(S.s,c);if(u){S.s-=u;led(S,x,-u,'s',who)}c-=u;if(c>0)S.g=cl(S.g-2)}if(c>0){S.b-=c;led(S,x,-c,'b',who)}}
function startAct(S,p,id,tg,by2){const a=ACTS[id],land=a.t==='p'?PERSONS[tg][2]:tg,nm=a.t==='p'?pName(tg):LANDS[tg][0];pay(S,Math.round(a.c*disc(S,land)),a.bl,`${a.n}: ${nm}`,p.name);
 const sp=S.spies.find(s=>s.land===land&&s.busy<=S.t&&id!=='recruit'),end=S.t+a.d*DAY*(.8+rnd(S)*.4);if(sp)sp.busy=end;
 S.run.push({id:nid(S),a:id,tg,land,by:p.id,ok:by2,s:S.t,end,spy:sp?sp.id:''});S.hot[land]=(S.hot[land]||0)+1;
 log(S,`${p.name}: ${a.n}, ${nm}.`+(by2?` Freigegeben von ${by2==='code'?'eigenem Freigabecode':by2==='stab'?'dem Stab':P(S,by2)?.name}.`:''))}
function finish(S,r){const sn=snap(S),a=ACTS[r.a],win=rnd(S)*100<chance(S,r),land=r.land,nm=a.t==='p'?pName(r.tg):LANDS[r.tg][0],low=S.at[land]<50;const tx=x=>x.replaceAll('{P}',nm).replaceAll('{L}',LANDS[land][0]).replaceAll('{O}',LANDS[land][1]);
 const sg=S.spies.find(s=>s.id===r.spy);if(sg)sg.busy=0;
 if(win){let f={},ex='';const p=a.t==='p'?S.pe[r.tg]:null,A=n=>f.at={[land]:n>0&&a.st<4?Math.max(1,Math.round(n*Math.max(.35,1.15-.17*(S.hot[land]||0)))):n};
  switch(r.a){case'watch':{const x=reveal(S,r.tg,r.by,'S');ex=S.players.length>1?`Was dabei herauskam, weiß bisher nur ${P(S,r.by)?.name}.`:x;break}case'gossip':A(p.loy<40?Math.min(3,p.pw):-2);p.pw=Math.max(0,p.pw-2);break;case'dipl':A(5);f.L=2;break;case'recruit':ex=addSpy(S,r.tg)+' ist jetzt unser Mann vor Ort.';break;case'aid':A(8);f.L=1;break;case'drill':A(low?4:2);f.M=3;f.g=-1;f.mood=-1;break;
  case'bribe':p.st='gekauft';p.loy=cl(p.loy+30);A(p.pw+3);f.g=-1;break;case'black':p.pr=Math.min(3,1+p.know.filter(i=>PERSONS[r.tg][6][i]?.[0]==='*').length);p.st='erpresst';p.loy=cl(p.loy+15);A(p.pw+3);f.g=-2;if(rnd(S)<.3)f.later=[[ri(S,40,90),`${nm} hat die Erpressung nicht vergessen. Ein Umschlag erreicht eine Redaktion.`,{g:-6,loy:{[r.tg]:-40}}]];break;
  case'smear':A(p.loy<40?Math.min(6,p.pw):-4);p.pw=Math.max(0,p.pw-5);f.g=-1;break;case'front':nl(S,r.tg).f=Math.min(5,nl(S,r.tg).f+1);break;case'hunt':{const k=rvTop(S,land);S.rv[k][land]=Math.max(0,S.rv[k][land]-ri(S,1,2));ex=`${RIV[k][0]} verliert in ${LANDS[land][0]} an Boden.`;f.g=-1;break}case'expel':{const k=rvTop(S,land);S.rv[k][land]=Math.max(0,S.rv[k][land]-1);A(-1);ex=`${RIV[k][0]} muss Leute abziehen.`;break}case'hit':{const k=rvTop(S,land);S.rv[k][land]=Math.max(0,S.rv[k][land]-3);f.g=-4;f.at={[land]:-2,[k]:-5};ex=`Der Stützpunkt von ${RIV[k][0]} existiert nicht mehr.`;break}
  case'tap':{let n=0;for(const k in PERSONS)if(PERSONS[k][2]===land&&n<3){const x=reveal(S,k,null,'S');if(x){n++;ex+=(ex?' ':'')+pName(k)+': '+x}}ex=ex||'Viel Rauschen, ein paar Namen.';f.g=-1;break}
  case'press':f.g=8;break;case'train':A(8);f.M=3;S.fl['train_'+land]=S.t;break;case'elect':A(21);f.g=-5;f.e=2;if(land==='de'&&S.ch.id==='de'&&S.ch.back)f.pt={[S.ch.back]:6};break;
  case'strike':A(low?9:-6);f.mood=-1;if(OILY.includes(land))f.oil=7;break;case'curr':A(low?13:-12);f.e=1;f.g=-2;break;case'sabo':A(low?7:-8);f.oil=OILY.includes(land)?10:4;f.g=-5;f.M=2;break;
  case'kidnap':p.st='verschwunden';while(reveal(S,r.tg));A(p.loy<40?p.pw-2:-p.pw);f.g=-6;break;case'arm':A(low?12:-10);f.g=-5;S.fl['rebels_'+land]=S.t;break;
  case'kill':p.st='tot';A(p.loy<40?p.pw+2:-p.pw);f.g=-8;f.mood=-2;elDrop(S,r.tg);break;case'killa':p.st='tot';A(p.loy<40?p.pw+1:-p.pw);f.g=-3;elDrop(S,r.tg);break;case'killk':p.st='tot';A(p.loy<40?p.pw:-p.pw);f.g=-1;elDrop(S,r.tg);break;case'killv':p.st='verschwunden';A(p.loy<40?p.pw:-p.pw);f.g=-5;f.mood=-1;elDrop(S,r.tg);break;case'elprom':ex=elAdd(S,r.tg,ri(S,4,7));break;case'eldon':ex=elAdd(S,r.tg,ri(S,4,8));break;case'elscan':ex=elAdd(S,r.tg,-ri(S,5,9));f.g=-1;break;case'elpoll':ex=elAdd(S,r.tg,ri(S,2,5));break;case'inflp':case'inflc':{const u=infUse(S,land);ex=elAdd(S,r.tg,(r.a==='inflp'?1:-1)*Math.round(ri(S,3,6)*u.m))+(u.x?' '+u.x:'');break}
  case'coup':S.at[land]=Math.max(S.at[land],80);for(const k in PERSONS)if(PERSONS[k][2]===land&&S.pe[k].loy<40&&!S.pe[k].st)S.pe[k].st='aus dem Spiel';f.g=-12;f.e=8;f.M=6;break;
  case'crisis':A(low?10:4);f.mood=-4;if(OILY.includes(land))f.oil=6;f.g=-7;S.fl['crisis_'+land]=S.t;break;case'raid':A(low?13:-25);f.g=-3;f.mood=-5;f.oil=8;f.M=5;f.L=-6;f.e=3;break;
  case'war':S.at[land]=Math.max(S.at[land],70);f.oil=15;f.mood=-12;f.b=-40;f.g=-10;f.e=10;f.L=-10;break}
  if(S.ch.id==='de'&&land==='de'&&p&&['smear','gossip','kidnap','kill'].includes(r.a)){const k={hallgart:'H',vossberg:'B',wendland:'S',osterkam:'K'}[r.tg];if(k)f.pt={[k]:r.a==='smear'?-4:r.a==='gossip'?-2:-7}}
  if(S.ch.gen&&S.ch.g==='prog'){const c=CHAPS.find(c=>c.id===S.ch.id);if(c.acts.includes(r.a)&&(!c.at||land===S.ch.land))S.ch.prog++}
  const dy=EVENTS.filter(e=>e.dyn===r.a&&!(S.seen[e.id]>S.t-120*DAY));if(dy.length&&rnd(S)<(a.st>2?.6:.35))S.q.push({t:S.t+ri(S,9,32)*DAY,ev:pick(S,dy).id,l:land,p:a.t==='p'?r.tg:'',any:['kill','kidnap'].includes(r.a)?1:0});
  apply(S,f,r.by);S.finx=tx(pick(S,RES[r.a].w))+(ex?' '+ex:'');log(S,S.finx,'+');xpAll(S,r.by,a.st*6);track(S,r.by,'a:'+r.a);track(S,r.by,`l:${r.a}:${land}`)}
 else{const f={g:-3*a.r,at:{[land]:-2*a.r-1},[a.role]:-3};if(r.a==='coup'||r.a==='kill'||r.a==='war'||r.a==='killv'){f.g-=6;f.at[land]-=8;f.e=-4}if(r.a==='killa'||r.a==='killk'){f.g-=2;f.at[land]-=3}if(r.a==='elscan'||r.a==='elpoll'||r.a==='inflc'||r.a==='inflp')elAdd(S,r.tg,r.a==='elscan'?3:r.a==='inflc'?2:-2);if(r.a==='press')f.g=-2;if(r.a==='aid')f.g=0;
  apply(S,f,r.by);S.finx=tx(pick(S,RES[r.a].f));log(S,S.finx,'!');xpAll(S,r.by,a.st*2);if(r.ok&&P(S,r.ok)){for(const ro of P(S,r.ok).roles)S[ro]=cl(S[ro]-1);log(S,`${P(S,r.ok).name} hat das freigegeben und haftet mit.`)}
  if(sg&&a.r===3&&rnd(S)<.4)loseSpy(S,sg);if(a.r>=2&&rnd(S)<.35)netHit(S,land,a.r===3&&rnd(S)<.3?2:1,'Die Spur des Fehlschlags')}
 result(S,r.by,(win?'Gelungen: ':'Gescheitert: ')+a.n+', '+nm,S.finx||'','',diff(S,sn))}

// ---------- Ereignisse ----------
export function evOk(S,e){if(e.chain||e.dyn)return false;return evCond(S,e)&&!(S.seen[e.id]>S.t-(e.rep||500)*DAY)}
function evCond(S,e){if(e.ch&&S.ch.id!==e.ch)return false;if(e.inq&&!S.inq)return false;if(!e.inq&&e.noinq&&S.inq)return false;
 for(const f of e.if||[])if(!S.fl[f]||S.t-S.fl[f]<7*DAY)return false;for(const f of e.no||[])if(S.fl[f])return false;
 for(const p of e.p||[])if(['tot','aus dem Spiel','verschwunden'].includes(S.pe[p].st))return false;
 if(e.rk&&!S.players.some(p=>rankOf(p)+1>=e.rk))return false;if(e.after&&S.t<T0+e.after*DAY)return false;
 if(e.mp&&S.players.length<2)return false;if(e.glow&&S.g>e.glow)return false;if(e.slow&&S.s<e.slow)return false;return true}
function openEv(S,e,dl,dp){if(S.evs.some(x=>x.id===e.id))return;S.seen[e.id]=S.t;const el=e.l==='@'?dl||S.ch.land||'us':e.l;S.evs.push({id:e.id,t:S.t,end:S.t+e.d*DAY,...(e.l==='@'?{l:el}:{}),...(dp?{p:dp}:{})});if(e.u&&S.speed>1){S.speed=1;S.v5=[]}log(S,`${LANDS[el][1]}: ${sub(e.n,el,dp)}`,e.u?'u':'')}
function spawn(S){if(S.evs.length<4){const pool=EVENTS.filter(e=>!e.inq&&evOk(S,e)&&!S.evs.some(x=>x.id===e.id));const tot=pool.reduce((a,e)=>a+w(e),0);function w(e){return(S.seen[e.id]?.15:1)*(e.ch?3:1)*(e.if?5:1)*(e.w||1)}
  if(pool.length){let x=rnd(S)*tot;for(const e of pool){x-=w(e);if(x<=0){openEv(S,e);break}}}}
 S.nextEv=S.t+(2+rnd(S)*2)*DAY}
export function optWhy(S,o,pid){if((o.c||0)>(o.bl?S.b+S.s:S.b))return'Zu wenig Geld';if(o.need&&!knows(S,o.need,pid).length)return'Kein Material in der Akte';if(o.if&&!S.fl[o.if])return'Nicht möglich';if(o.spy&&!S.spies.length)return'Kein Spitzel';return''}
function doOpt(S,p,e,i,by2){const ov=S.evs.find(v=>v.id===e.id)||e,l=evl(ov),dp=typeof ov.p==='string'?ov.p:'',o=e.o[i],sn=snap(S);pay(S,o.c,o.bl,e.n,p.name);let x=rnd(S)*o.r_.reduce((a,r)=>a+r.w,0),r=o.r_[0];for(const q of o.r_){x-=q.w;if(x<=0){r=q;break}}
 S.evs=S.evs.filter(v=>v.id!==e.id);for(const a of S.appr)if(a.k==='opt'&&a.e===e.id&&a.st!=='done')a.st='done';
 log(S,`${sub(e.n,l,dp)}: ${p.name} entscheidet „${sub(o.l,l,dp)}“.`+(by2&&P(S,by2)?` ${P(S,by2).name} gab frei.`:''));log(S,sub(r.x,l,dp),'+');apply(S,fp(r.f,dp),p.id,l);xpAll(S,p.id,4);
 if(e.id==='wahl_start'&&S.ch.id==='de')S.ch.back=['H','B','S','K',''][i];
 result(S,p.id,sub(e.n,l,dp),sub(r.x,l,dp),sub(o.l,l,dp),diff(S,sn))}

const snap=S=>({g:S.g,e:S.e,b:S.b,s:S.s,L:S.L,M:S.M,S:S.S,at:{...S.at},n:S.spies.length,st:Object.fromEntries(Object.entries(S.pe).map(([k,x])=>[k,x.st+x.know.length]))});
function diff(S,o){const d=[],n=(k,t)=>{const x=Math.round(S[k])-Math.round(o[k]);if(x)d.push(`${t} ${x>0?'+':'−'}${Math.abs(x)}${k==='b'||k==='s'?' Mio.':''}`)},w=(k,t)=>{const x=S[k]-o[k];if(Math.abs(x)>=2)d.push(`${t} ${x>0?'steigt':'sinkt'}`)};
 n('b','Budget');n('s','Schwarzgeld');n('g','Geheimhaltung');n('e','Einfluss');w('L','Rückhalt im Kongress');w('M','Ansehen beim Militär');w('S','Ansehen der Spionage');
 for(const l in S.at){const x=S.at[l]-o.at[l];if(Math.abs(x)>=1)d.push(`${LANDS[l][0]}: ${x>=8?'deutlich freundlicher':x>0?'freundlicher':x<=-8?'deutlich feindlicher':'feindlicher'}`)}
 if(S.spies.length<o.n)d.push('Ein Spitzel verloren');if(S.spies.length>o.n)d.push('Ein neuer Spitzel');
 for(const k in S.pe){const x=S.pe[k];if(x.st+x.know.length!==o.st[k])d.push(x.st&&!o.st[k].startsWith(x.st)?`${pName(k)}: ${x.st}`:`Neues in der Akte ${pName(k)}`)}return d.slice(0,9)}
function result(S,by,t,x,o,d){(S.resl||=[]).push({id:nid(S),by,t,x,o,d});if(S.resl.length>8)S.resl.shift()}

export const subA=(S,a)=>{const v=S.evs.find(v=>v.id===a.e);return sub(`${EV[a.e].n}: ${EV[a.e].o[a.i].l}`,v?evl(v):'',v?.p)};
// ---------- Freigaben ----------
function request(S,p,a){const to=approver(S,p.id,a.role);S.appr.push({id:nid(S),by:p.id,to:to||'stab',asked:to?[to]:[],st:'wait',t:S.t,sent:1,due:to?0:S.t+.6*DAY,...a});
 const nm=a.k==='act'?`${ACTS[a.a].n}, ${ACTS[a.a].t==='p'?pName(a.tg):LANDS[a.tg][0]}`:a.k==='net'?`${NET[a.nk].n} in ${LANDS[a.l][0]}`:subA(S,a);log(S,`${p.name} bittet ${to?P(S,to).name:'den Stab'} um Freigabe: ${nm}.`);if(S.appr.length>30)S.appr=S.appr.filter(x=>x.st!=='done')}
function grant(S,x,by2){const p=P(S,x.by);if(x.k==='net'){const w=netWhy(S,x.l,x.nk,1);if(w)return w;x.st='done';startBuild(S,p,x.l,x.nk,by2)}else if(x.k==='act'){const w=actWhyX(S,p,x);if(w)return w;x.st='done';startAct(S,p,x.a,x.tg,by2)}else{const e=EV[x.e],o=e.o[x.i];if(!S.evs.some(v=>v.id===x.e)){x.st='done';return'Das Ereignis ist vorbei'}const w=optWhy(S,o,x.by);if(w)return w;x.st='done';doOpt(S,p,e,x.i,by2)}
 if(P(S,by2)){track(S,by2,'grant');xp(S,by2,3)}return''}
const actWhyX=(S,p,x)=>{const st=x.st;x.st='tmp';const w=actWhy(S,p,x.a,x.tg);x.st=st;return w};

// ---------- Zeit ----------
function month(S){const d=new Date(S.t),k=d.getUTCFullYear()+'-'+d.getUTCMonth();if(k===S.month)return;S.month=k;
 const bud=Math.round(85*(.6+S.L/125)*(S.inq?.5:1)*(.8+S.mood/250)*(S.b>350?.4:1));S.b+=bud;led(S,'Budget vom Kongress',bud,'b');
 const fi=S.firms.length*(6+S.up.shell*3),lo=Object.keys(S.at).filter(l=>l!=='us'&&S.at[l]>=82).slice(0,8).length*5;if(fi+lo){S.s+=fi+lo;led(S,'Tarnfirmen und Partner',fi+lo,'s')}
 const up=S.spies.length*2+Object.values(S.up).reduce((a,b)=>a+b,0)*2;S.b-=up;led(S,'Laufende Kosten',-up,'b');
 S.g=cl(S.g+(S.fl.inqend>S.t-90*DAY?9:4));if(S.s>80)S.g=cl(S.g-Math.min(8,(S.s-80)/25)*(1-.2*S.up.shell));
 for(const k of['L','M','S'])S[k]=cl(S[k]+(S[k]<55?1:S[k]>70?-1:0));S.oil+=Math.round((75-S.oil)*.08);if(S.oil>110)S.mood=cl(S.mood-2);S.mood=cl(S.mood+(S.mood<50?1:0));
 for(const l in S.at){const b=LANDS[l][4];if(S.ch.id==='oil'&&OIL.includes(l))S.at[l]=cl(S.at[l]-2);else if(S.at[l]>b+2)S.at[l]-=1;else if(S.at[l]<b-2)S.at[l]+=1}
 for(const l in S.hot)if((S.hot[l]-=1)<=0)delete S.hot[l];
 if(S.ch.id==='de')for(const k in S.ch.pt)S.ch.pt[k]=cl(S.ch.pt[k]+ri(S,-2,2),3,60);
 for(const s of[...S.spies]){s.loy=cl(s.loy+ri(S,-3,2)+S.up.net);if(s.loy<20&&rnd(S)<.5){loseSpy(S,s);S.g=cl(S.g-6);log(S,`${s.n} hat die Seiten gewechselt.`,'!')}}
 netMonth(S);{const fr=Object.keys(S.at).filter(l=>l!=='us'&&S.at[l]>=75).length,nt=Object.values(S.net||{}).reduce((a,n)=>a+n.i+n.w+n.f+n.u,0),gain=(fr>=3?1:0)+(fr>=6?1:0)+(nt>=15?1:0)+(nt>=35?1:0);if(gain){S.e=cl(S.e+gain);log(S,`Einfluss steigt um ${gain}: verlässliche Partner und starke Netze zahlen sich aus.`,'+')}}
 pressMonth(S);elMonth(S);
 for(const p of S.players)if(p.cy<d.getUTCFullYear()){p.cy=d.getUTCFullYear();p.codes=Math.max(3,p.codes)}}
function inquiry(S){if(!S.inq&&S.g<=0){S.inq={end:S.t+30*DAY,h:0};S.g=5;S.L=cl(S.L-15);S.speed=Math.min(1,S.speed);log(S,'Es ist öffentlich. Der Senat setzt einen Untersuchungsausschuss ein. Schwere Operationen sind gesperrt, das Budget ist halbiert.','K');[4,13,22].forEach((d,i)=>S.q.push({t:S.t+d*DAY,ev:'inq'+(i+1)}))}
 if(S.inq&&S.t>=S.inq.end){S.inq=null;S.g=Math.max(40,S.g);S.fl.inqend=S.t;log(S,'Der Untersuchungsausschuss legt seinen Bericht vor. Der Dienst besteht weiter.','K')}}
function step(S){// alles Fällige zum Zeitpunkt S.t
 for(const x of(S.bld||[]).filter(x=>x.end<=S.t)){S.bld.splice(S.bld.indexOf(x),1);buildDone(S,x)}
 for(const r of S.run.filter(r=>r.end<=S.t).sort((a,b)=>a.end-b.end)){S.run.splice(S.run.indexOf(r),1);finish(S,r)}
 const due=S.q.filter(q=>q.t<=S.t);S.q=S.q.filter(q=>q.t>S.t);for(const q of due){if(q.ev){const e=EV[q.ev];if(e&&evCond(S,e)&&!(q.p&&!q.any&&['tot','aus dem Spiel','verschwunden'].includes(S.pe[q.p].st)))openEv(S,e,q.l,q.p)}else{log(S,q.x,'!');apply(S,q.f,null,q.l)}}
 for(const v of S.evs.filter(v=>v.end<=S.t)){if(S.appr.some(a=>a.k==='opt'&&a.e===v.id&&a.st==='wait')&&S.t<v.end+10*DAY)continue;const e=EV[v.id];S.evs=S.evs.filter(x=>x!==v);for(const a of S.appr)if(a.k==='opt'&&a.e===v.id)a.st='done';const l=evl(v);log(S,sub(`${e.n}: Frist verstrichen. ${e.idle.x}`,l,v.p),'!');apply(S,fp(e.idle.f,v.p),null,l)}
 for(const a of S.appr)if(a.to==='stab'&&a.st==='wait'&&S.t>=a.due){if(rnd(S)<.88){const w=grant(S,a,'stab');if(w)a.st='no'}else{a.st='no';log(S,'Der Stab lehnt die Freigabe ab.')}}
 S.appr=S.appr.filter(a=>a.st!=='done'&&!(a.st==='no'&&a.t<S.t-20*DAY));
 if(S.t>=S.nextEv)spawn(S);kreis(S);month(S);inquiry(S);if(S.t>=S.ch.end)endChapter(S);checkSecrets(S)}
export const onlineIds=(S,now)=>S.players.filter(p=>now-p.seen<ONLINE).map(p=>p.id);
export function tick(S,now){ensure(S);elInit(S);S.seq=(S.seq||0)+1;const on=onlineIds(S,now);if(S.speed===5&&(on.length<2||on.some(i=>!S.v5.includes(i)))){S.speed=4;S.v5=S.v5.filter(i=>on.includes(i))}
 if(now-S.last>ONLINE)S.last=now;let dt=cl(now-S.last,0,15e3);S.last=now;if(!on.length)return;
 let left=dt*S.speed*RATE;const H=DAY/4;while(left>0){const v0=S.speed,d=Math.min(left,H);S.t+=d;left-=d;step(S);if(S.speed<v0)left*=S.speed/v0}}

// ---------- Befehle ----------
export function op(S,pid,c,now){const p=P(S,pid);if(!p)return'Unbekannter Spieler';p.seen=now;const oth=S.players.filter(x=>x.id!==pid);
 switch(c.o){
 case'speed':{const v=+c.v;if(![0,.5,1,2,3,4,5].includes(v))return'Ungültig';if(v===5){const on=onlineIds(S,now);if(on.length<2)return'5x geht nur, wenn mindestens zwei online sind';if(!S.v5.includes(pid))S.v5.push(pid);if(on.every(i=>S.v5.includes(i))){S.speed=5;log(S,'Alle stimmen zu. Die Zeit läuft fünffach.')}else log(S,`${p.name} möchte auf 5x beschleunigen.`);return''}
  if(S.speed!==v)S.v5=[];S.speed=v;return''}
 case'act':{if(!Object.hasOwn(ACTS,c.a)||!Object.hasOwn(ACTS[c.a].t==='p'?PERSONS:LANDS,c.tg||''))return'Unbekanntes Ziel';const w=actWhy(S,p,c.a,c.tg||'?');if(w)return w;if(S.appr.filter(x=>x.by===pid&&x.st==='wait').length>=4)return'Zu viele offene Freigaben';if(actNeeds(S,p,c.a))request(S,p,{k:'act',a:c.a,tg:c.tg,role:ACTS[c.a].role});else startAct(S,p,c.a,c.tg);return''}
 case'opt':{const e=Object.hasOwn(EV,c.e)?EV[c.e]:null,o=e?.o[c.i];if(!o||!S.evs.some(v=>v.id===c.e))return'Das Ereignis ist vorbei';const w=optWhy(S,o,pid);if(w)return w;if(S.appr.some(x=>x.k==='opt'&&x.e===c.e&&x.st==='wait'))return'Dazu läuft schon eine Freigabe';if(optNeeds(S,p,o))request(S,p,{k:'opt',e:c.e,i:c.i,role:o.r||'L'});else doOpt(S,p,e,c.i);return''}
 case'appr':{const x=S.appr.find(x=>x.id===c.id);if(!x||x.st==='done')return'Nicht mehr offen';
  if(c.d==='ok'||c.d==='no'){if(x.to!==pid||x.st!=='wait')return'Nicht deine Entscheidung';if(c.d==='no'){x.st='no';x.t=S.t;track(S,pid,'deny');log(S,`${p.name} verweigert ${P(S,x.by).name} die Freigabe.`);return''}return grant(S,x,pid)}
  if(x.by!==pid)return'Nicht deine Anfrage';
  if(c.d==='again'){if(x.to==='stab'){x.st='wait';x.due=S.t+.6*DAY;return''}if(x.last&&now-x.last<3e4)return'Warte kurz, bevor du erneut sendest';x.last=now;x.st='wait';x.sent++;log(S,`${p.name} fragt ${P(S,x.to).name} erneut.`);return''}
  if(c.d==='other'){const to=oth.map(o=>o.id).find(i=>i!==x.to);if(!to)return'Es gibt keinen anderen';x.to=to;x.st='wait';x.sent=1;log(S,`${p.name} wendet sich an ${P(S,to).name}.`);return''}
  if(c.d==='code'){if(p.codes<1)return'Keine Codes mehr in diesem Jahr';const w=grant(S,x,'code');if(w)return w;p.codes--;track(S,pid,'code');log(S,`${p.name} hat den eigenen Freigabecode benutzt.`,'!');return''}
  if(c.d==='cancel'){x.st='done';return''}return'Ungültig'}
 case'msg':{const x=String(c.x||'').trim().slice(0,300);if(!x)return'Leer';if(c.to&&!oth.some(o=>o.id===c.to))return'Unbekannt';S.msg.push({id:nid(S),t:S.t,by:pid,to:c.to||'',x});if(S.msg.length>120)S.msg.shift();return''}
 case'up':{const u=Object.hasOwn(UPS,c.k)&&UPS[c.k];if(!u)return'Unbekannt';const n=S.up[c.k];if(n>=u.max)return'Voll ausgebaut';if(S.b<u.c[n])return'Zu wenig Geld';S.b-=u.c[n];led(S,u.n,-u.c[n],'b',p.name);S.up[c.k]++;log(S,`${p.name} baut aus: ${u.n}, Stufe ${n+1}.`);return''}
 case'spymove':{const s=S.spies.find(s=>s.id===c.id);if(!s)return'Unbekannt';if(s.busy>S.t)return'Im Einsatz';if(!Object.hasOwn(LANDS,c.l)||c.l==='us')return'Nicht möglich';s.land=c.l;s.busy=S.t+2*DAY;return''}
 case'spypay':{const s=S.spies.find(s=>s.id===c.id);if(!s)return'Unbekannt';if(S.b<5)return'Zu wenig Geld';S.b-=5;led(S,'Prämie für '+s.n,-5,'b',p.name);s.loy=cl(s.loy+18);return''}
 case'tapp':{if(S.up.tech<2)return'Braucht Technik Stufe 2';const t=oth.find(o=>o.id===c.id);if(!t)return'Unbekannt';if(S.s<15)return'Kostet 15 Mio. Schwarzgeld';S.s-=15;led(S,'Ungenannter Zweck',-15,'s');const m=secOf(t),ms=S.msg.filter(x=>x.to&&x.to!==pid&&x.by!==pid&&(x.by===t.id||x.to===t.id)).slice(-3);p.tap={t:S.t,n:t.name,x:m?m[0]:'Kein laufender Auftrag.',m:ms.map(x=>P(S,x.by).name+': '+x.x)};if(rnd(S)<.3)S.msg.push({id:nid(S),t:S.t,by:'sys',to:t.id,x:'Deine Leitung war heute gestört. Jemand hat mitgehört.'});return''}
 case'roles':{const rs=(Array.isArray(c.r)?c.r:[]).filter((r,i,a)=>['L','M','S'].includes(r)&&a.indexOf(r)===i);if(!rs.length)return'Wähle eine Rolle';if(rs.some(r=>oth.some(o=>own(o,r))))return'Rolle ist vergeben';p.roles=rs;if(!p.sec||!rs.includes(p.sec.r))giveSecret(S,p);return''}
 case'share':{if(!Object.hasOwn(PERSONS,c.k))return'Unbekannt';const x=S.pe[c.k],m=Object.keys(x.who||{}).filter(i=>x.who[i]===pid);if(!m.length)return'Nichts zu teilen';for(const i of m)delete x.who[i];log(S,`${p.name} teilt seine Erkenntnisse über ${pName(c.k)}.`);return''}
 case'net':{if(!Object.hasOwn(LANDS,c.l||'')||!Object.hasOwn(NET,c.k||''))return'Unbekannt';const w=netWhy(S,c.l,c.k);if(w)return w;if(S.appr.filter(x=>x.by===pid&&x.st==='wait').length>=4)return'Zu viele offene Freigaben';if(!own(p,NET[c.k].role))request(S,p,{k:'net',l:c.l,nk:c.k,role:NET[c.k].role});else startBuild(S,p,c.l,c.k);return''}
 case'ishare':{const x=(S.intel||[]).find(x=>x.id===c.id);if(!x||!own(p,x.role))return'Nicht deine Information';if(x.sh)return'Schon geteilt';x.sh=1;if(x.cl==='C'){S.g=cl(S.g-4);log(S,`${p.name} gibt eine Verschlusssache der Abteilung ${ROLEN[x.role]} an alle weiter. Ein Verstoß gegen die Geheimhaltung.`,'!')}else log(S,`${p.name} teilt einen Bericht: ${ROLEN[x.role]}, ${LANDS[x.l][0]}.`);return''}
 case'cleak':{if(!Object.hasOwn(PERSONS,c.k))return'Unbekannt';const x=S.pe[c.k],m=Object.keys(x.cls||{}).filter(i=>own(p,x.cls[i]));if(!m.length)return'Keine Verschlusssache';for(const i of m)delete x.cls[i];S.g=cl(S.g-4);log(S,`${p.name} gibt Verschlusssachen über ${pName(c.k)} weiter. Ein Verstoß gegen die Geheimhaltung.`,'!');return''}
 case'demand':{if(!Object.hasOwn(PERSONS,c.k||'')||!(c.d>=0&&c.d<DEM.length)||!(c.t>=0&&c.t<TOP.length))return'Unbekannt';const x=S.pe[c.k];if(x.st!=='erpresst'&&x.st!=='gekauft')return'Nicht in unserer Hand';if(x.st==='erpresst'&&(x.pr||0)<=0)return'Kein Druckmittel mehr. Erneut erpressen.';if(x.st==='gekauft'){if(S.b<10)return'Zu wenig Geld';S.b-=10;led(S,'Zahlung an '+pName(c.k),-10,'b')}else x.pr--;demand(S,p,c.k,c.d,c.t);return''}
 case'publish':{if(!Object.hasOwn(PERSONS,c.k||''))return'Unbekannt';const x=S.pe[c.k];if(['tot','verschwunden','gestürzt','zurückgetreten'].includes(x.st))return'Nicht mehr nötig';if(!knows(S,c.k,pid).some(i=>PERSONS[c.k][6][i][0]==='*'))return'Kein belastendes Material';publish(S,p,c.k);return''}
 case'ping':return''}
 return'Unbekannter Befehl'}
// Was ein Spieler sehen darf
export function view(S,pid,now){ensure(S);elInit(S);const me=P(S,pid),on=onlineIds(S,now);
 return{code:S.code,seq:S.seq||0,t:S.t,speed:S.speed,v5:S.v5,b:Math.round(S.b),s:Math.round(S.s),e:Math.round(S.e),g:Math.round(S.g),st:{L:S.L,M:S.M,S:S.S},oil:S.oil,
 at:Object.fromEntries(Object.entries(S.at).map(([k,v])=>[k,attWord(v)])),pe:Object.fromEntries(Object.entries(S.pe).map(([k,x])=>[k,{loy:x.loy,st:x.st,know:knows(S,k,pid),cls:Object.fromEntries(Object.entries(x.cls||{}).filter(([i])=>knows(S,k,pid).includes(+i))),lock:Object.keys(x.cls||{}).filter(i=>!knows(S,k,pid).includes(+i)).map(i=>x.cls[i]),mine:Object.values(x.who||{}).filter(i=>i===pid).length,oth:[...new Set(Object.values(x.who||{}).filter(i=>i!==pid))]}])),el:S.el,gov:S.gov||{},krm:(S.krm||[]).slice(-30),kr:S.kr?Object.fromEntries(Object.keys(PAT).map(p=>[p,{f:S.kr[p].f,o:S.kr[p].o&&{x:S.kr[p].o.x,end:S.kr[p].o.end,pr:ordProg(S,S.kr[p].o)}}])):null,spies:S.spies,firms:S.firms,intel:(S.intel||[]).filter(x=>x.sh||me.roles.includes(x.role)||S.players.length<2).slice(-40),net:S.net||{},bld:S.bld||[],rv:rvView(S,S.players.length>1?me:null),up:S.up,run:S.run,evs:S.evs,appr:S.appr.filter(a=>a.st!=='done'),
 msg:S.msg.filter(m=>!m.to||m.to===pid||m.by===pid),led:S.led.slice(-50),log:S.log.slice(-90),ch:{land:S.ch.land,n:S.ch.n,k:S.ch.k,start:S.ch.start,end:S.ch.end,pr:chapterProg(S)},hist:S.hist||[],inq:S.inq,fl:S.fl,resl:S.resl||[],
 players:S.players.map(p=>({id:p.id,name:p.name,roles:p.roles,rank:rankOf(p),on:on.includes(p.id)})),
 me:{id:pid,name:me.name,roles:me.roles,rank:rankOf(me),xp:me.xp,codes:me.codes,sec:secOf(me)?{x:secOf(me)[0],n:Math.round(secProg(S,me)),of:secOf(me)[3]}:null,secDone:me.secDone,secMsg:me.secMsg||0,tap:me.tap}}}
export {LANDS,OIL,PARTIES,PERSONS,ROLES,RANKS,RANKXP,ACTS,UPS};

// ---------- Netz und Gegner ----------
export const NET={i:{n:'Informanten',role:'S',k:'Liefern Akten über Personen im Land, machen Aktionen sicherer'},w:{n:'Sichere Wohnungen',role:'S',k:'Aktionen sicherer und billiger, weniger Spuren'},f:{n:'Tarnfirmen',role:'L',k:'Schwarzgeld jeden Monat, Aktionen billiger'},u:{n:'Einheiten',role:'M',k:'Haltung des Landes, militärische Aktionen'}};
export const NETC=[8,15,25,40,60];
export const RIV={ru:['Moskau','der russische Dienst'],cn:['Peking','der chinesische Dienst'],ir:['Teheran','der iranische Dienst']};
const RIVACT=['hunt','expel','hit'];
export const nl=(S,l)=>{S.net||={};return S.net[l]||={i:0,w:0,f:0,u:0}};
const ns=n=>n.i+n.w+n.f+n.u;
const disc=(S,l)=>{if(!S.net)return 1;const n=nl(S,l);return 1-Math.min(.35,(n.w+n.f)*.04)};
function rvInit(S){S.rv||={ru:{ru:5},cn:{cn:5},ir:{ir:5}};return S.rv}
export const rvTop=(S,l)=>{const R=rvInit(S);let b='',m=0;for(const k in R)if(l!==k&&(R[k][l]||0)>m){m=R[k][l];b=k}return b};
export function netWhy(S,l,k,ok){if(l==='us')return'Nicht im eigenen Land';const n=nl(S,l);if(n[k]>=5)return'Voll ausgebaut';if(!ok&&(S.bld||[]).some(x=>x.l===l&&x.k===k))return'Wird schon ausgebaut';if(!ok&&S.appr.some(x=>x.st==='wait'&&x.k==='net'&&x.l===l&&x.nk===k))return'Wartet auf Freigabe';if((S.bld||[]).length>=4&&!ok)return'Vier Ausbauten laufen schon';const c=NETC[n[k]];if((k==='f'?S.b+S.s:S.b)<c)return'Zu wenig Geld';if(S.at[l]<20&&k!=='i')return'Das Land ist zu feindlich';return''}
function startBuild(S,p,l,k,by2){const n=nl(S,l),c=NETC[n[k]];pay(S,c,k==='f',`${NET[k].n}: ${LANDS[l][0]}`,p.name);(S.bld||=[]).push({id:nid(S),l,k,by:p.id,s:S.t,end:S.t+(3+n[k]*2)*DAY});S.hot[l]=(S.hot[l]||0)+(k==='u'?1:0);
 log(S,`${p.name} baut aus: ${NET[k].n} in ${LANDS[l][0]}, Stufe ${n[k]+1}.`+(by2?` Freigegeben von ${by2==='code'?'eigenem Freigabecode':by2==='stab'?'dem Stab':P(S,by2)?.name}.`:''))}
function buildDone(S,x){const n=nl(S,x.l);n[x.k]=Math.min(5,n[x.k]+1);log(S,`${LANDS[x.l][0]}: ${NET[x.k].n} jetzt auf Stufe ${n[x.k]}.`,'+');xpAll(S,x.by,3+n[x.k]);
 if(x.k==='u')S.at[x.l]=cl(S.at[x.l]+2);if(S.ch.gen&&S.ch.g==='prog'&&x.l===S.ch.land&&ns(n)%3===0)S.ch.prog++}
function netHit(S,l,d,why){const n=nl(S,l);for(let i=0;i<d;i++){const ks=Object.keys(n).filter(k=>n[k]>0);if(!ks.length)return;const k=pick(S,ks);n[k]--;log(S,`${why}: In ${LANDS[l][0]} ist ein Teil unseres Netzes aufgeflogen (${NET[k].n}, jetzt Stufe ${n[k]}).`,'!')}S.g=cl(S.g-2*d)}
function netMonth(S){const R=rvInit(S);let up=0,blk=0;
 for(const l in S.net||{}){const n=S.net[l],t=ns(n);if(!t)continue;up+=t;blk+=n.f*3;
  if(n.i&&rnd(S)<n.i*.15){const ks=Object.keys(PERSONS).filter(k=>PERSONS[k][2]===l&&!['tot','verschwunden'].includes(S.pe[k].st));if(ks.length){const k=pick(S,ks),x=reveal(S,k,null,'S');if(x)log(S,S.players.length>1&&PERSONS[k][6][S.pe[k].know.length-1][0]==='*'?`Informanten in ${LANDS[l][0]} melden eine Verschlusssache über ${pName(k)}. Nur die Spionage kann sie lesen.`:`Informanten in ${LANDS[l][0]} über ${pName(k)}: ${x}`,'+')}}
  if(n.u&&rnd(S)<.15+n.u*.1){const k=rvTop(S,l);intel(S,'M','C',l,k?`Militärischer Lagebericht ${LANDS[l][0]}: ${RIV[k][0]} hat dort ein Netz der Stufe ${S.rv[k][l]}. Bewaffnete Kräfte vor Ort: ${['schwach','überschaubar','spürbar','stark','beherrschend'][Math.min(4,S.rv[k][l]-1)]}.`:`Militärischer Lagebericht ${LANDS[l][0]}: Kein fremder Dienst mit bewaffneten Kräften im Land. Die Armee ist ${S.at[l]>=55?'uns zugeneigt':'unentschlossen'}.`)}
  if(n.f&&rnd(S)<.1+n.f*.1){const ks=Object.keys(PERSONS).filter(k=>PERSONS[k][2]===l&&!S.pe[k].know.includes(0)&&!S.pe[k].st);if(ks.length&&rnd(S)<.5){const k=pick(S,ks);S.pe[k].know.includes(0)||(S.pe[k].know.unshift(0),S.pe[k].know.sort(),S.players.length>1&&((S.pe[k].cls||={})[0]='L'));intel(S,'L','C',l,`Finanzbericht ${LANDS[l][0]}: Die Konten von ${pName(k)} zeigen etwas Belastendes. Steht jetzt in der Akte, nur für die Leitung.`)}else intel(S,'L','D',l,`Finanzbericht ${LANDS[l][0]}: Unsere Firmen sehen ${rvTop(S,l)?'Geld von '+RIV[rvTop(S,l)][0]+' in der lokalen Politik':'keine fremden Geldflüsse'}.`)}
  const g=Math.floor((n.u+n.f)/3)+(n.u>=4?1:0);if(g)S.at[l]=cl(S.at[l]+g);
  if(n.w>=3&&S.hot[l])S.hot[l]=Math.max(0,S.hot[l]-1)}
 if(up){S.b-=up;led(S,'Unterhalt der Netze',-up,'b')}if(blk){S.s+=blk;led(S,'Erträge der Tarnfirmen',blk,'s')}
 // Gegner
 const yr=Math.max(0,(S.t-T0)/(365*DAY));
 for(const k in R){const r=R[k],tries=1+(rnd(S)<Math.min(.6,.3+yr*.1)?1:0);
  for(let j=0;j<tries;j++){const c=Object.keys(LANDS).filter(l=>l!=='us'&&!RIV[l]&&(r[l]||0)<5);if(!c.length)break;const wt=l=>(100-S.at[l])/25+(r[l]||0)*1.2+(ns(nl(S,l))>0?1.5:0)+(S.ch.land===l||(S.ch.id==='oil'&&OIL.includes(l))?2:0)+.3;
   const tot=c.reduce((a,l)=>a+wt(l),0);let x=rnd(S)*tot,l=c[0];for(const q of c){x-=wt(q);if(x<=0){l=q;break}}
   const was=r[l]||0;r[l]=was+1;if(!was)log(S,`${RIV[k][0]} baut in ${LANDS[l][0]} ein Netz auf.`)}
  for(const l in r){if(l===k||!r[l])continue;if(S.at[l]>=75&&rnd(S)<.3){r[l]--;continue}if(r[l]>=3&&l!=='us')S.at[l]=cl(S.at[l]-(r[l]>=5?2:1));const n=nl(S,l);
   if(ns(n)&&rnd(S)<r[l]*.07)netHit(S,l,1,RIV[k][0]);
   const sp=S.spies.find(s=>s.land===l);if(sp&&rnd(S)<r[l]*.03){loseSpy(S,sp);log(S,`${RIV[k][0]} hat ${sp.n} enttarnt.`,'!')}}}}
function rvView(S,me){const R=rvInit(S),o={},rs=me?me.roles:['L','M','S'];for(const k in R){o[k]={};for(const l in R[k]){if(l===k||!R[k][l])continue;const n=S.net?.[l],see=n&&((n.i+n.w>=2&&rs.includes('S'))||(n.u>=2&&rs.includes('M'))||(S.intel||[]).some(x=>x.sh&&x.l===l&&x.role==='M'&&x.t>S.t-60*DAY));o[k][l]=see?R[k][l]:-1}}return o}

// ---------- Lageberichte (C = nur eigene Abteilung, D = teilbar) ----------
function intel(S,role,cl,l,x){(S.intel||=[]).push({id:nid(S),t:S.t,role,cl,l,x,sh:0});if(S.intel.length>60)S.intel.shift()}
export function ensure(S){for(const l in LANDS)if(!(l in S.at))S.at[l]=LANDS[l][4];for(const k in PERSONS)if(!S.pe[k]){const p=PERSONS[k];S.pe[k]={loy:p[3],pw:p[4],know:[],st:''}}S.intel||=[]}
export const ROLEN={L:'Leitung',M:'Militär',S:'Spionage'};

// ---------- Der Kreis: Auftraggeber ----------
export const PAT={oil:['Meridian','Öl','Will hohe Ölpreise.'],arms:['Ironvale','Rüstung','Will Spannungen und Waffenkäufe.'],bank:['Halden & Roth','Banken','Will Ruhe an den Märkten und keinen Skandal.'],tech:['Helix','Tech','Will Daten, Überwachung und Kontrolle.']};
export const PATWHO={oil:'Graham Ellery',arms:'Judith Lockhart',bank:'Victor Halden',tech:'Nathan Crewe'};
export const PATROLE={L:'bank',M:'arms',S:'tech'};
const cntA=(S,k)=>S.players.reduce((a,p)=>a+(p.cnt['a:'+k]||0),0);
const netI=S=>Object.values(S.net||{}).reduce((a,n)=>a+n.i,0);
const HOW={oil:'Mögliche Wege: Sabotage an Anlagen, eine Krise am Golf inszenieren oder Streiks in einem Ölstaat finanzieren.',a_sabo:'Plus, dann Sabotage. Ein Ölstaat wirkt am stärksten.',a_crisis:'Plus, dann Krise inszenieren. Braucht eine Freigabe.',a_drill:'Plus, dann Manöver abhalten. Das Land ist egal.',a_arm:'Plus, dann Opposition bewaffnen. Braucht eine Freigabe.',moodlo:'Unruhe entsteht durch Manöver, Krisen, Sabotage und harte Entscheidungen bei Ereignissen.',a_train:'Plus, dann Ausbilder entsenden.',g:'Presse lenken hebt die Geheimhaltung. Riskante Aktionen senken sie.',oillo:'Diplomaten und Hilfsgelder für die Ölstaaten, keine Sabotage, keine Krisen.',e:'Einfluss steigt durch gelungene Wahlen, Putsche und erfüllte Kapitelziele.',a_watch:'Plus, dann Überwachen. Oder in den Akten eine Person antippen.',a_tap:'Plus, dann Regierung abhören.',neti:'Ein Land antippen und Informanten ausbauen.'};
const ORD={
 oil:[S=>({x:`Treibt den Ölpreis auf über ${Math.min(130,Math.round(S.oil+14))}.`,ty:'oil',v:Math.min(130,Math.round(S.oil+14))}),S=>({x:'Sabotiert eine Anlage, egal wo.',ty:'a',k:'sabo',v:1}),S=>({x:'Inszeniert eine Krise.',ty:'a',k:'crisis',v:1})],
 arms:[S=>({x:'Haltet zwei Manöver ab.',ty:'a',k:'drill',v:2}),S=>({x:'Bewaffnet irgendwo eine Opposition.',ty:'a',k:'arm',v:1}),S=>({x:`Die Welt soll unruhig bleiben: Stimmung unter ${Math.max(30,Math.round(S.mood-6))}.`,ty:'moodlo',v:Math.max(30,Math.round(S.mood-6))}),S=>({x:'Bildet zwei fremde Armeen aus.',ty:'a',k:'train',v:2})],
 bank:[S=>({x:`Haltet die Geheimhaltung über ${Math.min(90,Math.max(60,Math.round(S.g+5)))}.`,ty:'g',v:Math.min(90,Math.max(60,Math.round(S.g+5)))}),S=>({x:`Drückt den Ölpreis unter ${Math.max(55,Math.round(S.oil-10))}.`,ty:'oillo',v:Math.max(55,Math.round(S.oil-10))}),S=>({x:`Bringt den Einfluss auf ${Math.min(90,Math.round(S.e+8))}.`,ty:'e',v:Math.min(90,Math.round(S.e+8))})],
 tech:[S=>({x:'Überwacht drei Personen.',ty:'a',k:'watch',v:3}),S=>({x:'Hört eine Regierung ab.',ty:'a',k:'tap',v:1}),S=>({x:'Baut drei Stufen Informanten aus, egal wo.',ty:'neti',v:3})]};
function ordVal(S,o){return o.ty==='a'?cntA(S,o.k):o.ty==='neti'?netI(S):o.ty==='oil'||o.ty==='oillo'?S.oil:o.ty==='moodlo'?S.mood:o.ty==='g'?S.g:S.e}
function ordDone(S,o){const v=ordVal(S,o);return o.ty==='a'||o.ty==='neti'?v-o.base>=o.v:o.ty==='oillo'||o.ty==='moodlo'?v<=o.v:v>=o.v}
export function ordProg(S,o){const v=ordVal(S,o);return o.ty==='a'||o.ty==='neti'?`${Math.max(0,v-o.base)} von ${o.v}`:`jetzt ${Math.round(v)}`}
function newOrd(S,p){const o=pick(S,ORD[p])(S);o.base=o.ty==='a'||o.ty==='neti'?ordVal(S,o):0;o.end=S.t+ri(S,60,90)*DAY;o.id=nid(S);S.kr[p].o=o;const d=Math.round((o.end-S.t)/DAY);log(S,`Der Kreis, ${PAT[p][0]}: ${o.x} Frist ${d} Tage.`,'K');krm(S,p,pick(S,['Ein neuer Auftrag.','Wir haben eine Bitte.','Es gibt etwas zu tun.','Unsere Leute erwarten Folgendes.'])+` ${o.x} Ihr habt ${d} Tage.`,HOW[o.ty==='a'?'a_'+o.k:o.ty]||'')}
function krm(S,p,x,how){(S.krm||=[]).push({id:nid(S),t:S.t,p,x,how:how||''});if(S.krm.length>40)S.krm.shift()}
export function kreis(S){if(!S.kr){S.kr={};for(const p in PAT){S.kr[p]={f:55,o:null}}S.kr.next=S.t}
 if(S.t>=S.kr.next){S.kr.next=S.t+DAY;for(const p in PAT){const k=S.kr[p];if(!k.o){if(rnd(S)<.25||S.t-T0<3*DAY)newOrd(S,p);continue}
  if(!k.o.rem&&k.o.end-S.t<12*DAY&&!ordDone(S,k.o)){k.o.rem=1;krm(S,p,`Erinnerung: ${k.o.x} Noch ${Math.max(1,Math.round((k.o.end-S.t)/DAY))} Tage. Stand: ${ordProg(S,k.o)}.`)}
  if(ordDone(S,k.o)){k.f=cl(k.f+15);S.b+=35;S.e=cl(S.e+3);led(S,'Zuwendung: '+PAT[p][0],35,'b');log(S,`${PAT[p][0]} ist zufrieden. ${k.o.x.replace(/\.$/,'')}: erledigt. 35 Mio. $ fließen.`,'+');krm(S,p,pick(S,['Gut gemacht. Das Geld ist unterwegs.','Erledigt, wie besprochen. Wir vergessen das nicht.','Sauber. 35 Millionen sind überwiesen.']));k.o=null;for(const pl of S.players)xp(S,pl.id,8)}
  else if(S.t>=k.o.end){k.f=cl(k.f-12);log(S,`${PAT[p][0]} ist unzufrieden. Der Auftrag ist verfehlt.`,'!');krm(S,p,k.f<25?'Das war das letzte Mal, dass wir freundlich fragen. Ihr werdet die Folgen spüren.':pick(S,['Enttäuschend. Wir hatten mehr erwartet.','Die Frist ist vorbei. Wir merken uns das.','Andere Dienste sind zuverlässiger. Denkt darüber nach.']));k.o=null;
   if(k.f<25&&!(k.pun>S.t-120*DAY)){k.pun=S.t;const r=ri(S,0,2);if(r===0){S.b-=40;led(S,'Kürzung durch '+PAT[p][0],-40,'b');log(S,`${PAT[p][0]} lässt das Budget kürzen. Ein Anruf im Kongress genügte.`,'!')}else if(r===1){S.g=cl(S.g-10);log(S,`Eine Zeitung erhält Unterlagen über uns. Der Absender ist ${PAT[p][0]} nahe.`,'!')}else{S.e=cl(S.e-5);log(S,`${PAT[p][0]} arbeitet ab jetzt lieber mit anderen Diensten.`,'!')}}
   if(Object.keys(PAT).filter(q=>S.kr[q].f<=0).length>=2){for(const q in PAT)S.kr[q].f=40;S.L=cl(S.L-20);S.M=cl(S.M-20);S.S=cl(S.S-20);S.e=cl(S.e-10);log(S,'Der Kreis hat das Vertrauen in eure Führung verloren. Die Abteilungsleiter werden öffentlich gedemütigt und bleiben nur, weil niemand sonst den Dienst kennt. Beim nächsten Mal nicht.','K')}}}}}

const OILY=['ve','ir','iq','ng','kz','sa','ae'];
// Erpresste und gekaufte Personen arbeiten für uns
function pressMonth(S){for(const k in S.pe){const x=S.pe[k];if(x.st!=='erpresst'&&x.st!=='gekauft')continue;const l=PERSONS[k][2];
 S.at[l]=cl(S.at[l]+Math.max(1,Math.round(x.pw/4)));
 if(rnd(S)<.3){const o=Object.keys(PERSONS).filter(q=>q!==k&&PERSONS[q][2]===l&&!S.pe[q].st);if(o.length){const q=pick(S,o),t=reveal(S,q,null,x.st==='erpresst'?'S':'L');if(t)log(S,`${pName(k)} liefert uns etwas über ${pName(q)}.`,'+')}}
 x.loy=cl(x.loy-(x.st==='erpresst'?5:3));
 if(x.loy<25&&rnd(S)<.5){const was=x.st;x.st='';x.loy=cl(x.loy-15);if(was==='erpresst'){S.g=cl(S.g-5);log(S,`${pName(k)} hat sich aus der Erpressung befreit und einen Anwalt eingeschaltet.`,'!')}else log(S,`${pName(k)} nimmt kein Geld mehr von uns.`,'!')}}}

// ---------- Wahlen ----------
const NOEL=['ru','cn','kp','af','sa','ae','qa','cu','vn','ml','sd','ly','eg','sy','dz','kz','de','ch'];
export const EL_ACTS=['elprom','eldon','elscan','elpoll','inflp','inflc'];
const headOf=(S,l)=>S.gov?.[l]||Object.keys(PERSONS).find(k=>PERSONS[k][2]===l&&PERSONS[k][8]==='H');
function elInit(S){if(S.el)return;S.el={};S.gov||={};for(const l in LANDS){if(NOEL.includes(l))continue;const a=headOf(S,l),b=Object.keys(PERSONS).find(k=>PERSONS[k][2]===l&&PERSONS[k][8]==='O');if(!a||!b)continue;
 const d=l==='us'?100:ri(S,140,1100);S.el[l]={t:S.t+d*DAY,a,b,sh:50+ri(S,-6,6),kw:S.pe[a].loy>=S.pe[b].loy?(rnd(S)<.8?'a':'b'):(rnd(S)<.8?'b':'a'),pat:pick(S,Object.keys(PAT)),n:0}}}
export const elOf=(S,k)=>{const l=PERSONS[k]?.[2],e=S.el?.[l];return e&&(e.a===k||e.b===k)&&e.t-S.t<200*DAY&&e.t>S.t?e:null};
function elAdd(S,k,n){const e=elOf(S,k);if(!e||!n)return'';e.inv=1;e.sh=Math.max(5,Math.min(95,e.sh+(e.a===k?n:-n)));const me=e.a===k?e.sh:100-e.sh;return`${pName(k)} liegt jetzt bei ${Math.round(me)} %.`}
function elDrop(S,k){const e=elOf(S,k);if(!e)return;const l=PERSONS[k][2],o=Object.keys(PERSONS).filter(q=>PERSONS[q][2]===l&&q!==e.a&&q!==e.b&&catOf(q)==='P'&&!S.pe[q].st);if(!o.length){e.sh=e.a===k?10:90;return}const q=pick(S,o);if(e.a===k)e.a=q;else e.b=q;e.sh=e.a===q?42:58;log(S,`${LANDS[l][0]}: ${pName(q)} tritt an die Stelle von ${pName(k)}.`)}
function elMonth(S){for(const l in S.el||{}){const e=S.el[l];if(S.t<e.t){if(e.t-S.t<200*DAY)e.sh+=Math.round((50-e.sh)*.05+(rnd(S)-.5)*4);e.sh=Math.max(5,Math.min(95,e.sh));
  if(!e.warn&&e.t-S.t<45*DAY){e.warn=1;const w=e.kw==='a'?e.a:e.b;krm(S,e.pat,`${LANDS[l][0]} wählt in ${Math.round((e.t-S.t)/DAY)} Tagen. Wir wollen ${pName(w)} vorn sehen. Im Moment: ${Math.round(e.kw==='a'?e.sh:100-e.sh)} %.`,'Land antippen, Kandidaten antippen: fördern, Spender lenken, Skandal streuen, Umfragen fälschen, Influencer einsetzen.')}continue}
 const res=e.sh+(rnd(S)-.5)*8,win=res>=50?e.a:e.b,lose=win===e.a?e.b:e.a,ok=(e.kw==='a'?e.a:e.b)===win;S.gov[l]=win;
 S.at[l]=cl(S.at[l]+Math.round((S.pe[win].loy-50)/5));log(S,`Wahl in ${LANDS[l][0]}: ${pName(win)} gewinnt mit ${Math.round(Math.max(res,100-res))} %. ${pName(lose)} verliert.`,ok?'+':'!');
 const k=S.kr?.[e.pat];if(k){if(ok&&e.inv){k.f=cl(k.f+12);S.e=cl(S.e+2);S.b+=25;led(S,'Zuwendung: '+PAT[e.pat][0],25,'b');krm(S,e.pat,`${pName(win)} hat gewonnen. So soll es sein. 25 Mio. $ sind unterwegs.`)}else if(ok){k.f=cl(k.f+4)}else{k.f=cl(k.f-(e.t-S.t<1&&e.warn?10:6));krm(S,e.pat,`${pName(win)} hat gewonnen. Das war nicht vereinbart.`)}}
 const o=Object.keys(PERSONS).filter(q=>PERSONS[q][2]===l&&q!==win&&catOf(q)==='P'&&!['tot','verschwunden','gestürzt','zurückgetreten'].includes(S.pe[q].st));
 const nb=o.includes(lose)&&rnd(S)<.5?lose:(o.length?pick(S,o):lose);S.el[l]={t:S.t+ri(S,700,1100)*DAY,a:win,b:nb,sh:52+ri(S,-5,5),kw:rnd(S)<.5?'a':'b',pat:pick(S,Object.keys(PAT)),n:(e.n||0)+1}}}
// ---------- Influencer ----------
const infOwn=S=>Object.keys(PERSONS).filter(k=>catOf(k)==='I'&&['erpresst','gekauft'].includes(S.pe[k].st));
function infUse(S,l){const o=infOwn(S),loc=o.filter(k=>PERSONS[k][2]===l),k=loc[0]||o[0],x=S.pe[k];x.uses=(x.uses||[]).filter(t=>t>S.t-30*DAY);x.uses.push(S.t);let out={m:loc.length?1:.5,x:`Über ${pName(k)}${loc.length?'':', mit weniger Wirkung im Ausland'}.`};
 if(x.uses.length>=3&&rnd(S)<.35){x.st='';x.loy=cl(x.loy-25);S.g=cl(S.g-6);out.m*=-.5;out.x=`${pName(k)} fliegt auf: Ein Journalist weist nach, dass die Beiträge bezahlt sind. Die Wirkung kehrt sich um.`;log(S,out.x,'!')}return out}
// ---------- Erpressung: Forderungen und Veröffentlichung ----------
export const DEM=[['Abstimmen, wie wir es sagen','stimmt beim Thema „{T}“ so ab, wie wir es verlangen'],['Öffentlich Stellung nehmen','spricht öffentlich über „{T}“, in unserem Sinn'],['Mit dem Militärchef reden','redet mit dem Militärchef über „{T}“'],['Mit dem Staatschef reden','bringt „{T}“ beim Staatschef zur Sprache'],['Unterlagen liefern','liefert interne Unterlagen zum Thema „{T}“'],['Vertrag platzen lassen','lässt die Vereinbarung zum Thema „{T}“ platzen'],['Geld abzweigen','zweigt Geld aus dem Bereich „{T}“ auf unsere Konten ab'],['Unseren Kandidaten stützen','stellt sich beim Thema „{T}“ hinter unseren Wunschkandidaten'],['Einen Rivalen belasten','belastet einen Rivalen beim Thema „{T}“'],['Peking abweisen','lässt chinesische Angebote zum Thema „{T}“ platzen'],['Moskau abweisen','weist Moskau beim Thema „{T}“ zurück'],['Zurücktreten','tritt zurück, offiziell wegen des Themas „{T}“']];
export const TOP=['Ölvertrag','Dollar im Ölhandel','Militärbasis','Wahl','Pipeline','Hafenvertrag','Sanktionen','Waffenlieferungen','Kredit des Währungsfonds','Minenkonzessionen'];
function demand(S,p,k,d,t){const x=S.pe[k],P0=PERSONS[k],l=P0[2],pw=x.pw||P0[4],ch=72-pw*2.5+(x.loy-50)/4+(x.st==='gekauft'?-8:0),dt=DEM[d][1].replace('{T}',TOP[t]);
 if(rnd(S)*100>ch){x.loy=cl(x.loy-15);let m=`${pName(k)} weigert sich. Die Forderung „${DEM[d][0]}“ zum Thema „${TOP[t]}“ ist abgelehnt.`;if(rnd(S)<.25){x.st='';S.g=cl(S.g-5);m+=' Am nächsten Tag liegt ein Anwaltsschreiben auf dem Tisch. Der Hebel ist weg.'}log(S,m,'!');result(S,p.id,'Forderung abgelehnt',m);return}
 const others=c=>Object.keys(PERSONS).filter(q=>q!==k&&PERSONS[q][2]===l&&catOf(q)===c&&!S.pe[q].st);const M=Math.max(1,Math.round(pw/2));let ex='';
 switch(d){case 0:S.at[l]=cl(S.at[l]+M+(t===1&&OIL.includes(l)?3:0));ex=`${LANDS[l][0]} rückt näher an uns.`;break;
  case 1:S.at[l]=cl(S.at[l]+2);S.e=cl(S.e+1);S.mood=cl(S.mood+1);ex='Die Rede wird überall zitiert.';break;
  case 2:{const g=others('M')[0];if(g){S.pe[g].loy=cl(S.pe[g].loy+10);ex=`${pName(g)} ist uns jetzt geneigter.`}S.at[l]=cl(S.at[l]+2);break}
  case 3:{const h=headOf(S,l);if(h&&h!==k){S.pe[h].loy=cl(S.pe[h].loy+8);ex=`${pName(h)} hört zu.`}S.at[l]=cl(S.at[l]+3);break}
  case 4:{let n=0;for(const q of Object.keys(PERSONS).filter(q=>q!==k&&PERSONS[q][2]===l).slice(0,6)){if(n<2&&reveal(S,q,p.id,'S')){n++}}ex=n?`Wir wissen jetzt mehr über ${n} Personen in ${LANDS[l][0]}.`:'Die Unterlagen enthalten nichts Neues.';break}
  case 5:{const r=rvTop(S,l);if(r){S.rv[r][l]=Math.max(0,S.rv[r][l]-1);ex=`${RIV[r][0]} verliert in ${LANDS[l][0]} an Boden.`}S.at[l]=cl(S.at[l]+2);break}
  case 6:S.s+=5*pw;led(S,'Abgezweigt über '+pName(k),5*pw,'s');ex=`${5*pw} Mio. $ Schwarzgeld.`;break;
  case 7:{const e=S.el?.[l];if(e&&e.t>S.t){const w=e.kw==='a'?e.a:e.b;ex=elAdd(S,w,Math.round(M*1.5)+(t===3?2:0))||''}else{S.at[l]=cl(S.at[l]+1);ex='Gerade steht keine Wahl an.'}break}
  case 8:{const r=others('P')[0];if(r){S.pe[r].loy=cl(S.pe[r].loy-10);ex=elAdd(S,r,-5)||`${pName(r)} gerät unter Druck.`}break}
  case 9:S.rv.cn[l]=Math.max(0,(S.rv.cn[l]||0)-1);S.at[l]=cl(S.at[l]+2);ex='Peking geht leer aus.';break;
  case 10:S.rv.ru[l]=Math.max(0,(S.rv.ru[l]||0)-1);S.at[l]=cl(S.at[l]+2);ex='Moskau geht leer aus.';break;
  case 11:x.st='zurückgetreten';S.at[l]=cl(S.at[l]+Math.round((50-x.loy)/6)+3);elDrop(S,k);ex='Ein Platz ist frei geworden.';break}
 const m=`${pName(k)} ${dt}. ${ex}`;log(S,m,'+');result(S,p.id,'Forderung erfüllt',m);xpAll(S,p.id,6)}
function publish(S,p,k){const x=S.pe[k],l=PERSONS[k][2],f=PERSONS[k][6].find((q,i)=>q[0]==='*'&&x.know.includes(i)).slice(1);const sw=Math.round((50-x.loy)/4);
 x.st='gestürzt';S.at[l]=cl(S.at[l]+sw);S.mood=cl(S.mood-1);S.g=cl(S.g-2);S.e=cl(S.e+2);elDrop(S,k);
 const m=`Veröffentlicht: ${f} ${pName(k)} ist erledigt.`;log(S,m,'!');result(S,p.id,'Akte veröffentlicht',m)}
