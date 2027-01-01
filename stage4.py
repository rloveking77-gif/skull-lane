# مرحله ۴: جوجه‌ی قابل انتخاب + دمو شخصیت‌ها
import sys
F={}
def swap(p,old,new):
    s=F.get(p) or open(p,encoding='utf-8').read()
    if s.count(old)!=1: sys.exit('خطا در %s . چیزی تغییر نکرد.'%p)
    F[p]=s.replace(old,new)
swap('src/js/data/heroes.js','const HERO_DEF=HEROES.skull;',"HEROES.chick={...HEROES.skull,id:'chick',name:'جوجه',hp:650,speed:210,range:300,fireDelay:.6};\nlet HERO_DEF=HEROES.skull;")
swap('src/js/data/balance.js','const HERO_SPEED=','let HERO_SPEED=')
m='src/js/main.js'
swap(m,'function loop(now){','let run=0,demo=false;\nfunction loop(now,id){\n  if(id!==run)return;')
swap(m,'  draw();\n  requestAnimationFrame(loop);','  draw();\n  requestAnimationFrame(t=>loop(t,id));')
swap(m,'reset();last=performance.now();requestAnimationFrame(loop);},3200)','startGame(false);},3200)')
swap(m,"const h=HEROES.skull; // فعلاً یک هیرو داریم","let sel=HERO_DEF.id;")
a="""<div class="card on"><img src="${IMG.nhead.src}" alt=""><span>${h.name}</span></div>
      <div class="card lock">🔒<small>به زودی</small></div>"""
swap(m,a,"""<div class="card" data-id="skull"><img src="${IMG.nhead.src}" alt=""><span>${HEROES.skull.name}</span></div>
      <div class="card" data-id="chick"><img src="${IMG.bbody.src}" alt=""><span>${HEROES.chick.name}</span></div>""")
swap(m,'<div>جان ${h.hp} · آسیب ${h.damage} · سرعت ${h.speed}</div>','<div class="info"></div>')
swap(m,"s.el.querySelector('.go').onclick=()=>{s.close();showLoading();};","""const pick=id=>{sel=id;const h=HEROES[id];
    s.el.querySelectorAll('[data-id]').forEach(c=>c.classList.toggle('on',c.dataset.id===id));
    s.el.querySelector('.info').textContent='جان '+h.hp+' · سرعت '+h.speed+' · برد '+h.range;};
  s.el.querySelectorAll('[data-id]').forEach(c=>c.onclick=()=>pick(c.dataset.id));pick(sel);
  s.el.querySelector('.go').onclick=()=>{s.close();useHero(sel);showLoading();};""")
swap(m,'\nshowMenu(showHeroSelect);',"""
// ظاهر دو شخصیت بین بازیکن و حریف جابه‌جا می‌شود
const skullDraw=drawHero,botDraw=drawBot,skullMuz=heroMuzzle,chickMuz=botMuzzle;
function asHero(B,fn){ // موقتاً B را جای قهرمان می‌گذارد تا شکل اسکلت روی او رسم شود
  const keep={...hero};
  Object.assign(hero,{x:B.x,y:B.y,face:B.face,walk:B.walk,moving:B.moving,aim:B.aim,aimT:B.aimT,kickT:B.kickT,flash:B.flash,raise:B.aimT>0?1:0,mouth:0});
  const r=fn();Object.assign(hero,keep);return r;
}
function drawChickHero(){
  const h=hero,t=performance.now()/1000,w=h.moving?1:0,step=Math.sin(h.walk)*w,bob=Math.abs(Math.sin(h.walk))*5*w+Math.sin(t*2.5)*2.5*(1-w);
  g.save();if(h.dead)g.globalAlpha=Math.max(0,1-h.deadT);
  shadow(h.x,h.y+42,60);g.translate(h.x,h.y);g.scale(h.face,1);
  bPiece('bshoeL',484,1174,null,0,step*9,-Math.max(0,step)*8);
  bPiece('bshoeR',890,1174,null,0,-step*9,-Math.max(0,-step)*8);
  g.translate(0,-bob);bPiece('bbody',276,289,[700,1100],step*.04);
  bPiece('bbaton',94,165,[185,740],Math.sin(t*3.2)*.28);
  const a=h.aimT>0?h.aim:(h.face>0?0:Math.PI),aa=h.face<0?Math.PI-a:a,k=botKick(h);
  bPiece('bgun',1204,531,GUN_PIV,aa-BAR-.55*k);
  g.restore();
  if(h.dead)return;
  bar(h.x,h.y-125,80,h.hp/HERO_HP,'#5ddc5d');
  for(let i=0;i<6;i++)circle(h.x-30+i*12,h.y-110,4,i<h.ammo?'#ffd21e':'#3a3a3a','#111',1);
  if(h.recall>0)drawRecall(h,h.recall);
}
function useHero(id){
  const h=HEROES[id],c=id==='chick';
  HERO_DEF=h;HERO_SPEED=h.speed;RANGE=h.range;DAMAGE=h.damage;FIRE_DELAY=h.fireDelay;RELOAD=h.reload;HERO_HP=h.hp;
  drawHero=c?drawChickHero:skullDraw;
  heroMuzzle=c?a=>chickMuz(hero,a):skullMuz;
  botMuzzle=c?(B,a)=>asHero(B,()=>skullMuz(a)):chickMuz;
  drawBot=!c?botDraw:B=>{
    asHero(B,()=>{shadow(B.x,B.y+30,50);const m=heroMuzzle;heroMuzzle=skullMuz;drawHeroLive(true);heroMuzzle=m;});
    bar(B.x,B.y-150,90,B.hp/B.max,'#ff5a4d');if(B.recall>0)drawRecall(B,B.recall);
  };
}

const botBrain=updateBot;
updateBot=dt=>{ // در دمو، حریف فقط آدمک تمرینی است
  if(!demo)return botBrain(dt);
  waveT=WAVE_EVERY;bot.flash-=dt;bot.cd=1;bot.moving=false;bot.x=SPAWN.x+260;bot.y=SPAWN.y;
  if(bot.dead||bot.hp<bot.max*.4){bot.dead=0;bot.hp=bot.max;}
};
function startGame(isDemo){
  demo=isDemo;reset();
  last=performance.now();const id=++run;requestAnimationFrame(t=>loop(t,id));
}
function openDemo(id){
  id=typeof id==='string'?id:'skull';useHero(id);startGame(true);
  const s=screenBox('<div class="row"><button class="sw">تعویض هیرو</button><button class="back">منو</button></div>');
  s.el.style.cssText+=';background:none;pointer-events:none;justify-content:flex-start;padding-top:52px';
  s.el.querySelector('.row').style.pointerEvents='auto';
  s.el.querySelector('.sw').onclick=()=>{s.close();openDemo(id==='skull'?'chick':'skull');};
  s.el.querySelector('.back').onclick=()=>{s.close();run++;showMenu(showHeroSelect);};
}

showMenu(showHeroSelect);""")
u='src/js/ui/menu.js'
swap(u,"if(id!=='start'){","if(id!=='start'&&id!=='demo'){")
swap(u,'onStart();},200)',"(id==='demo'?openDemo:onStart)();},200)")
for p,s in F.items(): open(p,'w',encoding='utf-8').write(s)
print('OK')
