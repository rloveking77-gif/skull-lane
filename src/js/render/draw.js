/* رسم یک فریم: زمین، اشیا (مرتب بر اساس عمق)، افکت‌ها، سپس رابط کاربری. */
function draw(){
  g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#24452b';g.fillRect(0,0,W,H);
  const vw=W/Z,vh=H/Z;
  const clamp=(v,view,size)=>view>=size?(size-view)/2:Math.max(0,Math.min(size-view,v-view/2));
  const tcx=clamp(hero.x,vw,WORLD.w),tcy=clamp(hero.y-30,vh,WORLD.h);
  if(!cam.init){cam.x=tcx;cam.y=tcy;cam.init=true;}
  else{cam.slow=Math.max(0,cam.slow-lastDt);const k=1-Math.exp(-lastDt*(cam.slow>0?3.2:14));cam.x+=(tcx-cam.x)*k;cam.y+=(tcy-cam.y)*k;} // مرگ: دوربین روی جنازه می‌ماند؛ بعد نرم به بیس می‌رود
  const cx=cam.x,cy=cam.y;
  g.save();g.scale(Z,Z);g.translate(-cx,-cy);
  // ---- نقشه: تکه‌های با کیفیت؛ تا لود نشدن، نقشه‌ی کم‌وضوح پایه دیده می‌شود ----
  let needBase=false;const vt=[];
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
    const n=j*8+i,x0=MEX[i]/1.5,x1=MEX[i+1]/1.5,y0=j*750,y1=y0+750;
    const isVis=x0<cx+vw&&x1>cx&&y0<cy+vh&&y1>cy;
    const nearLoad=x0<cx+vw+300&&x1>cx-300&&y0<cy+vh+300&&y1>cy-300;
    const farAway=x0>cx+vw+1100||x1<cx-1100||y0>cy+vh+1100||y1<cy-1100;
    if(nearLoad&&!MT[n]){const im=MT[n]=new Image();im.onload=()=>{if(im.decode)im.decode().then(()=>{im._ok=1;},()=>{im._ok=1;});else im._ok=1;};im.src=MAPT[n];} // رمزگشایی قبل از نمایش تا پرش نداشته باشیم
    else if(farAway&&MT[n])MT[n]=null;
    if(isVis){const im=MT[n];if(im&&im._ok&&im.width)vt.push(im,x0,y0,x1,y1);else needBase=true;}
  }
  if(needBase){
    const mi=IMG.map_full;
    if(mi.complete&&mi.width){const k=mi.width/WORLD.w,sx=Math.max(0,cx*k),sy=Math.max(0,cy*k),sw=Math.min(mi.width-sx,vw*k),sh=Math.min(mi.height-sy,vh*k);g.drawImage(mi,sx,sy,sw,sh,sx/k,sy/k,sw/k,sh/k);}
    else{g.fillStyle='#4e8f4a';g.fillRect(cx-5,cy-5,vw+10,vh+10);}
  }
  for(let q=0;q<vt.length;q+=5)g.drawImage(vt[q],vt[q+1]-.4,vt[q+2]-.4,vt[q+3]-vt[q+1]+.8,vt[q+4]-vt[q+2]+.8);
  g.globalAlpha=1;
  for(const p of pads){
    circle(p.x,p.y,PAD-8,COLOR[p.team]+'1c',COLOR[p.team]+'bb',5);
  }
  for(const c of camps)circle(c.x,c.y,75,'#0000001f','#00000030',4);
  for(const b of buildings)if(!b.dead&&b.team==='red')circle(b.x,b.y,TOWER_RANGE,'#ff3b3010','#ff3b3055',4);
  if(fire.id!==null&&!hero.dead){
    circle(hero.x,hero.y,RANGE,'#ffffff14','#ffffffaa',3);
    if(Math.hypot(fire.dx,fire.dy)>.35){
      const a=Math.atan2(fire.dy,fire.dx);g.strokeStyle='#ffd21ecc';g.lineWidth=10;g.beginPath();
      g.moveTo(hero.x,hero.y);g.lineTo(hero.x+Math.cos(a)*RANGE,hero.y+Math.sin(a)*RANGE);g.stroke();
    }
  }
  const E=[],vis=o=>o.x>cx-320&&o.x<cx+vw+320&&o.y>cy-90&&o.y<cy+vh+340;
  for(const o of trees)if(vis(o))E.push({y:o.y,t:0,o});
  for(const o of rocks)if(vis(o))E.push({y:o.y,t:1,o});
  for(const o of units)if(vis(o))E.push({y:o.y,t:2,o});
  for(const o of creeps)if(vis(o))E.push({y:o.y,t:3,o});
  if(!bot.dead&&vis(bot))E.push({y:bot.y,t:4,o:bot});
  for(const o of buildings)if(vis(o))E.push({y:o.y,t:5,o});
  E.push({y:hero.y,t:6,o:hero});
  E.sort((a,b)=>a.y-b.y);
  for(const e of E){const o=e.o;switch(e.t){case 0:drawTree(o);break;case 1:drawMountain(o);break;case 2:drawUnit(o);break;case 3:drawCreep(o);break;case 4:drawBot(o);break;case 5:drawTower(o);break;default:drawHero();}}
  if(hero.auto&&hero.target&&alive(hero.target)){
    const t=hero.target;g.strokeStyle='#ff3b30';g.lineWidth=5;g.setLineDash([14,10]);
    g.beginPath();g.ellipse(t.x,t.y+t.r*.6,t.r+14,(t.r+14)*.45,0,0,7);g.stroke();g.setLineDash([]);
  }
  for(const p of fx){
    const k=p.t/p.life;
    if(p.k==='dust'){g.globalAlpha=.5*(1-k);g.fillStyle='#d8d2c8';g.beginPath();g.arc(p.x,p.y,p.s*(.6+k*1.2),0,7);g.fill();}
    else if(p.k==='chunk'){g.globalAlpha=1-k*k;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle='#d9d0c4';g.strokeStyle='#3a322c';g.lineWidth=2;g.beginPath();g.moveTo(-p.s,-p.s*.6);g.lineTo(p.s,-p.s*.4);g.lineTo(p.s*.5,p.s);g.lineTo(-p.s*.8,p.s*.7);g.closePath();g.fill();g.stroke();g.restore();}
    else{g.globalAlpha=1-k;g.fillStyle=p.c||'#bff3ff';g.beginPath();g.arc(p.x,p.y,p.s*(1-k*.5),0,7);g.fill();}
  }
  g.globalAlpha=1;
  for(const r of rings){const k=1-r.t/.6;g.strokeStyle=r.c||'#6ad1ff';g.globalAlpha=1-k;g.lineWidth=6;g.beginPath();g.ellipse(r.x,r.y+36,30+k*90,12+k*36,0,0,7);g.stroke();g.globalAlpha=1;}
  for(const b of bullets){if(b.kind)drawShot(b);else circle(b.x,b.y-20,7,b.team==='red'?'#ff6a5a':'#ffd21e',b.team==='red'?'#6d1410':'#7a4b00',3);}
  for(const q of shots){
    if(q.beam){
      const a=Math.min(1,q.t/.22);g.lineCap='round';
      for(const [col,w] of [['rgba(168,85,247,'+(.3*a)+')',20],['rgba(199,125,255,'+(.85*a)+')',9],['rgba(255,255,255,'+a+')',3.5]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(q.x1,q.y1);g.lineTo(q.x2,q.y2);g.stroke();}
      continue;
    }
    g.strokeStyle=COLOR[q.team];g.lineWidth=6;g.beginPath();g.moveTo(q.x1,q.y1);g.lineTo(q.x2,q.y2);g.stroke();}
  g.font='bold 22px sans-serif';g.textAlign='center';g.fillStyle='#fff';
  for(const t of texts)g.fillText(t.s,t.x,t.y);
  g.restore();

  drawHUD();
}

