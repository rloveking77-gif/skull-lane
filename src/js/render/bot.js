/* رسم ربات (قهرمان حریف). */
function bPiece(k,ox,oy,piv,rot,dx=0,dy=0){
  const im=IMG[k];if(!im.width)return;
  const px=piv?piv[0]:ox,py=piv?piv[1]:oy;
  g.save();g.translate(bLX(px)+dx,bLY(py)+dy);g.rotate(rot||0);g.scale(3*BK,3*BK);
  g.drawImage(im,-(px-ox)/3,-(py-oy)/3);g.restore();
}

function drawBot(B){
  const t=performance.now()/1000,w=B.walkB,step=Math.sin(B.walk)*w,hit=Math.max(0,B.flash)/.12;
  const bob=Math.abs(Math.sin(B.walk))*5*w+Math.sin(t*2.5)*2.5*(1-w);
  shadow(B.x,B.y+42,60);
  g.save();g.translate(B.x,B.y);g.scale(B.face*(1+.06*hit),1-.05*hit); // ضربه: کمی له می‌شود (به جای filter سنگین)
  bPiece('bshoeL',484,1174,null,0,step*9,-Math.max(0,step)*8);
  bPiece('bshoeR',890,1174,null,0,-step*9,-Math.max(0,-step)*8);
  g.save();g.translate(0,-bob);bPiece('bbody',276,289,[700,1100],step*.04);
  bPiece('bbaton',94,165,[185,740],Math.sin(t*3.2)*.28+Math.sin(B.walk)*.3*w);
  const a=B.aimT>0?B.aim:(B.face>0?0:Math.PI),aa=B.face<0?Math.PI-a:a,k=botKick(B);
  bPiece('bgun',1204,531,GUN_PIV,aa-BAR-.55*k,-Math.cos(aa)*7*Math.max(0,k),-Math.sin(aa)*7*Math.max(0,k));
  if(B.kickT<.09){const m=botMuzzleLocal(B,a);spark(m.lx+Math.cos(aa)*8,m.ly+Math.sin(aa)*8,aa,15-B.kickT*70);}
  g.restore();g.restore();
  bar(B.x,B.y-112,90,B.hp/B.max,'#ff5a4d');
  g.fillStyle='#fff';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('BOT',B.x,B.y-118);
  if(B.recall>0)drawRecall(B,B.recall);
}

