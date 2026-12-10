from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.webkit.launch();er=[]
    for k,w,h in (('i',1180,820),('h',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},has_touch=True);g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('http://localhost:8123/');g.evaluate("localStorage.clear()");g.reload();g.click('text=Allein');g.click('text=Verstanden')
        g.wait_for_timeout(800);print(g.inner_text('#ov')[:200] if g.locator('#ov').count() else '');[g.click('#ov .btn >> nth=0') for _ in range(3) if g.locator('#ov .btn').count()];g.click('#nel');g.wait_for_timeout(400)
        g.click('#pop [data-a="sheet:person:us_o"]');g.wait_for_timeout(400);g.screenshot(path=f'test-out/{k}el2.png');g.click('.sh .x')
        g.evaluate("(()=>{const s=JSON.parse(localStorage['firma.solo']);s.pe.ve_p3.know=[0];s.pe.ve_p3.st='erpresst';s.pe.ve_p3.pr=2;localStorage['firma.solo']=JSON.stringify(s)})()");g.reload();g.wait_for_timeout(800)
        for t in ['Allein','Verstanden']:
            if g.locator('text='+t).count():g.click('text='+t)
        [g.click('#ov .btn >> nth=0') for _ in range(3) if g.locator('#ov .btn').count()];g.wait_for_timeout(500);g.evaluate("document.querySelector('path[data-c=\"ve\"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))");g.wait_for_timeout(300)
        g.click('#pop [data-a="sheet:person:ve_p3"]');g.wait_for_timeout(300);g.click('[data-a="dm:ve_p3:0"]');g.wait_for_timeout(200);g.screenshot(path=f'test-out/{k}el3.png');g.click('[data-a="dmt:ve_p3:0:1"]');g.wait_for_timeout(600);g.screenshot(path=f'test-out/{k}el4.png')
    print(er)
