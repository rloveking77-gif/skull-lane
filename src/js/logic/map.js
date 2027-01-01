/* ساختن نقشه: لاین، درخت‌ها، کوه‌ها، اردوگاه‌ها و شبکه‌ی موانع. بدون رسم. */
const trees=[],rocks=[],camps=[],keep=[];

let seed=7;

const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

// مرکز و عرض لاین، اسکن‌شده از عکس نقشه
const ltI=(a,x)=>{const u=Math.max(0,Math.min(a.length-1.001,x/LT.dx)),k=Math.floor(u),f=u-k;return a[k]*(1-f)+a[k+1]*f;};

const laneY=x=>ltI(LT.y,x), laneH=x=>ltI(LT.h,x);

const free=(x,y,r)=>Math.abs(y-laneY(x))>laneH(x)/2+r+50
  && pads.every(p=>Math.hypot(p.x-x,p.y-y)>PAD+r+60)
  && Math.hypot(PLAZA.x-x,PLAZA.y-y)>PLAZA.r+r+40
  && ![...trees,...rocks,...camps,...keep].some(o=>Math.hypot(o.x-x,o.y-y)<o.r+r+(o.mount?60:45));

// کوه‌ها (غیرقابل عبور)
for(let n=0;rocks.length<46&&n<6000;n++){
  const r=55+rnd()*55,x=150+rnd()*(WORLD.w-300),y=80+rnd()*(WORLD.h-160);
  if(biome(x)!=='water'&&free(x,y,r))rocks.push({x,y,r,mount:true,bio:biome(x)});
}

// اردوگاه هیولاها: جفتی و قرینه برای دو تیم
for(let n=0,k=0;camps.length<14&&n<8000;n++){
  const cx=1300+rnd()*1900,cy=(k%2===0)?130+rnd()*(LANE_Y-450):LANE_Y+320+rnd()*(WORLD.h-LANE_Y-450);
  if(free(cx,cy,120)&&free(WORLD.w-cx,cy,120)){camps.push({x:cx,y:cy,r:110},{x:WORLD.w-cx,y:cy,r:110});k++;}
}

// درخت‌ها (کم‌تراکم)
for(let n=0;trees.length<130&&n<12000;n++){ // جنگل: فقط سمت آبی
  const r=26+rnd()*18,x=60+rnd()*(BX1-60),y=60+rnd()*(WORLD.h-120);
  if(free(x,y,r))trees.push({x,y,r,kind:'tree',v:Math.floor(rnd()*4),fl:rnd()<.5,s:.9+rnd()*.3});
}

for(let n=0,c=0;c<80&&n<12000;n++){ // دشت خشک: کاکتوس و درخت خشکیده
  const r=22+rnd()*14,x=BX2+60+rnd()*(WORLD.w-BX2-120),y=60+rnd()*(WORLD.h-120);
  if(free(x,y,r)){trees.push({x,y,r,kind:rnd()<.35?'cactus':'dead',v:Math.floor(rnd()*4),fl:rnd()<.5,s:.9+rnd()*.3});c++;}
}

const OG=new Map();

for(const o of [...trees,...rocks]){const k=Math.floor(o.x/300)*1000+Math.floor(o.y/300);let l=OG.get(k);if(!l)OG.set(k,l=[]);l.push(o);}

function obsNear(x,y,fn){const ci=Math.floor(x/300),cj=Math.floor(y/300);for(let a=ci-1;a<=ci+1;a++)for(let b=cj-1;b<=cj+1;b++){const l=OG.get(a*1000+b);if(l)for(let i=0;i<l.length;i++)fn(l[i]);}}

