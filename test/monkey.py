import sys,random
from playwright.sync_api import sync_playwright as P
eng=sys.argv[1] if len(sys.argv)>1 else 'chromium';sec=int(sys.argv[2]) if len(sys.argv)>2 else 120
with P() as p:
    b=getattr(p,eng).launch();er=[]
    for w,h in((1180,820),(390,844)):
        g=b.new_page(viewport={'width':w,'height':h},has_touch=True);g.route('**/functions/**',lambda r:r.abort());g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('http://localhost:8123/');g.evaluate("localStorage.clear()");g.reload();g.click('text=Allein');g.click('text=Verstanden');g.click('[data-a="speed:4"]')
        r=random.Random(w);import time;t=time.time();n=0
        while time.time()-t<sec:
            els=g.locator('[data-a]:visible, .op:visible, .btn:visible')
            c=els.count()
            if c:
                e=els.nth(r.randrange(c));a=e.get_attribute('data-a') or ''
                if a in('leave','reset') or a.startswith('speed:0'): continue
                try:e.click(timeout=800,force=True);n+=1
                except Exception:pass
            g.wait_for_timeout(60)
        v=g.evaluate("JSON.stringify(window.__v&&{t:__v.t,b:__v.b,g:__v.g})");print(eng,w,n,'Klicks',v)
        txt=g.inner_text('body')
        if 'undefined' in txt or 'NaN' in txt: er.append('Text: undefined/NaN')
    print(er[:5])
