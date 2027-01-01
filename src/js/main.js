/* شروع بازی، صفحه‌ی انتخاب هیرو، لودینگ و حلقه‌ی اصلی. */
EVENTS_ON=true;
reset();
let last=performance.now();
let run=0,demo=false;
function loop(now,id){
  if(id!==run)return;
  const dt=Math.min(.033,(now-last)/1000);last=now;
  setFrameDt(dt);pollInput();
  update(dt);
  if(!over)fxUpdate(dt);
  fxProcessEvents();
  draw();
  requestAnimationFrame(t=>loop(t,id));
}

const HINTS=[
  'روی دکمه‌ی شلیک بزنید تا هیرو خودکار به هدف نزدیک حمله کند.',
  'دکمه‌ی شلیک را بکشید تا خودتان نشانه بگیرید.',
  'در بیس خودتان جان هیرو دوباره پر می‌شود.',
  'دکمه‌ی بازگشت شما را به بیس می‌برد؛ حرکت کردن آن را لغو می‌کند.'
];

const CSS=`
.scr{position:fixed;left:0;top:0;z-index:10;transform-origin:0 0;box-sizing:border-box;padding:4% 6%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:radial-gradient(circle at 50% 30%,#5f8f3a,#14261a 75%);color:#ffe9bd;font:bold 16px Tahoma,sans-serif;direction:rtl;text-align:center}
.scr h2{margin:0;font-size:22px;text-shadow:0 3px 0 #000}
.row{display:flex;gap:14px;align-items:center;justify-content:center}
.scr button{font:inherit;color:#ffe9bd;background:#6b3f20;border:3px solid #2e1a0c;border-radius:12px;padding:10px 26px;box-shadow:inset 0 2px 0 #9a6536,0 4px 0 #0006}
.scr button.go{background:#d9651f;border-color:#ffb02e}
.card{width:120px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#4a2c17;border:3px solid #2e1a0c;border-radius:14px}
.card.on{border-color:#ffb02e;box-shadow:0 0 18px #ffb02e}
.card img{width:80px;height:80px;object-fit:contain}
.card.lock{opacity:.55;font-size:32px}
.bar{width:70%;height:18px;border:3px solid #2e1a0c;border-radius:10px;background:#0006;overflow:hidden;direction:ltr}
.bar i{display:block;height:100%;width:0;background:#ffb02e;transition:width 3s linear}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:CSS}));

// یک صفحه‌ی تمام‌صفحه که مثل بازی همیشه افقی است
function screenBox(html){
  const el=document.createElement('div');el.className='scr';el.innerHTML=html;
  const place=()=>{el.style.width=W+'px';el.style.height=H+'px';el.style.transform=turned?'translateX('+innerWidth+'px) rotate(90deg)':'none';};
  place();addEventListener('resize',place);
  document.body.appendChild(el);
  return {el,close(){removeEventListener('resize',place);el.remove();}};
}

function showHeroSelect(forDemo){
  let sel=HERO_DEF.id;
  const s=screenBox(`<h2>${forDemo===true?'دمو شخصیت‌ها':'انتخاب هیرو'}</h2>
    <div class="row">
      <div class="card" data-id="skull"><img src="${IMG.nhead.src}" alt=""><span>${HEROES.skull.name}</span></div>
      <div class="card" data-id="chick"><img src="${IMG.bbody.src}" alt=""><span>${HEROES.chick.name}</span></div>
      <div class="card lock">🔒<small>به زودی</small></div>
    </div>
    <div class="info"></div>
    <div class="row"><button class="go">تأیید</button><button class="back">بازگشت</button></div>`);
  const pick=id=>{sel=id;const h=HEROES[id];
    s.el.querySelectorAll('[data-id]').forEach(c=>c.classList.toggle('on',c.dataset.id===id));
    s.el.querySelector('.info').textContent='جان '+h.hp+' · سرعت '+h.speed+' · برد '+h.range;};
  s.el.querySelectorAll('[data-id]').forEach(c=>c.onclick=()=>pick(c.dataset.id));pick(sel);
  s.el.querySelector('.go').onclick=()=>{s.close();useHero(sel);if(forDemo===true)startDemo();else showLoading();};
  s.el.querySelector('.back').onclick=()=>{s.close();showMenu(showHeroSelect);};
}

function showLoading(){
  const s=screenBox(`<h2>در حال آماده‌سازی نبرد…</h2><div>💡 ${HINTS[Math.floor(Math.random()*HINTS.length)]}</div><div class="bar"><i></i></div>`);
  setTimeout(()=>s.el.querySelector('i').style.width='100%',50);
  setTimeout(()=>{s.close();startGame(false);},3200);
}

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

const ARENA=[3050,5650]; // فقط وسط لاین، بین دو تاور اول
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

showMenu(showHeroSelect);
