from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[];g=b.new_page(viewport={'width':1180,'height':820},has_touch=True);g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8123/');g.evaluate("localStorage.setItem('firma.help','1')");g.click('text=Allein')
    g.wait_for_timeout(500);g.click('[data-a="speed:4"]');g.evaluate("document.querySelector('.mk.ev').click()");g.wait_for_timeout(300);g.click('#pop .op >> nth=0');g.wait_for_timeout(600);g.screenshot(path='test-out/r1.png');g.click('.dlg .btn')
    g.click('#plus');g.click('[data-a="pick:dipl"]');g.wait_for_timeout(300);g.screenshot(path='test-out/r2.png');g.click('[data-a="act:dipl:ng"]');g.wait_for_timeout(82000);g.screenshot(path='test-out/r3.png');print(er)
