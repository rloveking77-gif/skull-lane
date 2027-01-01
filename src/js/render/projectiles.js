/* رسم پرتابه‌ها (تیر، سیب، توپ، تیغ). */
function drawShot(b){
  const y=b.y-b.hh,tr=b.trail,n=tr.length;
  g.fillStyle='#0003';g.beginPath();g.ellipse(b.x,b.y+6,9*(1-Math.min(.5,b.hh/220)),3.5,0,0,7);g.fill(); // سایه‌ی روی زمین
  if(b.kind==='black'){
    // دنباله‌ی باریک شونده + خطوط باد که شکافته می‌شود
    g.lineCap='round';
    for(let i=1;i<n;i++){const k=i/n;g.strokeStyle='rgba(20,20,28,'+(.55*k)+')';g.lineWidth=2+9*k;g.beginPath();g.moveTo(tr[i-1].x,tr[i-1].y);g.lineTo(tr[i].x,tr[i].y);g.stroke();}
    if(n>3){
      const px=-Math.sin(b.a),py=Math.cos(b.a);
      g.lineWidth=1.5;
      for(const sd of [-1,1]){
        g.strokeStyle='rgba(210,220,235,.45)';g.beginPath();g.moveTo(tr[Math.floor(n*.35)].x+px*sd*9,tr[Math.floor(n*.35)].y+py*sd*9);
        g.lineTo(tr[n-1].x+px*sd*7,tr[n-1].y+py*sd*7);g.stroke();
      }
    }
    circle(b.x,y,9,'#17171d','#000',2);circle(b.x-3,y-3,2.6,'#8a8a99');
  }else if(b.kind==='blade'){
    for(let i=Math.max(1,n-7);i<n;i++){const k=(i-(n-7))/7;g.fillStyle='rgba(120,190,90,'+(.35*k)+')';g.beginPath();g.arc(tr[i].x,tr[i].y,5*k+1,0,7);g.fill();}
    g.save();g.translate(b.x,y);g.rotate(b.trav*.09);
    g.fillStyle='#e2c58a';g.strokeStyle='#3a2a14';g.lineWidth=2;g.beginPath();g.moveTo(15,0);g.lineTo(2,-5);g.lineTo(-9,0);g.lineTo(2,5);g.closePath();g.fill();g.stroke();
    circle(-8,0,4,'#5f9a48','#2d4a22',2);g.restore();
  }else if(b.kind==='apple'){
    g.save();g.translate(b.x,y);g.rotate(b.trav*.04);
    circle(0,0,9,'#d62b2b','#5a0f0f',2);circle(-3,-3,2.8,'#ff9a9a');
    g.strokeStyle='#5a3a22';g.lineWidth=2;g.beginPath();g.moveTo(0,-8);g.lineTo(1,-12);g.stroke();
    g.fillStyle='#3da64a';g.beginPath();g.ellipse(5,-11,5,2.6,-.5,0,7);g.fill();
    g.restore();
  }else{
    for(let i=Math.max(1,n-6);i<n;i++){const k=(i-(n-6))/6;g.fillStyle='rgba(120,80,40,'+(.3*k)+')';g.beginPath();g.arc(tr[i].x,tr[i].y,6*k+1,0,7);g.fill();}
    g.save();g.translate(b.x,y);g.rotate(b.trav*.03);
    circle(0,0,10,'#8a5a2f','#3b2410',2.5);
    g.strokeStyle='#5a3a1c';g.lineWidth=2;g.beginPath();g.moveTo(-8,-3);g.lineTo(8,-3);g.moveTo(-9,3);g.lineTo(9,3);g.stroke();
    circle(-3,-4,2,'#c89a62');
    g.restore();
  }
}

