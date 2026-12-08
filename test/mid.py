import json,sys
from playwright.sync_api import sync_playwright as P
st=open('test-out/mid.json').read()
with P() as p:
    b=p.chromium.launch();er=[]
    for k,w,h in(('M',1180,820),('N',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},has_touch=True);g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://localhost:8123/')
        g.evaluate("s=>{localStorage.setItem('firma.solo',s);localStorage.setItem('firma.help','1')}",st);g.reload();g.click('text=Allein weiterspielen');g.wait_for_timeout(900);i=0
        def sh():
            global i
            g.wait_for_timeout(350);g.screenshot(path=f'test-out/{k}{sh.i}.png');sh.i+=1
        sh.i=0;sh();g.click('#chap');sh();g.click('.sh .it >> nth=2');sh();g.click('#pop .x')
        g.evaluate("document.querySelector('.mk.ev').click()");sh();g.click('#pop .x')
        g.click('#plus');sh();g.click('[data-a="pick:elect"]');sh();g.click('.sh .x')
        g.click('[data-a="sheet:spitzel"]');sh();g.click('.sh .x');g.click('[data-a="sheet:medien"]');sh();g.click('.sh .x');g.click('[data-a="sheet:geld"]');sh();g.click('.sh .x');g.click('#chap');sh();g.click('.sh .x');g.click('[data-a="sheet:akten"]');g.click('[data-a="af:bekannt"]');g.click('.sh .it >> nth=0');g.wait_for_timeout(500);sh();g.click('.sh .x');g.click('#tel');g.click('[data-a="app:sec"]');sh()
    print(er)
