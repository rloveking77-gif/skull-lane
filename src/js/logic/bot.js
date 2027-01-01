/* هوش مصنوعی قهرمان حریف (ربات). */
function updateBot(dt){
  const B=bot,home=pads[1];B.flash-=dt;B.cd-=dt;B.aimT-=dt;B.bob+=dt*8;B.aggroT-=dt;B.sT-=dt;B.think-=dt;
  if(B.dead){B.dead-=dt;if(B.dead<=0)Object.assign(B,{dead:0,x:home.x,y:home.y,hp:B.max,retreat:false,aggroT:0,recall:0,vx:0,vy:0,tx:null,kiting:false});return;}
  if(Math.hypot(B.x-home.x,B.y-home.y)<PAD-20)B.hp=Math.min(B.max,B.hp+BOT_REGEN*dt);
  B.hitAgo+=dt;B.kickT+=dt;
  if(B.hp<=B.max*BOT_RETREAT_HP)B.retreat=true;else if(B.hp>=B.max*.95)B.retreat=false;
  const heroIn=!hero.dead&&gap(B,hero)<BOT_RANGE;
  // فرصت‌طلبی: قهرمان ضعیف است و ربات سالم → برو سراغش
  if(B.think<=0){B.think=1;if(heroIn&&hero.hp<HERO_HP*.5&&B.hp>B.max*.55&&!B.retreat)B.aggroT=5;}
  // انتخاب هدف: اگر قهرمان بهش حمله کرده (و جانش خوبه) جواب می‌دهد؛ وگرنه یونیت‌ها، بعد قهرمان، بعد ساختمان‌ها
  let tg=null;
  if(heroIn&&B.aggroT>0&&!B.retreat)tg=hero;
  if(!tg)tg=closest(B,units.filter(u=>u.team==='blue'),BOT_RANGE);
  if(!tg&&heroIn&&!B.retreat)tg=hero;
  if(!tg&&!B.retreat)tg=closest(B,buildings.filter(b=>b.team==='blue'&&open_(b)),BOT_RANGE);
  if(!tg&&heroIn)tg=hero;
  // تله‌پرت به بیس: وقتی دشمنی نزدیک نیست و ضربه نخورده؛ اگر ضربه بخورد کنسل می‌شود و می‌دود
  if(B.retreat&&!tg&&B.recall<=0&&B.hitAgo>1.5&&Math.hypot(B.x-home.x,B.y-home.y)>PAD+150)B.recall=RECALL_TIME;
  if(B.recall>0&&(B.recall-=dt)<=0){B.recall=0;emit('teleport',{x:B.x,y:B.y});B.x=home.x;B.y=home.y;emit('teleport',{x:B.x,y:B.y});}
  // حرکت
  const reds=units.filter(u=>u.team==='red');
  let tx;
  if(B.retreat)tx=B.recall>0?B.x:home.x; // وقتی تله‌پرت می‌زند همان‌جا می‌ایستد
  else{
    tx=reds.length?Math.min(...reds.map(u=>u.x))+90:MIDX+500; // پشت خط اول یونیت‌های خودش، وگرنه به سمت وسط لاین
    const th=!hero.dead&&buildings.find(b=>b.team==='red'&&!b.dead&&Math.hypot(b.x-hero.x,b.y-hero.y)<450);
    if(th)tx=hero.x+220; // قهرمان به ساختمان‌هاش نزدیک شده: دفاع
    const tw=buildings.filter(b=>b.team==='blue'&&!b.dead&&!b.house).sort((a,b)=>b.x-a.x)[0];
    if(tw&&!th&&!reds.some(u=>Math.abs(u.x-tw.x)<TOWER_RANGE))tx=Math.max(tx,tw.x+TOWER_RANGE+70); // زیر تاور بدون یونیت نمی‌رود
    tx=Math.min(tx,WORLD.w-1000);
  }
  // هدف حرکت نرم دنبال می‌شود تا مدام جابه‌جا نشود
  if(B.tx===null)B.tx=B.x;
  B.tx+=(tx-B.tx)*Math.min(1,dt*3);
  let goX=B.tx;
  if(!B.retreat){
    if(tg)goX=B.x; // هدف در برد است: می‌ایستد و شلیک می‌کند
    const gd=hero.dead?999:gap(B,hero); // فاصله گرفتن از قهرمان با هیسترزیس (جلوگیری از لرزش)
    if(gd<150)B.kiting=true;else if(gd>240)B.kiting=false;
    if(B.kiting)goX=B.x+(B.x>=hero.x?1:-1)*140;
  }else B.kiting=false;
  // کنار ساختمان‌ها (تاور و خانه) از بالا/پایین دور می‌زند تا گیر نکند
  let off=B.side*45,near=null;
  for(const b of buildings){if(b.dead||Math.abs(b.x-B.x)>=b.r+B.r+260)continue;if(!b.house){near='tower';break;}near='house';}
  if(near==='tower')off=B.side*150;else if(near==='house')off=B.side*178; // ربات پهن‌تر از قهرمان است: از کنار خانه‌ها رد می‌شود
  // در جنگ با قهرمان کنار به کنار حرکت می‌کند تا هدف سخت‌تری باشد
  if(tg===hero){if(B.sT<=0){B.sT=.9+lrand()*.7;B.sd=-B.sd;}off=B.side*45+B.sd*90;}
  const lim=laneH(B.x)/2-18;off=Math.max(-lim,Math.min(lim,off));
  B.offS+=(off-B.offS)*Math.min(1,dt*4);
  const dxm=goX-B.x,dym=laneY(B.x+Math.max(-150,Math.min(150,dxm)))+B.offS-B.y;
  let vdx=Math.abs(dxm)<8?0:Math.max(-BOT_SPEED,Math.min(BOT_SPEED,dxm*3)); // نزدیک مقصد آرام می‌شود
  let vdy=Math.abs(dym)<6?0:Math.max(-BOT_SPEED,Math.min(BOT_SPEED,dym*4));
  if(B.recall>0)vdx=vdy=0;
  const ak=Math.min(1,dt*7);B.vx+=(vdx-B.vx)*ak;B.vy+=(vdy-B.vy)*ak; // شتاب نرم
  B.x+=B.vx*dt;B.y+=B.vy*dt;
  const spd=Math.hypot(B.vx,B.vy);
  B.walkB+=(Math.min(1,spd/120)-B.walkB)*Math.min(1,dt*8);B.walk+=dt*(5+spd*.04);B.moving=B.walkB>.15;
  B.faceCd-=dt;
  if(B.aimT<=0&&Math.abs(B.vx)>35&&B.faceCd<=0){const f=B.vx<0?-1:1;if(f!==B.face){B.face=f;B.faceCd=.3;}}
  const bc=o=>{const dx=B.x-o.x,dy=B.y-o.y,dd=Math.hypot(dx,dy)||1,min=B.r+o.r*(o.mount?.9:.8);
    if(dd<min){const nx=dx/dd,ny=dy/dd;B.x=o.x+nx*min;B.y=o.y+ny*min;const vn=B.vx*nx+B.vy*ny;if(vn<0){B.vx-=vn*nx;B.vy-=vn*ny;}}}; // سُر می‌خورد و گیر نمی‌کند
  obsNear(B.x,B.y,bc);for(const b of buildings)if(!b.dead)bc(b);
  B.x=Math.max(40,Math.min(WORLD.w-40,B.x));B.y=Math.max(80,Math.min(WORLD.h-40,B.y));
  if(tg&&B.cd<=0){
    const a=Math.atan2(tg.y-B.y,tg.x-B.x);B.cd=BOT_CD;B.aim=a;B.aimT=.5;B.face=Math.cos(a)<0?-1:1;B.faceCd=.3;
    B.recall=0;B.kickT=0;const m=botMuzzle(B,a);
    bullets.push({team:'red',x:m.x,y:m.y,a,v:800,left:BOT_RANGE+70,dmg:BOT_DMG,tgt:tg});
  }
}

