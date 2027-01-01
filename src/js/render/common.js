/* ابزارهای رسم مشترک: دایره، سایه، نوار جان، جرقه، حلقه‌ی بازگشت. */
// ---- نقاشی ----
function circle(x,y,r,fill,stroke,lw){g.beginPath();g.arc(x,y,r,0,7);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();}}

function shadow(x,y,rx){g.fillStyle='#0003';g.beginPath();g.ellipse(x,y,rx,rx*.33,0,0,7);g.fill();}

function bar(x,y,w,v,color){g.fillStyle='#1c1c1c';g.fillRect(x-w/2-2,y-2,w+4,11);g.fillStyle=color;g.fillRect(x-w/2,y,w*Math.max(0,v),7);}

function part(k,x,y,s=1,rot=0){const i=IMG[k];if(!i.width)return;g.save();g.translate(x,y);g.rotate(rot);if(k==='head'||k==='bootL'||k==='bootR')g.scale(-1,1);g.drawImage(i,-i.width*s/2,-i.height*s/2,i.width*s,i.height*s);g.restore();}

function spark(x,y,rot,r){
  g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#ffe27a';g.beginPath();
  for(let i=0;i<8;i++){const rr=i%2?r*.45:r,an=i/8*Math.PI*2;g.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}
  g.closePath();g.fill();g.fillStyle='#ff9f1a';g.beginPath();g.arc(0,0,r*.3,0,7);g.fill();g.restore();
}

function drawRecall(o,left){
  const p=1-left/RECALL_TIME,t=performance.now()/1000;
  g.save();g.strokeStyle='#6ad1ff';g.fillStyle='#6ad1ff33';g.lineWidth=5;
  g.beginPath();g.ellipse(o.x,o.y+40,58+Math.sin(t*8)*3,20,0,0,7);g.fill();
  g.beginPath();g.ellipse(o.x,o.y+40,54,20,0,-Math.PI/2,-Math.PI/2+p*Math.PI*2);g.stroke();
  g.restore();
}

