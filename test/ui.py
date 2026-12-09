import sys
from playwright.sync_api import sync_playwright as P
sizes={'ipad':(1180,820),'ipadp':(820,1180),'mini':(744,1133),'k':(1024,768),'h':(390,844),'s':(360,740),'q':(844,390)}
with P() as p:
    b=p.chromium.launch();er=[]
    for k,(w,h) in sizes.items():
        g=b.new_page(viewport={'width':w,'height':h},has_touch=True);g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else 0)
        g.goto('http://localhost:8123/');g.wait_for_timeout(500);g.screenshot(path=f'test-out/{k}0.png')
        g.click('text=Allein');g.wait_for_timeout(500);g.screenshot(path=f'test-out/{k}1.png');g.click('text=Verstanden')
        g.click('[data-a="speed:4"]');g.wait_for_timeout(2500)
        [g.click('.dlg .btn') for _ in range(3) if g.locator('.dlg .btn').count()]
        g.click('[data-a="speed:0"]');g.wait_for_timeout(300)
        for s in ['.dlg .btn']:
            if g.locator(s).count(): g.click(s)
        g.screenshot(path=f'test-out/{k}2.png')
        m=g.locator('.mk.ev').first
        if m.count(): m.click(force=True);g.wait_for_timeout(400);g.screenshot(path=f'test-out/{k}3.png');g.click('#pop .x')
        g.click('#plus');g.wait_for_timeout(300);g.screenshot(path=f'test-out/{k}4.png');g.click('.sh .x')
        g.click('#tel');g.wait_for_timeout(400);g.screenshot(path=f'test-out/{k}5.png');g.click('[data-a="app:team"]');g.wait_for_timeout(200);g.screenshot(path=f'test-out/{k}6.png');g.click('.hm');g.click('.hm')
        g.click('[data-a="sheet:akten"]');g.wait_for_timeout(500);g.screenshot(path=f'test-out/{k}7.png')
    print(er)
