/* قهرمان بازیکن: هدف‌گیری، شلیک، بازگشت به بیس و فرمان‌ها. */
function toggleRecall(){
  if(over||hero.dead)return;
  if(hero.recall>0)hero.recall=0;
  else if(Math.hypot(hero.x-SPAWN.x,hero.y-SPAWN.y)>PAD-20)hero.recall=RECALL_TIME;
}

// انتخاب هدف: هدف قبلی قفل می‌ماند؛ بعد یونیت‌ها، بعد ساختمان‌ها، آخر هیولاها
function nearest(){
  const t=hero.target;
  if(t&&alive(t)&&gap(hero,t)<RANGE&&(t.unit||t.creep||open_(t)))return t;
  const foes=FOES.blue;
  return hero.target=closest(hero,foes.filter(o=>o.unit),RANGE)||closest(hero,foes.filter(o=>!o.unit),RANGE)||closest(hero,creeps,RANGE);
}

function shoot(angle){
  if(over||hero.dead||hero.cd>0||hero.reload>0)return;
  let tgt=null;
  if(angle===null){const t=tgt=nearest();angle=t?Math.atan2(t.y-hero.y,t.x-hero.x):(hero.moving?Math.atan2(hero.my,hero.mx):(hero.face>0?0:Math.PI));}
  hero.recall=0;hero.kickT=0;hero.mouth=.3;hero.raise=1;hero.aim=angle;hero.aimT=.6;hero.face=Math.cos(angle)<0?-1:1;hero.kick=1;hero.cd=FIRE_DELAY;
  const mz=heroMuzzle(angle),sx=mz.x,sy=mz.y;
  bullets.push({team:'blue',x:sx,y:sy,a:angle,v:HERO_DEF.bulletSpeed,left:RANGE+HERO_DEF.bulletExtra,dmg:DAMAGE,tgt}); // تیر دنبال هدف می‌رود
  if(--hero.ammo===0)hero.reload=RELOAD;
}

// فرمان‌ها: تنها راه تأثیر گذاشتن رابط کاربری (یا ربات یا بازیکن آنلاین) روی قهرمان
const Cmd={
  shoot(angle,auto){hero.auto=!!auto;shoot(angle);},
  recall(){toggleRecall();},
  restart(){reset();}
};

