from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.webkit.launch();g=b.new_page(viewport={'width':390,'height':844},has_touch=True);er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('http://localhost:8123/');g.evaluate("localStorage.clear()");g.reload();g.click('text=Allein');g.click('text=Verstanden');h=lambda:print(g.inner_text('#hint')[:90])
    h();g.evaluate("document.querySelector('.mk.ev').click()");g.wait_for_timeout(300);g.click('#pop .op >> nth=0');g.wait_for_timeout(500)
    if g.locator('.dlg .btn').count():g.click('.dlg .btn')
    h();g.click('[data-a="speed:2"]');g.wait_for_timeout(1500);g.click('[data-a="speed:0"]');g.click('#tel');g.wait_for_timeout(300);g.screenshot(path='test-out/tel1.png');g.click('[data-a="app:kreis"]');g.wait_for_timeout(300);g.screenshot(path='test-out/tel2.png');g.click('.hm');g.click('.hm')
    h();g.evaluate("document.querySelector('.mk[data-l=\"ng\"]').click()");g.wait_for_timeout(300)
    if g.locator('#pop [data-a="info"]').count():g.click('#pop [data-a="info"]')
    g.click('#pop [data-a="net:ng:w"]');g.wait_for_timeout(300);g.click('#pop .x');h()
    g.click('#plus');g.click('[data-a="pick:dipl"]');g.click('[data-a="act:dipl:ng"]');g.wait_for_timeout(300);h()
    g.click('[data-a="speed:4"]');g.wait_for_timeout(500);h();g.screenshot(path='test-out/tut.png')
    for i in range(50):
        g.wait_for_timeout(2000)
        if g.locator('.dlg .btn').count():g.click('.dlg .btn')
        if 'abgeschlossen' in g.inner_text('#hint'):break
    h();print(er)
