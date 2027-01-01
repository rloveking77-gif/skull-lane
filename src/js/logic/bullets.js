/* حرکت پرتابه‌ها و رساندن آسیب. */
function updateBullets(dt){

  for(const b of bullets){
    if(b.tgt&&alive(b.tgt)){ // هدایت: تیر قهرمان مستقیم دنبال هدف می‌رود؛ تیر ربات با سرعت چرخش محدود (قابل جاخالی)
      const ta=Math.atan2(b.tgt.y-b.y,b.tgt.x-b.x);
      if(b.turn){let d=Math.atan2(Math.sin(ta-b.a),Math.cos(ta-b.a));const m=b.turn*dt;b.a+=Math.max(-m,Math.min(m,d));}else b.a=ta;
    }
    const s=b.v*dt;
    if(b.kind){
      b.trav+=s;const pr=Math.min(1,b.trav/b.d0);
      b.hh=b.h0*(1-pr)+26*pr+(b.kind==='apple'?Math.sin(Math.PI*pr)*85:0);
      b.trail.push({x:b.x,y:b.y-b.hh});if(b.trail.length>14)b.trail.shift();
    }
    b.x+=Math.cos(b.a)*s;b.y+=Math.sin(b.a)*s;b.left-=s;
    const t=hitTarget(b);
    if(t){damage(t,b.dmg,true);b.left=0;if(b.kind)emit('impact',{kind:b.kind,x:b.x,y:b.y});if(t===bot&&b.team==='blue')bot.aggroT=4;}
  }
  bullets=bullets.filter(b=>b.left>0);
}

