/* موج یونیت‌ها، هوش مصنوعی یونیت‌ها و برخورد بینشان. */
function wave(){
  const base=1+WAVE.growth*waveN++; // هر دسته کمی قوی‌تر
  for(const team of ['blue','red']){
    const hq=buildings.find(b=>b.team===team&&b.base),dir=team==='blue'?1:-1;
    WAVE.order.forEach((kind,i)=>{
      const far=kind==='far',T=UNIT_TYPES[kind],sup=buff[team][kind],power=base*(1+WAVE.buffPower*sup),hp=T.hp*power; // خانه‌ی نابودشده‌ی دشمن از همین نوع: قوی‌تر و بزرگ‌تر
      units.push({team,x:hq.x+dir*(hq.r+WAVE.spawnOffset[kind]),y:hq.y+WAVE.spawnY0+i*WAVE.spawnDy,r:T.r*(1+WAVE.buffSize*sup),sup,hp,max:hp,far,range:T.range,dmg:T.dmg*power,cd:lrand(),flash:0,bob:lrand()*6,fd:team==='blue'?1:-1,ph:lrand()*6,mb:0,atk:0,side:0,moving:false,unit:true});
    });
  }
}

function updateUnits(dt){

  for(const u of units){
    if(!alive(u))continue;
    u.cd-=dt;u.flash-=dt;u.bob+=dt*10;u.atk=Math.max(0,u.atk-dt);
    u.mb+=((u.moving?1:0)-u.mb)*Math.min(1,dt*8);u.ph+=dt*6*u.mb;u.moving=false; // بپر بپر
    let t=closest(u,FOES[u.team],UNIT_AI.aggro);
    if(u.team==='red'&&!hero.dead){const d=gap(u,hero);if(d<UNIT_AI.aggro&&(!t||d<gap(u,t)))t=hero;}
    if(t&&gap(u,t)<=u.range+u.r){
      u.fd=t.x>=u.x?1:-1;
      if(u.cd<=0){
        u.cd=UNIT_AI.cd;u.atk=UNIT_AI.atk;u.side^=1;
        if(u.far&&u.team==='blue'){ // پرتو بنفش عصا
          const tp=unitTip(u);emit('beam',{x1:tp.x,y1:tp.y-tp.h,x2:t.x,y2:t.y-26});
                    damage(t,u.dmg);
        }else if(u.far){ // تیغ پرتابی کاکتوس
          const tp=unitTip(u);
          bullets.push({team:u.team,only:true,kind:'blade',x:tp.x,y:u.y,a:Math.atan2(t.y-u.y,t.x-tp.x),v:UNIT_AI.bladeSpeed,left:UNIT_AI.bladeLeft,dmg:u.dmg,tgt:t,h0:tp.h,hh:tp.h,trav:0,d0:Math.max(60,Math.hypot(t.x-tp.x,t.y-u.y)),trail:[]});
        }else damage(t,u.dmg);
      }
      continue;
    }
    const dir=u.team==='blue'?1:-1;
    let dx=t?t.x-u.x:dir, dy=t?t.y-u.y:(laneY(u.x)-u.y)/600;
    const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    for(const h of buildings){
      if(!h.house||h.dead||h.team!==u.team&&0)continue;
    }
    for(const blk of BLOCKS){
      if(t&&t.house&&t.team===blk.team)continue;
      if((blk.x-u.x)*dx>0&&Math.abs(blk.x-u.x)<blk.r+60&&Math.abs(blk.y-u.y)<blk.r+u.r)dy+=u.y<blk.y?-1.5:1.5;
    }
    for(const b of buildings){
      if(b.dead||b.house||(t===b))continue;
      if((b.x-u.x)*dx>0&&Math.abs(b.x-u.x)<b.r+60&&Math.abs(b.y-u.y)<b.r+u.r)dy+=u.y<b.y?-1.5:1.5;
    }
    u.moving=true;if(Math.abs(dx)>.3)u.fd=dx>0?1:-1;
    u.x+=dx*UNIT_AI.speed*dt;u.y+=dy*UNIT_AI.speed*dt;
  }
}

function separateUnits(){
  // یونیت‌ها روی هم و داخل تاور نروند
  for(let i=0;i<units.length;i++){
    const u=units[i];
    for(let j=i+1;j<units.length;j++){
      const o=units[j],dx=u.x-o.x,dy=u.y-o.y;if(dx>60||dx<-60||dy>60||dy<-60)continue;
      const d=Math.hypot(dx,dy)||1,min=u.r+o.r;
      if(d<min){const p=(min-d)/2;u.x+=dx/d*p;u.y+=dy/d*p;o.x-=dx/d*p;o.y-=dy/d*p;}
    }
    for(const o of buildings){
      if(o.dead)continue;const dx=u.x-o.x,dy=u.y-o.y;if(dx>160||dx<-160||dy>160||dy<-160)continue;
      const d=Math.hypot(dx,dy)||1,min=u.r+o.r*.8;
      if(d<min){const p=min-d;u.x+=dx/d*p;u.y+=dy/d*p;}
    }
  }
}

