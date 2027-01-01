/* بازنشانی بازی و گام اصلی منطق (update). ترتیب اجرای گام‌ها مهم است. */
function reset(){
  buildings=[];
  for(const [team,at] of [['blue',v=>v],['red',v=>WORLD.w-v]]){
    const outer=building(team,at(LAYOUT.outer),false,null), inner=building(team,at(LAYOUT.inner),false,outer);
    const hf=building(team,at(HOUSE_X),false,inner,'far'), hm=building(team,at(HOUSE_X),false,inner,'melee');
    buildings.push(outer,inner,hf,hm,building(team,at(LAYOUT.base),true,[hf,hm]));
  }
  bot={team:'red',unit:true,isBot:true,x:pads[1].x,y:pads[1].y,r:38,hp:BOT_HP,max:BOT_HP,cd:1,aim:Math.PI,aimT:0,face:-1,flash:0,dead:0,retreat:false,bob:0,aggroT:0,sT:0,sd:1,side:1,think:0,recall:0,hitAgo:9,walk:0,moving:false,kickT:9,vx:0,vy:0,tx:null,offS:45,kiting:false,walkB:0,faceCd:0};
  hero.deadT=0;hero.spawnT=0;
  buff={blue:{far:0,melee:0},red:{far:0,melee:0}};emit('reset',{});
  creeps=[];
  for(const c of camps){
    const mk=(dx,dy,big)=>{const T=big?CREEP_TYPES.big:CREEP_TYPES.small;return {camp:c,hx:c.x+dx,hy:c.y+dy,x:c.x+dx,y:c.y+dy,r:T.r,big,hp:T.hp,max:T.hp,dmg:T.dmg,cd:0,flash:0,bob:lrand()*6,aggro:false,back:false,dead:false,respawn:0,creep:true,team:'neutral'};};
    for(const [dx,dy,kind] of CREEP_CAMP)creeps.push(mk(dx,dy,kind==='big'));
  }
  units=[];bullets=[];waveT=2;waveN=0;over=null;
  Object.assign(hero,{x:SPAWN.x,y:SPAWN.y,hp:HERO_HP,ammo:HERO_DEF.mag,reload:0,dead:0,face:1,aimT:0,cd:0,auto:false,recall:0});
}

function beginFrame(){
  FOES.blue=enemiesOf('blue');FOES.red=enemiesOf('red');
  BLOCKS=[]; // خانه‌ها فاصله دارند و از وسطشان راحت رد می‌شوند
}

function heroRecallStep(dt){
  if(hero.recall>0){
    if(hero.dead)hero.recall=0;
    else if((hero.recall-=dt)<=0){hero.recall=0;emit('teleport',{x:hero.x,y:hero.y});hero.x=SPAWN.x;hero.y=SPAWN.y;hero.auto=false;emit('teleport',{x:hero.x,y:hero.y});}
  }
}

function heroAutoStep(){
  // حمله‌ی خودکار: تا وقتی هدفی در محدوده هست ادامه می‌دهد
  if(hero.auto){if(hero.dead||!nearest()){hero.auto=false;hero.target=null;}else if(!intent.aiming)shoot(null);}
}

function heroRespawnStep(dt){
  if(hero.dead){hero.dead-=dt;hero.deadT+=dt;if(hero.dead<=0){Object.assign(hero,{dead:0,x:SPAWN.x,y:SPAWN.y,hp:HERO_HP,ammo:HERO_DEF.mag,reload:0,spawnT:.8});emit('heroSpawn',{x:SPAWN.x,y:SPAWN.y});}}
  hero.spawnT=Math.max(0,hero.spawnT-dt);
}

function heroMoveStep(dt){
  let mx=intent.mx;
  let my=intent.my;
  let l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l;l=1;}
  hero.moving=!hero.dead&&l>.12;if(hero.moving)hero.recall=0;if(hero.moving){hero.mx=mx;hero.my=my;}
  if(hero.moving){
    hero.x+=mx*HERO_SPEED*dt;hero.y+=my*HERO_SPEED*dt;hero.walk+=dt*12*l;
    if(hero.aimT<=0&&Math.abs(mx)>.1)hero.face=mx<0?-1:1;
  }
  const hc=o=>{const dx=hero.x-o.x,dy=hero.y-o.y,d=Math.hypot(dx,dy)||1,min=hero.r+o.r*(o.mount?.9:.8);if(d<min){hero.x=o.x+dx/d*min;hero.y=o.y+dy/d*min;}};
  obsNear(hero.x,hero.y,hc);for(const b of buildings)if(!b.dead)hc(b);
  hero.x=Math.max(40,Math.min(WORLD.w-40,hero.x));hero.y=Math.max(80,Math.min(WORLD.h-40,hero.y));
}

function heroTimersStep(dt){
  hero.cd-=dt;hero.aimT-=dt;hero.kickT+=dt;hero.mouth-=dt;hero.raise+=((hero.aimT>0?1:0)-hero.raise)*Math.min(1,dt*(hero.aimT>0?18:4));hero.kick=Math.max(0,hero.kick-dt*7);hero.flash-=dt;
}

function heroRegenStep(dt){
  if(!hero.dead&&Math.hypot(hero.x-SPAWN.x,hero.y-SPAWN.y)<PAD-20)hero.hp=Math.min(HERO_HP,hero.hp+HERO_DEF.regen*dt);
}

function waveStep(dt){
  if((waveT-=dt)<=0){wave();waveT=WAVE_EVERY;}
}

function heroReloadStep(dt){
  if(hero.reload>0){hero.reload-=dt;if(hero.reload<=0)hero.ammo=6;}
}

function update(dt){
  if(over)return;
  beginFrame();
  updateBot(dt);
  heroRecallStep(dt);
  heroAutoStep();
  heroRespawnStep(dt);
  heroMoveStep(dt);
  heroTimersStep(dt);
  heroRegenStep(dt);
  waveStep(dt);
  heroReloadStep(dt);
  updateBullets(dt);
  updateUnits(dt);
  separateUnits();
  updateCreeps(dt);
  updateBuildings(dt);
  units=units.filter(alive);
}

