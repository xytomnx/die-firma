# Drei echte Browser gegen den echten Server
from playwright.sync_api import sync_playwright as P
import sys,re,os
U='http://localhost:8123/' if len(sys.argv)<2 else sys.argv[1]
with P() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(proxy={'server':px,'bypass':'localhost'} if px else None);er=[]
    def mk(w,h):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,ignore_https_errors=True);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else 0);g.goto(U);return g
    A=mk(1180,820);B=mk(390,844);C=mk(1024,768)
    A.click('text=Neue Welt gründen');A.fill('#ln','TestTom');A.fill('#lp','1234');A.click('#lf .btn');A.wait_for_selector('.rl',timeout=15000);A.screenshot(path='test-out/3a.png')
    A.click('[data-a="rsel:L"]');A.click('[data-a="rok"]');A.wait_for_selector('text=Verstanden');A.click('text=Verstanden')
    A.click('#tel');A.click('[data-a="app:team"]');A.wait_for_timeout(400);A.screenshot(path='test-out/3b.png');code=A.inner_text('#telbody p:nth-of-type(2)').strip();print(code);A.click('.hm');A.click('.hm')
    for g,n,r in((B,'TestMo','M'),(C,'TestLu','S')):
        g.goto(U+'?welt='+code);g.fill('#ln',n);g.fill('#lp','4321');g.click('#lf .btn');g.wait_for_selector('.rl',timeout=15000);g.click(f'[data-a="rsel:{r}"]');g.click('[data-a="rok"]');g.wait_for_selector('text=Verstanden');g.click('text=Verstanden')
    A.click('[data-a="speed:4"]')
    # Nachricht
    B.click('#tel');B.click('[data-a="app:msg"]');B.fill('#tx','Gib mir erst einen Grund <b>');B.keyboard.press('Enter');B.wait_for_timeout(2500);B.screenshot(path='test-out/3c.png');B.click('.hm');B.click('.hm')
    # Ereignis abwarten
    for i in range(30):
        A.wait_for_timeout(2000)
        if A.locator('.dlg .btn').count(): A.click('.dlg .btn')
        n=A.evaluate("(__v().evs||[]).length")
        if n>=2: break
    for g in(A,B,C): g.click('[data-a="speed:0"]') if g is A else None
    A.wait_for_timeout(5000)
    ts=[g.evaluate('__v().t') for g in(A,B,C)];print('Zeit gleich',ts[0]==ts[1]==ts[2],A.evaluate('__v().evs.map(e=>e.id)'))
    # Freigabe über die Oberfläche
    done=False
    for l in A.eval_on_selector_all('.mk.ev','x=>x.map(e=>e.dataset.l)'):
        A.evaluate(f"document.querySelector('.mk[data-l=\"{l}\"]').click()");A.wait_for_timeout(500);A.screenshot(path='test-out/3d.png')
        o=A.locator('#pop .op:not([disabled]):has(svg)')
        if o.count():
            o.first.click();A.wait_for_timeout(1500);A.screenshot(path='test-out/3e.png');done=True
            for g in(B,C):
                g.wait_for_timeout(4500)
                if g.evaluate("__v().appr.some(a=>a.to===__v().me.id)"):
                    g.screenshot(path='test-out/3f.png');g.click('#tel');g.click('[data-a="app:appr"]');g.wait_for_timeout(400);g.screenshot(path='test-out/3g.png');g.click('text=Verweigern');g.wait_for_timeout(1500)
            A.wait_for_timeout(5000);A.click('#pop .x');A.click('#tel');A.click('[data-a="app:appr"]');A.wait_for_timeout(400);A.screenshot(path='test-out/3h.png');A.click('text=Anderen fragen');A.wait_for_timeout(1500);A.click('text=/Code benutzen/');A.wait_for_timeout(1800);A.screenshot(path='test-out/3i.png')
            break
        A.click('#pop .x')
    print('Freigabe geprüft',done)
    # Neustart
    A.reload();A.wait_for_timeout(800);A.click('text=Weiterspielen');A.wait_for_selector('#g',timeout=10000);A.wait_for_timeout(800);A.screenshot(path='test-out/3j.png');print('weiter',A.evaluate('__v().me.name'))
    print(er)
