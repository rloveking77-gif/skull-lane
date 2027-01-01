/* تاورها، خانه‌ها، ساختمان‌های هر تیم و شلیک تاورها. */
function building(team,x,base,guard,kind){
  const house=!!kind,def=house?BLD.house:base?BLD.base:BLD.tower,hp=def.hp;
  return {team,x,y:laneY(x)+(kind==='far'?-def.dy:kind==='melee'?def.dy:0),r:def.r,hp,max:hp,cd:1,flash:0,dead:false,base,guard,house,kind};
}

function updateBuildings(dt){
  for(const b of buildings){
    if(b.dead)continue;
    b.cd-=dt;b.flash-=dt;
    if(b.house||b.cd>0)continue;
    let t=closest(b,units.filter(u=>u.team!==b.team&&alive(u)),TOWER_RANGE);
    if(!t&&b.team==='red'&&!hero.dead&&gap(b,hero)<TOWER_RANGE)t=hero;
    if(!t&&b.team==='blue'&&alive(bot)&&gap(b,bot)<TOWER_RANGE)t=bot;
    if(t){
      b.cd=TOWER_FIRE.cd;
      const {ox,h0}=towerMuzzle(b);
      const kind=b.team==='red'?'black':(b.base?'wood':'apple');
      bullets.push({team:b.team,tower:true,only:true,kind,x:ox,y:b.y,a:Math.atan2(t.y-b.y,t.x-ox),v:kind==='apple'?TOWER_FIRE.appleSpeed:TOWER_FIRE.speed,left:TOWER_FIRE.left,dmg:TOWER_DAMAGE,tgt:t,
        h0,hh:h0,trav:0,d0:Math.max(80,Math.hypot(t.x-ox,t.y-b.y)),trail:[]});
    }
  }
}

