import sys
from playwright.sync_api import sync_playwright
url=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':844,'height':390});errs=[]
    pg.on('pageerror',lambda e:errs.append('pageerror: '+str(e)));pg.on('console',lambda m:errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto(url);pg.wait_for_timeout(3000)
    r=pg.evaluate("[typeof update,typeof draw,units.length,buildings.length,creeps.length,trees.length]")
    print(r,errs);b.close()
