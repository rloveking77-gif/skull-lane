/* کمک‌ها: زنده بودن، فاصله، نزدیک‌ترین دشمن، آسیب زدن. */
const alive=o=>o.hp>0&&!o.dead;

const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)-b.r;

const open_=b=>!b.guard||[].concat(b.guard).every(x=>x.dead);

const enemiesOf=(team,wild)=>[...units,...buildings,...(wild?creeps:[]),...(bot?[bot]:[])].filter(o=>o.team!==team&&alive(o)&&(o.unit||o.creep||open_(o)));

function closest(from,list,max){let best=null,bd=max;for(const o of list){if(!alive(o))continue;const d=gap(from,o);if(d<bd){bd=d;best=o;}}return best;}

function damage(o,dmg,show){
  if(o===hero){
    if(hero.dead)return;
    hero.recall=0;hero.mouth=.35;hero.hp-=dmg;hero.flash=.15;if(hero.hp<=0){hero.hp=0;hero.dead=5;hero.deadT=0;hero.mouth=.6;hero.auto=false;emit('heroDeath',{x:hero.x,y:hero.y});}return;
  }
  o.hp-=dmg;o.flash=.12;
  if(o===bot){bot.recall=0;bot.hitAgo=0;}
  if(o===bot&&o.hp<=0&&!o.dead){o.dead=BOT_RESPAWN;emit('botDeath',{x:o.x,y:o.y});emit('banner',{t:3,s:'ربات دشمن کشته شد!'});}
  if(o.creep&&!o.back)o.aggro=true;
  if(show)emit('dmgText',{x:o.x,y:o.y-60,s:dmg});
  if(o.hp<=0&&!o.unit){o.dead=true;o.deadT=0;if(!o.creep)emit('buildingDown',{x:o.x,y:o.y,house:!!o.house,base:!!o.base});if(o.creep){o.respawn=CREEP_RESPAWN;o.aggro=false;}
    if(o.house){const other=o.team==='red'?'blue':'red',kind=o.kind==='far'?'دورزن':'نزدیک‌زن';buff[other][o.kind]++;emit('banner',{t:4,s:o.team==='red'?'خانه‌ی '+kind+' دشمن نابود شد! یونیت‌های '+kind+' تو قوی‌تر شدند':'خانه‌ی '+kind+' تو نابود شد! یونیت‌های '+kind+' دشمن قوی‌تر شدند'});}
    if(o.base&&!over)over=o.team==='red'?'win':'lose';}
}

