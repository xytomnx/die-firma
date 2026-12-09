from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[]
    for k,w,h in(('A',1180,820),('B',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},has_touch=True);g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else 0)
        g.goto('http://localhost:8123/');g.evaluate("localStorage.clear()");g.reload();g.click('text=Allein');g.click('text=Verstanden')
        g.evaluate("document.querySelector('.mk[data-l=\"ng\"]').click()");g.wait_for_timeout(300)
        if g.locator('#pop [data-a="info"]').count():g.click('#pop [data-a="info"]')
        g.wait_for_timeout(300);g.screenshot(path=f'test-out/{k}n1.png')
        g.click('#pop [data-a="net:ng:w"]');g.wait_for_timeout(400);g.locator('#pop .pb').evaluate("e=>e.scrollTop=9999");g.screenshot(path=f'test-out/{k}n2.png')
        g.click('[data-a="speed:4"]');g.wait_for_timeout(9000);g.click('[data-a="speed:0"]')
        g.click('#pop .x');g.click('#plus');g.wait_for_timeout(300);g.screenshot(path=f'test-out/{k}n3.png')
        v=g.evaluate("JSON.stringify(__v().net.ng)+JSON.stringify(__v().rv)");print(k,v)
    print(er)
