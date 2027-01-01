/* برخورد پرتابه‌ها. */
function hitTarget(b){
  if(b.only)return b.tgt&&alive(b.tgt)&&Math.hypot(b.tgt.x-b.x,b.tgt.y-b.y)<b.tgt.r+6?b.tgt:null;
  const hit=o=>alive(o)&&Math.hypot(o.x-b.x,o.y-b.y)<o.r+6, foe=b.team==='blue'?'red':'blue';
  for(const u of units)if(u.team===foe&&hit(u))return u;
  if(b.team==='blue'){if(hit(bot))return bot;}else if(hit(hero))return hero;
  for(const o of buildings)if(o.team===foe&&open_(o)&&hit(o))return o;
  if(b.team==='blue')for(const c of creeps)if(hit(c))return c;
  return null;
}

