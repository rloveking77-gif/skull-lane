"""آزمون مقایسه: یک سناریوی ثابت را روی یک نسخه‌ی بازی اجرا و وضعیت را ثبت می‌کند."""
import sys,json
from playwright.sync_api import sync_playwright
JS="""
(()=>{
  setLogicSeed(20260101);
  const setMove=(x,y)=>{if(typeof intent!=='undefined'){intent.mx=x;intent.my=y;}else{stick.dx=x;stick.dy=y;}};
  const R=v=>Math.round(v*1000)/1000;
  const snap=(t)=>({t,h:[R(hero.x),R(hero.y),R(hero.hp),+!!hero.dead,hero.ammo,R(hero.recall),R(hero.cd)],
    b:[R(bot.x),R(bot.y),R(bot.hp),+!!bot.dead,+!!bot.retreat,R(bot.recall)],
    u:units.map(u=>[u.team[0],+!!u.far,R(u.x),R(u.y),R(u.hp)]),
    c:creeps.map(c=>[R(c.x),R(c.y),R(c.hp),+!!c.dead]),
    bl:buildings.map(b=>[R(b.hp),+!!b.dead]),
    bu:[buff.blue.far,buff.blue.melee,buff.red.far,buff.red.melee],wn:waveN,ov:over,nb:bullets.length});
  const out={};
  function run(name,seconds,script){
    reset();hero.hp=HERO_HP;const log=[];
    const N=Math.round(seconds*30);
    for(let i=0;i<N;i++){
      script(i/30,i);
      update(1/30);
      if(i%150===0)log.push(snap(+(i/30).toFixed(1)));
    }
    log.push(snap(seconds));out[name]=log;
  }
  // سناریو ۱: قهرمان بی‌حرکت در بیس
  run('idle',200,()=>{});
  // سناریو ۲: قهرمان جلو می‌رود، تیر می‌زند، تله‌پرت می‌زند، می‌میرد و ...
  run('play',420,(t,i)=>{
    const ph=Math.floor(t/25)%6;
    if(ph===0)setMove(1,0);else if(ph===1)setMove(1,.35);else if(ph===2)setMove(0,0);else if(ph===3)setMove(-1,-.2);else if(ph===4)setMove(.6,.6);else setMove(0,0);
    if(i%13===0)shoot(null);
    if(i%410===5)toggleRecall();
    if(i%97===0&&ph===2)shoot(Math.PI*.9);
  });
  // سناریو ۳: قهرمان وسط نقشه می‌ایستد (جنگ‌های بزرگ + ربات)
  run('mid',240,(t,i)=>{
    if(i===0){hero.x=3700;hero.y=laneY(3700);}
    setMove(Math.sin(t/3)*.8,Math.cos(t/4)*.5);
    if(i%11===0)shoot(null);
  });
  return out;
})()
"""
def run(url):
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':844,'height':390})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(url);pg.wait_for_timeout(2500)
        r=pg.evaluate(JS);b.close()
        return r,errs
if __name__=='__main__':
    url,outf=sys.argv[1],sys.argv[2]
    r,errs=run(url)
    json.dump(r,open(outf,'w'));print('saved',outf,{k:len(v) for k,v in r.items()},'errors',errs)
