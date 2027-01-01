/* رسم کوه‌ها و درخت‌ها (زمین از تکه‌های عکس در draw.js کشیده می‌شود). */
function drawMountain(o){
  const r=o.r,x=o.x,y=o.y,top=y-r*1.5;
  shadow(x,y+r*.55,r*1.1);
  const des=o.bio==='desert',grad=g.createLinearGradient(x-r,y,x+r,y);const pal=des?['#d29a63','#b07a48','#80573a']:['#8c8c96','#6f6f7a','#4f4f5a'];grad.addColorStop(0,pal[0]);grad.addColorStop(.5,pal[1]);grad.addColorStop(1,pal[2]);
  g.beginPath();g.moveTo(x-r*1.15,y+r*.5);g.lineTo(x-r*.35,top+r*.35);g.lineTo(x,top);g.lineTo(x+r*.3,top+r*.3);g.lineTo(x+r*1.15,y+r*.5);g.closePath();
  g.fillStyle=grad;g.fill();g.strokeStyle=des?'#3a2614':'#26262e';g.lineWidth=4;g.lineJoin='round';g.stroke();
  g.beginPath();g.moveTo(x-r*.3,top+r*.38);g.lineTo(x,top);g.lineTo(x+r*.27,top+r*.33);g.lineTo(x+r*.1,top+r*.3);g.lineTo(x,top+r*.45);g.lineTo(x-r*.12,top+r*.32);g.closePath();
  g.fillStyle=des?'#ecc999':'#f2f4f8';g.fill();g.stroke();
  g.strokeStyle='#3a3a44';g.lineWidth=3;g.beginPath();g.moveTo(x+r*.1,top+r*.7);g.lineTo(x+r*.4,y+r*.35);g.moveTo(x-r*.35,top+r*.9);g.lineTo(x-r*.55,y+r*.3);g.stroke();
}

function drawTreeSprite(o){
  const key=(o.kind==='tree'?'tree_f':'tree_d')+o.v,im=IMG[key];if(!im||!im.width)return false;
  const sc=(o.r/35)*o.s*TREE_K[key],w=im.width*sc,h=im.height*sc,by=o.y+o.r*.55;
  shadow(o.x,by-4,w*.32);
  let a=1;if(!hero.dead&&hero.y<by&&hero.y>by-h*.95&&Math.abs(hero.x-o.x)<w*.42)a=.45; // قهرمان پشت تاج درخت: درخت نیمه‌شفاف
  g.save();g.globalAlpha=a;g.translate(o.x,by);if(o.fl)g.scale(-1,1);g.drawImage(im,-w/2,-h,w,h);g.restore();return true;
}

function drawTree(o){
  if((o.kind==='tree'||o.kind==='dead')&&drawTreeSprite(o))return;
  if(o.kind==='cactus'){
    shadow(o.x,o.y+o.r*.7,o.r);const w=o.r*.8,h=o.r*2.4;
    g.lineCap='round';g.lineJoin='round';
    for(const [col,ex] of [['#2d4a22',6],['#5f9a48',0]]){
      g.strokeStyle=col;g.lineWidth=w+ex;g.beginPath();g.moveTo(o.x,o.y+4);g.lineTo(o.x,o.y-h+w/2);g.stroke();
      g.lineWidth=w*.55+ex;g.beginPath();g.moveTo(o.x,o.y-h*.4);g.lineTo(o.x-w*1.1,o.y-h*.4);g.lineTo(o.x-w*1.1,o.y-h*.72);
      g.moveTo(o.x,o.y-h*.55);g.lineTo(o.x+w*1.0,o.y-h*.55);g.lineTo(o.x+w*1.0,o.y-h*.82);g.stroke();
    }
    g.strokeStyle='#8fc46e';g.lineWidth=2;g.beginPath();g.moveTo(o.x-w*.15,o.y-4);g.lineTo(o.x-w*.15,o.y-h+w*.7);g.stroke();
    return;
  }
  if(o.kind==='dead'){
    shadow(o.x,o.y+o.r*.7,o.r);g.lineCap='round';g.lineJoin='round';
    for(const [col,ex] of [['#2a1b10',5],['#7a5a3a',0]]){
      g.strokeStyle=col;g.lineWidth=o.r*.34+ex;g.beginPath();g.moveTo(o.x,o.y+4);g.lineTo(o.x+2,o.y-o.r*1.6);g.stroke();
      g.lineWidth=o.r*.2+ex;g.beginPath();g.moveTo(o.x+1,o.y-o.r*.7);g.lineTo(o.x-o.r*.9,o.y-o.r*1.3);g.moveTo(o.x+2,o.y-o.r*1.1);g.lineTo(o.x+o.r*.8,o.y-o.r*1.75);g.moveTo(o.x-o.r*.5,o.y-o.r*1.0);g.lineTo(o.x-o.r*.8,o.y-o.r*1.55);g.stroke();
    }
    return;
  }
  shadow(o.x,o.y+o.r*.7,o.r);
  g.fillStyle='#6b4a32';g.fillRect(o.x-6,o.y,12,o.r*.8);
  circle(o.x,o.y-o.r*.4,o.r,'#2f7a3d','#173d20',3);
  circle(o.x-o.r*.3,o.y-o.r*.7,o.r*.35,'#43954f');
}

