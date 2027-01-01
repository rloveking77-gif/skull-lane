"""مقایسه‌ی تصویر: چند صحنه‌ی ثابت در دو نسخه رسم می‌شود و پیکسل‌به‌پیکسل مقایسه می‌شود."""
import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
SCENES={
 'start':"reset();",
 'mid':"reset();hero.x=3500;hero.y=laneY(3500);for(let i=0;i<30*50;i++)__step(1/30);hero.x=bot.x-250>0?Math.min(bot.x-250,5200):3500;hero.y=laneY(hero.x)+40;",
 'forest':"reset();const t=trees.find(t=>t.kind==='tree'&&t.x>1500);hero.x=t.x-120;hero.y=t.y+160;",
 'desert':"reset();const t=trees.find(t=>t.kind==='dead'&&t.x>6000);hero.x=t.x-100;hero.y=t.y+150;",
 'camp':"reset();const c=creeps[0];hero.x=c.x-180;hero.y=c.y+60;",
 'plaza':"reset();hero.x=PLAZA.x;hero.y=PLAZA.y+60;"
}
def shot(url,scene):
    with sync_playwright() as p:
        b=p.chromium.launch();ctx=b.new_context(viewport={'width':844,'height':390})
        pg=ctx.new_page()
        pg.add_init_script("window.requestAnimationFrame=()=>0;const _n=5000;performance.now=()=>_n;let _r=99991;Math.random=()=>{_r=(_r+0x6D2B79F5)>>>0;let t=_r;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};")
        pg.goto(url);pg.wait_for_timeout(2500)
        pg.evaluate("window.__step=(dt)=>{update(dt);if(typeof fxProcessEvents!=='undefined'){if(!over)fxUpdate(dt);fxProcessEvents();}};setLogicSeed(777);"+SCENES[scene]+";(typeof setFrameDt!=='undefined')?setFrameDt(.016):(lastDt=.016);cam.init=false;draw();")
        pg.wait_for_timeout(2500)
        pg.evaluate("cam.init=false;draw();")
        png=pg.screenshot();b.close();return Image.open(io.BytesIO(png)).convert('RGB')
if __name__=='__main__':
    old,new=sys.argv[1],sys.argv[2];bad=0
    for sc in SCENES:
        a=shot(old,sc);b=shot(new,sc)
        diff=ImageChops.difference(a,b);bbox=diff.getbbox()
        n=sum(1 for px in diff.convert('L').point(lambda v:255 if v else 0).histogram()[255:]) if bbox else 0
        print(sc,'یکسان ✓' if not bbox else f'تفاوت: {n} پیکسل، ناحیه {bbox}')
        if bbox:bad+=1;a.save(f'/tmp/vis_{sc}_old.png');b.save(f'/tmp/vis_{sc}_new.png')
    sys.exit(1 if bad else 0)
