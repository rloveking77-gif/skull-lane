/* رسم تاورها، خانه‌ها و خرابه‌ها. */
function drawRubble(t,fall){
  const key=t.house?'rub_house':(t.team==='blue'?(t.base?'rub_b3':'rub_b12'):(t.base?'rub_r3':'rub_r12'));
  const im=IMG[key];if(!im.width)return;
  const W=t.house?175:t.base?250:200,H=im.height/im.width*W,bottom=t.y+(t.house?38:42);
  const q=Math.max(0,Math.min(1,((t.deadT||0)-.25)/.5)),pop=1+2.7*Math.pow(q-1,3)+1.7*Math.pow(q-1,2); // ظاهر شدن با کمی جهش
  shadow(t.x,bottom-6,W*.4);
  g.save();g.globalAlpha=fall?q:1;g.translate(t.x,bottom);const sc=fall?(.75+.25*pop):1;g.scale(sc,sc);g.drawImage(im,-W/2,-H,W,H);g.restore();
}

function drawHouse(t){
  if(t.dead){if((t.deadT||0)<.8)drawLiveHouse(t,true);else drawRubble(t,false);return;}
  drawLiveHouse(t,false);
}

function drawLiveHouse(t,falling){
  if(falling){
    const p=Math.min(1,(t.deadT||0)/.5),e=1-Math.pow(1-p,3),im=IMG[t.kind==='far'?'bowhouse':'swordhouse'];if(!im.width)return false;
    const H=112,w=im.width/im.height*H,bottom=t.y+38;
    g.save();g.globalAlpha=1-e;g.translate(t.x,bottom);g.scale((t.team==='blue'?-1:1)*(1+.1*e),1-.7*e);g.drawImage(im,-w/2,-H,w,H);g.restore();
    drawRubble(t,true);return true;
  }

  const im=IMG[t.kind==='far'?'bowhouse':'swordhouse'];if(!im.width)return true;
  const H=112,w=im.width/im.height*H,bottom=t.y+38;
  shadow(t.x,t.y+34,w*.4);
  g.fillStyle=COLOR[t.team]+'44';g.strokeStyle=COLOR[t.team];g.lineWidth=4;
  g.beginPath();g.ellipse(t.x,t.y+34,w*.4,14,0,0,7);g.fill();g.stroke();
  g.save();g.translate(t.x,bottom);g.scale(t.team==='blue'?-1:1,t.flash>0?1.03:1); // تیم آبی برعکس تا رو به دشمن باشد
  g.drawImage(im,-w/2,-H,w,H);g.restore();
  bar(t.x,bottom-H-12,w*.7,t.hp/t.max,COLOR[t.team]);
  return true;
}

function drawArtTower(t,fall){
  const im=IMG[t.team==='blue'?(t.base?'twr3':'twr12'):(t.base?'rtw3':'rtw12')];if(!im.width)return false;
  const H=t.base?(t.team==='blue'?290:245):235,w=im.width/im.height*H,bottom=t.y+42,tt=performance.now()/1000;
  const e=fall?1-Math.pow(1-Math.min(1,(t.deadT||0)/.55),3):0;
  shadow(t.x,t.y+38,w*.45);
  if(!fall){
    g.fillStyle=COLOR[t.team]+'44';g.strokeStyle=COLOR[t.team];g.lineWidth=4;
    g.beginPath();g.ellipse(t.x,t.y+38,w*.42,17,0,0,7);g.fill();g.stroke();
  }
  const pulse=fall?1:(t.flash>0?1.03:1+Math.sin(tt*1.6+t.x)*.004);
  g.save();g.globalAlpha=1-e;g.translate(t.x+(fall?Math.sin((t.deadT||0)*60)*3*(1-e):0),bottom);
  g.scale((t.team==='blue'&&!t.base?-1:1)*pulse*(1+.08*e),pulse*(1-.8*e));g.drawImage(im,-w/2,-H,w,H);g.restore();
  if(!fall)bar(t.x,bottom-H-14,w*.7,t.hp/t.max,COLOR[t.team]);
  return true;
}

function drawTower(t){
  if(t.house){drawHouse(t);return;}
  if(t.dead){
    if((t.deadT||0)<.8){if((t.deadT||0)<.6)drawArtTower(t,true);drawRubble(t,true);}else drawRubble(t,false);
    return;
  }
  if(drawArtTower(t))return;
  const w=t.base?120:76,h=t.base?150:125,top=t.y+40-h;
  shadow(t.x,t.y+38,w*.8);
  g.fillStyle=t.flash>0?'#fff':'#8b8f99';g.strokeStyle='#222';g.lineWidth=4;
  g.fillRect(t.x-w/2,top,w,h);g.strokeRect(t.x-w/2,top,w,h);
  g.fillStyle=COLOR[t.team];
  for(let i=0;i<3;i++){const x=t.x-w/2-6+i*(w-12)/2;g.fillRect(x,top-28,24,30);g.strokeRect(x,top-28,24,30);}
  circle(t.x,t.y-45,t.base?28:18,COLOR[t.team],'#222',4);
  bar(t.x,top-50,w+20,t.hp/t.max,COLOR[t.team]);
}

