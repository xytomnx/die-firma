# Langer Test: zwei echte Spieler tippen 6 Minuten lang zufällig auf der Live-Seite herum
from playwright.sync_api import sync_playwright as P
import os,random,time,sys
random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 4);U=sys.argv[1]
with P() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(proxy={'server':px,'bypass':'localhost'} if px else None);er=[]
    def mk(w,h):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,ignore_https_errors=True);g=c.new_page();g.on('pageerror',lambda e:er.append('JS '+str(e)[:200]));g.on('console',lambda m:er.append(m.text[:160]) if m.type=='error' else 0);g.goto(U);return g
    A=mk(1180,820);B=mk(390,844)
    def join(g,code,n,r):
        if code: g.goto(U+'?welt='+code)
        else: g.click('text=Neue Welt gründen')
        g.fill('#ln',n);g.fill('#lp','1234');g.click('#lf .btn');g.wait_for_selector('.rl',timeout=20000)
        for x in r: g.click(f'[data-a="rsel:{x}"]')
        g.click('[data-a="rok"]');g.wait_for_selector('text=Verstanden');g.click('text=Verstanden')
    join(A,'','TestEva','L');code=A.evaluate('__v().code');join(B,code,'TestPaul','MS');print(code)
    end=time.time()+float(sys.argv[3]) if len(sys.argv)>3 else time.time()+330;n=0;over=0
    while time.time()<end:
        g=random.choice((A,B))
        if g.evaluate("__v()&&__v().speed<4"): g.evaluate("document.querySelector('[data-a=\"speed:4\"]').click()")
        a=g.evaluate("""()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width&&r.height};const o=document.querySelector('#ov');const s=o&&!o.hidden?o:document;let x=[...s.querySelectorAll('[data-a]:not(:disabled)')].filter(vis).filter(e=>!/^(speed|leave|dlg:roles|zoom)/.test(e.dataset.a));const pri=x.filter(e=>/^(opt|appr|dlgx|land|act:)/.test(e.dataset.a));if(pri.length&&Math.random()<.6)x=pri;const e=x[Math.floor(Math.random()*x.length)];if(!e)return'';const a=e.dataset.a;e.click();return a}""");n+=1;g.wait_for_timeout(random.choice((120,300,700)))
        if g.evaluate("document.documentElement.scrollWidth>innerWidth+1"): over+=1
    v=A.evaluate('(()=>{const v=__v();return [new Date(v.t).toISOString(),v.b,v.g,v.e,v.evs.length,v.log.length,v.me.rank,v.players.map(p=>p.rank)]})()');print(n,'Klicks',v,'Überlauf',over);print(er[:6],len(er));A.screenshot(path='test-out/x1.png');B.screenshot(path='test-out/x2.png')
