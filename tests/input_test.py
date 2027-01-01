"""آزمون ورودی واقعی: لمس جوی‌استیک، دکمه‌ی شلیک و دکمه‌ی بیس باید روی بازی اثر بگذارد."""
import sys
from playwright.sync_api import sync_playwright
url=sys.argv[1];ok=True
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':844,'height':390});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(url);pg.wait_for_timeout(2500)
    def chk(name,cond):
        global ok;print(('✓ ' if cond else '✗ ')+name);ok=ok and cond
    pg.evaluate("reset();waveT=999;units=[];hero.x=1500;hero.y=laneY(1500);hero.hp=HERO_HP")
    x0=pg.evaluate("hero.x")
    pg.mouse.move(105,275);pg.mouse.down();pg.mouse.move(165,275,steps=4);pg.wait_for_timeout(800);pg.mouse.up()
    chk('جوی‌استیک قهرمان را حرکت می‌دهد',pg.evaluate("hero.x")>x0+60)
    pg.evaluate("hero.recall=0")
    a0=pg.evaluate("hero.ammo");pg.mouse.move(749,280);pg.mouse.down();pg.mouse.up();pg.wait_for_timeout(300)
    chk('دکمه‌ی شلیک تیر می‌زند',pg.evaluate("hero.ammo")<a0)
    pg.wait_for_timeout(800)
    pg.mouse.move(648,338);pg.mouse.down();pg.mouse.up();pg.wait_for_timeout(200)
    chk('دکمه‌ی بیس تله‌پرت را شروع می‌کند',pg.evaluate("hero.recall")>0)
    pg.evaluate("over='win'");pg.wait_for_timeout(200)
    pg.mouse.move(400,200);pg.mouse.down();pg.mouse.up();pg.wait_for_timeout(500)
    chk('لمس بعد از پایان بازی را دوباره شروع می‌کند',pg.evaluate("over===null"))
    # اجرای چند ثانیه‌ی واقعی حلقه
    t=pg.evaluate("units.length");pg.wait_for_timeout(3500)
    chk('حلقه‌ی بازی بدون خطا ادامه دارد',not errs)
    print(errs);b.close()
sys.exit(0 if ok else 1)
