/* رابط کاربری روی بازی: جوی‌استیک، دکمه‌ها، نقشه‌ی کوچک، پیام‌ها و صفحه‌ی پایان. */
function drawHUD(){
  const s=stickBase(),f=fireBase();
  circle(s.x,s.y,s.r,'#0004','#fff8',3);circle(s.x+stick.dx*s.r,s.y+stick.dy*s.r,28,'#fffc');
  const rb=recallBase(),inBase=Math.hypot(hero.x-SPAWN.x,hero.y-SPAWN.y)<PAD-20;
  circle(rb.x,rb.y,rb.r,inBase||hero.dead?'#3338':'#1d6fa5cc','#fff',3);
  if(hero.recall>0){g.strokeStyle='#6ad1ff';g.lineWidth=6;g.beginPath();g.arc(rb.x,rb.y,rb.r+5,-Math.PI/2,-Math.PI/2+(1-hero.recall/RECALL_TIME)*Math.PI*2);g.stroke();}
  g.fillStyle='#fff';g.font='bold 14px sans-serif';g.fillText('بیس',rb.x,rb.y);
  circle(f.x,f.y,f.r,hero.reload>0?'#555c':'#b3261ecc','#fff',3);
  if(fire.id!==null)circle(f.x+fire.dx*f.r,f.y+fire.dy*f.r,20,'#fffc');
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold 18px sans-serif';
  g.fillText(hero.reload>0?'پر کردن…':'شلیک',f.x,f.y);
  if(hero.dead){g.font='bold 20px sans-serif';g.fillStyle='#000a';g.fillRect(W/2-90,H/2-150,180,34);g.fillStyle='#fff';g.fillText('زنده شدن تا '+Math.ceil(hero.dead),W/2,H/2-133);}
  const mw=Math.min(260,W*.35),mx=W/2-mw/2,px=x=>mx+x/WORLD.w*mw;
  g.fillStyle='#0008';g.fillRect(mx-6,6,mw+12,26);
  for(const u of units)circle(px(u.x),19,2.5,COLOR[u.team]);
  for(const b of buildings)if(!b.dead){const r=b.base?7:b.house?3:5;g.fillStyle=COLOR[b.team];g.fillRect(px(b.x)-r,19-r,r*2,r*2);}
  circle(px(hero.x),19,5,'#ffd21e','#000',2);
  if(!bot.dead)circle(px(bot.x),19,5,'#ff3b30','#000',2);
  g.fillStyle='#fff';g.font='14px sans-serif';g.fillText('دسته‌ی بعدی: '+Math.ceil(waveT),W/2,46);
  if(banner.t>0){g.fillStyle='#000a';g.fillRect(W/2-250,58,500,34);g.fillStyle='#ffd21e';g.font='bold 17px sans-serif';g.fillText(banner.s,W/2,76);}
  if(over){
    g.fillStyle='#000a';g.fillRect(0,0,W,H);g.fillStyle='#fff';
    g.font='bold 40px sans-serif';g.fillText(over==='win'?'بردی!':'باختی',W/2,H/2-20);
    g.font='20px sans-serif';g.fillText('برای بازی دوباره بزن',W/2,H/2+30);
  }
  g.textBaseline='alphabetic';
  if(!IMG.nhead.complete||!IMG.nhead.width){g.fillStyle='#000c';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('در حال بارگذاری…',W/2,H/2);}
}

