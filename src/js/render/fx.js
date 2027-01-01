/* افکت‌های ظاهری (ذره، حلقه، عدد آسیب، پیام‌ها) و مصرف رویدادهای منطق. */
let fx=[],rings=[],texts=[],shots=[],banner={s:'',t:0};

function collapseFx(b){
  const w=b.house?150:b.base?220:170;
  rings.push({x:b.x,y:b.y+6,t:.7,c:'#e8dcc8'});
  for(let i=0;i<22;i++){const a=Math.random()*Math.PI*2,r=Math.random()*w*.4;fx.push({k:'dust',x:b.x+Math.cos(a)*r,y:b.y+20+Math.sin(a)*8,vx:Math.cos(a)*(30+Math.random()*80),vy:-10-Math.random()*40,t:0,life:.9+Math.random()*.6,s:14+Math.random()*16});}
  for(let i=0;i<12;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,sp=150+Math.random()*220;fx.push({k:'chunk',x:b.x+(Math.random()-.5)*w*.5,y:b.y-30,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,gy:b.y+30+Math.random()*10,t:0,life:1.3,s:4+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*14});}
}

function deathFx(x,y){
  rings.push({x,y,t:.6,c:'#ffffff'});
  for(let i=0;i<14;i++){const a=Math.random()*Math.PI*2,sp=40+Math.random()*90;fx.push({k:'dust',x:x+Math.cos(a)*10,y:y+22+Math.sin(a)*6,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.35-20,t:0,life:.7+Math.random()*.4,s:12+Math.random()*14});}
  for(let i=0;i<9;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,sp=170+Math.random()*190;fx.push({k:'chunk',x,y:y-20,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,gy:y+30,t:0,life:1.2,s:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*14});}
}

function impactFx(b){
  const cols={blade:['#5f9a48','#d9b778','#2d4a22'],apple:['#d62b2b','#ff8a8a','#3da64a'],wood:['#a9743f','#6b4423','#d8b07a'],black:['#3a3a44','#222','#8a8a96']}[b.kind];
  rings.push({x:b.x,y:b.y,t:.35,c:cols[0]});
  for(let i=0;i<7;i++){const a=Math.random()*Math.PI*2,sp=60+Math.random()*120;fx.push({k:'spark',c:cols[i%3],x:b.x,y:b.y-12,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-70,t:0,life:.4+Math.random()*.25,s:3+Math.random()*3});}
  for(let i=0;i<3;i++)fx.push({k:'dust',x:b.x+(Math.random()-.5)*14,y:b.y,vx:(Math.random()-.5)*50,vy:-20-Math.random()*30,t:0,life:.5,s:8+Math.random()*6});
}

function spawnFx(x,y){
  rings.push({x,y,t:.6,c:'#9be7ff'});
  for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,r=10+Math.random()*34;fx.push({k:'spark',x:x+Math.cos(a)*r,y:y+30,vx:(Math.random()-.5)*30,vy:-70-Math.random()*140,t:0,life:.8+Math.random()*.4,s:3+Math.random()*3});}
}

function fxUpdate(dt){
  if(banner.t>0)banner.t-=dt;
  for(const r of rings)r.t-=dt;rings=rings.filter(r=>r.t>0);
  for(const b of buildings)if(b.dead)b.deadT=(b.deadT||0)+dt;
  for(const p of fx){
    p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.k==='chunk'){p.vy+=900*dt;if(p.y>p.gy){p.y=p.gy;p.vy*=-.3;p.vx*=.6;p.vr*=.5;}p.r+=p.vr*dt;}
    else if(p.k==='dust'){p.vx*=.96;p.vy*=.96;}
  }
  fx=fx.filter(p=>p.t<p.life);
  for(const q of shots)q.t-=dt;
  shots=shots.filter(q=>q.t>0);
  for(const t of texts){t.t-=dt;t.y-=40*dt;}
  texts=texts.filter(t=>t.t>0);
}

function fxReset(){rings=[];fx=[];texts=[];shots=[];banner={s:'',t:0};cam.init=false;}
// تبدیل رویدادهای منطق به افکت
function fxProcessEvents(){
  for(let i=0;i<EVENTS.length;i++){
    const e=EVENTS[i],d=e.data;
    switch(e.type){
      case 'reset':fxReset();break;
      case 'heroDeath':case 'botDeath':deathFx(d.x,d.y);break;
      case 'dmgText':texts.push({x:d.x,y:d.y,s:d.s,t:.7});break;
      case 'buildingDown':collapseFx(d);break;
      case 'impact':impactFx(d);break;
      case 'banner':banner={t:d.t,s:d.s};break;
      case 'teleport':rings.push({x:d.x,y:d.y,t:.6});break;
      case 'heroSpawn':spawnFx(d.x,d.y);cam.slow=1.3;break;
      case 'beam':
        shots.push({x1:d.x1,y1:d.y1,x2:d.x2,y2:d.y2,t:.22,team:'blue',beam:true});
        for(let i=0;i<6;i++){const a=Math.random()*Math.PI*2,sp=50+Math.random()*100;fx.push({k:'spark',c:i%2?'#e0b3ff':'#a855f7',x:d.x2,y:d.y2,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,t:0,life:.35+Math.random()*.2,s:3+Math.random()*3});}
        break;
    }
  }
  EVENTS.length=0;
}

