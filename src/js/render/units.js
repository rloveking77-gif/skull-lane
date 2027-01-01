/* رسم یونیت‌ها و هیولاهای جنگل. */
function uPiece(cf,key,o,piv,rot,dx,dy){
  const im=IMG[key];if(!im.width)return;
  g.save();g.translate((piv[0]-cf.cx)*cf.k+dx,(piv[1]-cf.by)*cf.k+dy);g.rotate(rot);g.scale(cf.k/UF,cf.k/UF);
  g.drawImage(im,-(piv[0]-o[0])*UF,-(piv[1]-o[1])*UF);g.restore();
}

function drawUnit(u){
  const cf=unitCfg(u),ur=u.r/24,t=performance.now()/1000,mb=u.mb,s=Math.abs(Math.sin(u.ph));
  const front=cf.wl?1:-1,sgn=cf.wl?u.fd:-u.fd,p=u.atk>0?1-u.atk/UNIT_AI.atk:0,sw=Math.sin(Math.PI*p);
  const hop=-s*16*mb*ur,hit=Math.max(0,u.flash)/.12;
  const sy=(1-.1*mb*(1-s)+.06*mb*s+Math.sin(t*3+u.ph)*.015*(1-mb))*(1-.05*hit),sx=(1+.08*mb*(1-s)-.04*mb*s)*(1+.06*hit);
  shadow(u.x,u.y+16*ur,26*ur*(1-.3*s*mb));
  if(u.sup){g.strokeStyle='#ffd21e';g.lineWidth=3;g.beginPath();g.ellipse(u.x,u.y+16*ur,30*ur,10*ur,0,0,7);g.stroke();}
  g.save();g.translate(u.x,u.y+16*ur+hop);g.scale(sgn*ur*sx,ur*sy);
  const body=cf.body,kind=u.team+'-'+(u.far?'far':'melee'),idle=Math.sin(t*3+u.ph);
  if(kind!=='red-melee')uPiece(cf,cf.fist.key,cf.fist.o,cf.fist.piv,0,-front*Math.sin(u.ph)*4*mb,idle*2);
  const lean=front*(kind==='blue-melee'?.14:kind==='red-melee'?.1:.05)*sw;
  g.save();g.rotate(lean);
  uPiece(cf,body[0],[body[1],body[2]],[cf.cx,cf.by],0,0,0);
  g.restore();
  if(kind==='blue-melee'){
    uPiece(cf,cf.wp.key,cf.wp.o,cf.wp.piv,front*.5*sw+Math.sin(u.ph*2)*.06*mb,front*34*sw,-8*sw+Math.sin(t*3+u.ph)*2);
  }else if(kind==='blue-far'){
    uPiece(cf,cf.wp.key,cf.wp.o,cf.wp.piv,front*.55*sw+Math.sin(t*2+u.ph)*.05+Math.sin(u.ph)*.08*mb,front*6*sw,0);
    if(u.atk>0){const tp=(cf.tip[0]-cf.cx)*cf.k,tq=(cf.tip[1]-cf.by)*cf.k,a=.8*(1-p);g.fillStyle='rgba(199,125,255,'+a+')';g.beginPath();g.arc(tp,tq,14+8*sw,0,7);g.fill();}
  }else if(kind==='red-far'){
    uPiece(cf,cf.wp.key,cf.wp.o,cf.wp.piv,front*1.15*sw+Math.sin(u.ph)*.07*mb,front*4*sw,0);
  }else{
    const R=u.side===1;
    uPiece(cf,cf.wp.key,cf.wp.o,cf.wp.piv,R?front*.3*sw:0,R?front*34*sw:-front*4*sw,R?-8*sw:Math.sin(u.ph)*3*mb);
    uPiece(cf,cf.fist.key,cf.fist.o,cf.fist.piv,R?0:front*.3*sw,R?-front*4*sw:front*34*sw,R?Math.sin(u.ph+3)*3*mb:-8*sw);
  }
  g.restore();
  bar(u.x,u.y-70*ur,44*ur,u.hp/u.max,COLOR[u.team]);
}

function drawCreep(c){
  if(c.dead)return;
  const y=c.y-Math.abs(Math.sin(c.bob))*3,r=c.r,body=c.flash>0?'#fff':(c.big?'#7d3fb8':'#a56fd6');
  shadow(c.x,c.y+r*.8,r*1.1);
  g.fillStyle=body;g.strokeStyle='#241033';g.lineWidth=3;
  if(c.big)for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(c.x+i*r*.35-6,y-r*.8);g.lineTo(c.x+i*r*.35,y-r*1.35);g.lineTo(c.x+i*r*.35+6,y-r*.8);g.closePath();g.fill();g.stroke();}
  circle(c.x,y,r,body,'#241033',3);
  for(const e of [-1,1]){circle(c.x+e*r*.38,y-r*.15,r*.24,'#fff','#241033',2);circle(c.x+e*r*.38,y-r*.1,r*.1,'#b3261e');}
  g.fillStyle='#fff';for(const e of [-1,1]){g.beginPath();g.moveTo(c.x+e*r*.3-5,y+r*.4);g.lineTo(c.x+e*r*.3,y+r*.75);g.lineTo(c.x+e*r*.3+5,y+r*.4);g.fill();}
  if(c.hp<c.max)bar(c.x,c.y-r-22,c.big?64:40,c.hp/c.max,'#ffd21e');
}

