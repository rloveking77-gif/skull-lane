/* هیولاهای جنگل (NPC خنثی). */
function updateCreeps(dt){

  for(const c of creeps){
    c.flash-=dt;c.cd-=dt;c.bob+=dt*6;
    if(c.dead){c.respawn-=dt;if(c.respawn<=0)Object.assign(c,{dead:false,hp:c.max,x:c.hx,y:c.hy,aggro:false,back:false});continue;}
    const home=Math.hypot(c.x-c.hx,c.y-c.hy);
    if(c.aggro&&(hero.dead||home>LEASH)){c.aggro=false;c.back=true;}
    const go=(tx,ty,sp)=>{const d=Math.hypot(tx-c.x,ty-c.y)||1;c.x+=(tx-c.x)/d*sp*dt;c.y+=(ty-c.y)/d*sp*dt;};
    if(c.aggro){
      if(Math.hypot(hero.x-c.x,hero.y-c.y)<c.r+hero.r+8){if(c.cd<=0){c.cd=CREEP_AI.cd;damage(hero,c.dmg);}}
      else go(hero.x,hero.y,CREEP_AI.chase);
    }else if(c.back||home>6){
      go(c.hx,c.hy,CREEP_AI.back);
      if(Math.hypot(c.x-c.hx,c.y-c.hy)<8){c.x=c.hx;c.y=c.hy;c.back=false;c.hp=c.max;}
    }
    obsNear(c.x,c.y,o=>{const dx=c.x-o.x,dy=c.y-o.y,d=Math.hypot(dx,dy)||1,m=c.r+o.r*(o.mount?.9:.8);if(d<m){c.x=o.x+dx/d*m;c.y=o.y+dy/d*m;}});
  }
}

