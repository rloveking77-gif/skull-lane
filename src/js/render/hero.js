/* رسم قهرمان (زنده، در حال مرگ، جنازه، ظهور). */
function hPiece(k,ox,oy,piv,rot,dx,dy,sc,place){
  const im=IMG[k];if(!im.width)return;
  const px=piv?piv[0]:ox,py=piv?piv[1]:oy,pl=place||[px,py];
  g.save();g.translate(hLX(pl[0])+(dx||0),hLY(pl[1])+(dy||0));g.rotate(rot||0);g.scale(3*HK*(sc||1),3*HK*(sc||1));
  g.drawImage(im,-(px-ox)/3,-(py-oy)/3);g.restore();
}

function drawHero(){
  const h=hero;
  if(!h.dead){
    if(h.spawnT>0){ // زنده شدن: ستون نور و ظاهر شدن نرم
      const p=1-h.spawnT/.8,gr=g.createLinearGradient(0,h.y-260,0,h.y+36);gr.addColorStop(0,'#fff9c400');gr.addColorStop(1,'#fff9c4cc');
      g.save();g.globalAlpha=Math.min(1,h.spawnT/.8*1.2);g.fillStyle=gr;g.fillRect(h.x-34,h.y-260,68,296);g.restore();
      g.save();g.globalAlpha=Math.min(1,p*2);const sc=.85+.15*Math.min(1,p*1.6);g.translate(h.x,h.y+30);g.scale(sc,sc);g.translate(-h.x,-(h.y+30));drawHeroLive(false);g.restore();
    }else drawHeroLive(false);
    return;
  }
  const e=h.deadT;
  if(e<.6){ // مرگ نرم: بدن عقب می‌افتد، فرو می‌رود و محو می‌شود
    const p=Math.min(1,e/.55),ease=1-Math.pow(1-p,3);
    g.save();g.globalAlpha=1-ease;g.translate(h.x,h.y+30);g.rotate(-h.face*.45*ease);g.scale(1+.12*ease,1-.45*ease);g.translate(-h.x,-(h.y+30));drawHeroLive(true);g.restore();
  }
  const im=IMG.hdead;if(!im.width)return;
  const q=Math.max(0,Math.min(1,(e-.2)/.45)),back=1+2.70158*Math.pow(q-1,3)+1.70158*Math.pow(q-1,2);
  const sc=.36*(.7+.3*back),w=im.width*sc,hh=im.height*sc;
  shadow(h.x,h.y+30,62*Math.min(1,q+.2));
  g.save();g.globalAlpha=q;g.translate(h.x,0);g.scale(-h.face,1);g.drawImage(im,-w/2,h.y+36-hh,w,hh);g.restore();
}

function drawHeroLive(frozen){
  const h=hero,t=performance.now()/1000;
  const bob=h.moving?Math.abs(Math.sin(h.walk))*6:Math.sin(t*2.5)*3,step=h.moving?Math.sin(h.walk):0;
  shadow(h.x,h.y+30,50);
  g.save();g.translate(h.x,h.y);g.scale(h.face,1);
  if(h.flash>0)g.filter='sepia(1) saturate(8) hue-rotate(-40deg)';
  // چکمه‌ها
  hPiece('nbootL',399,911,null,0,step*9,-Math.max(0,step)*10);
  hPiece('nbootR',732,906,null,0,-step*9,-Math.max(0,-step)*10);
  // دست خالی (پشت): فقط شناور و تکان می‌خورد
  hPiece('nhand',120,642,null,Math.sin(t*2.2)*.08+step*.1,0,-bob*.6+Math.sin(t*2.2+1)*2);
  // سر: وقتی شلیک می‌کند یا ضربه می‌خورد دهانش باز می‌شود
  if(h.mouth>0)hPiece('nhead2',154,12,[622,802],step*.04,0,-bob,.886,[640,700]);
  else hPiece('nhead',222,5,[640,700],step*.04,0,-bob);
  // دست تفنگ‌دار: پایین آویزان است، موقع شلیک بالا می‌آید و لوله لرزش بالا/پایین دارد
  const a=h.aimT>0?h.aim:0,aa=h.face<0?Math.PI-a:a,k=kickCurve(h.kickT);
  const rest=Math.sin(t*2.6)*.06+step*.12, aim=aa-HBAR-.5*k, rot=rest+(aim-rest)*h.raise;
  const push=Math.max(0,k)*9*h.raise;
  hPiece('ngun',1005,560,HPIV,rot,-Math.cos(aa)*push,-Math.sin(aa)*push-bob*.5);
  if(h.kickT<.09){ // جرقه‌ی دهانه
    const m=heroMuzzle(a,-.5*k),lx=(m.x-h.x)*h.face,ly=m.y-h.y;
    g.save();g.translate(lx,ly-bob*.5);g.rotate(aa);g.fillStyle='#ffd21e';g.strokeStyle='#ff7a00';g.lineWidth=3;
    g.beginPath();for(let i=0;i<8;i++){const r=i%2?7:17,an=i/8*Math.PI*2;g.lineTo(Math.cos(an)*r+10,Math.sin(an)*r);}g.closePath();g.fill();g.stroke();g.restore();
  }
  g.restore();
  if(frozen)return;
  bar(h.x,h.y-158,80,h.hp/HERO_HP,'#5ddc5d');
  for(let i=0;i<6;i++)circle(h.x-30+i*12,h.y-143,4,i<h.ammo?'#ffd21e':'#3a3a3a','#111',1);
  if(h.recall>0)drawRecall(h,h.recall);
}

