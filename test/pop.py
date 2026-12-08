from playwright.sync_api import sync_playwright as P
import json
with P() as p:
    b=p.chromium.launch()
    for k,w,h in(('a',1180,820),('b',390,844)):
        g=b.new_page(viewport={'width':w,'height':h});g.goto('http://localhost:8123/');st=json.load(open('test-out/mid.json'));st['evs']=[{'id':x,'t':st['t'],'end':st['t']+4e8} for x in('k24' if 0 else 'o11','k01','p05','m10')];g.evaluate("s=>{localStorage.setItem('firma.solo',s);localStorage.setItem('firma.help','1')}",json.dumps(st));g.reload();g.click('text=Allein');g.wait_for_timeout(700)
        g.evaluate("document.querySelector('.mk.ev[data-l=ir]').click()");g.wait_for_timeout(700);g.screenshot(path=f'test-out/p{k}.png')
