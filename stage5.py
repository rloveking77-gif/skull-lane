# مرحله ۵: انتخاب شخصیت در دمو + میدان تمرین کوچک
import sys
p='src/js/main.js'
s=open(p,encoding='utf-8').read()
def swap(old,new):
    global s
    if s.count(old)!=1: sys.exit('خطا: متن مورد انتظار پیدا نشد. چیزی تغییر نکرد.')
    s=s.replace(old,new)
swap('function showHeroSelect(){','function showHeroSelect(forDemo){')
swap('<h2>انتخاب هیرو</h2>',"<h2>${forDemo===true?'دمو شخصیت‌ها':'انتخاب هیرو'}</h2>")
swap('s.close();useHero(sel);showLoading();','s.close();useHero(sel);if(forDemo===true)startDemo();else showLoading();')
a=s.index('const botBrain=updateBot;'); z=s.index('\nshowMenu(showHeroSelect);',a)
s=s[:a]+'''const ARENA=[3050,5650]; // فقط وسط لاین، بین دو تاور اول
const botBrain=updateBot;
updateBot=dt=>{ // در دمو نه حریف هست، نه موج
  if(!demo)return botBrain(dt);
  waveT=WAVE_EVERY;bot.dead=1e9;
  hero.x=Math.max(ARENA[0],Math.min(ARENA[1],hero.x));
  for(const b of buildings)if(b.dead||b.hp<BLD.tower.hp*.3){b.dead=false;b.hp=BLD.tower.hp;}
};
function startGame(isDemo){
  demo=isDemo;reset();
  if(demo){
    buildings=buildings.filter(b=>Math.abs(b.x-MIDX)<1200);
    creeps=[];bot.dead=1e9;hero.x=MIDX;
  }
  last=performance.now();const id=++run;requestAnimationFrame(t=>loop(t,id));
}
function startDemo(){
  startGame(true);
  const s=screenBox('<div class="row"><button class="sw">تعویض هیرو</button><button class="back">منو</button></div>');
  s.el.style.cssText+=';background:none;pointer-events:none;justify-content:flex-start;padding-top:52px';
  s.el.querySelector('.row').style.pointerEvents='auto';
  const leave=()=>{s.close();run++;};
  s.el.querySelector('.sw').onclick=()=>{leave();showHeroSelect(true);};
  s.el.querySelector('.back').onclick=()=>{leave();showMenu(showHeroSelect);};
}
function openDemo(){showHeroSelect(true);}
'''+s[z:]
open(p,'w',encoding='utf-8').write(s)
print('OK')
