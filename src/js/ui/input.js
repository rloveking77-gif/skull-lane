/* ورودی لمسی و کیبورد → فرمان‌ها (Cmd) و قصد حرکت (intent). */
// ---- کنترل‌ها ----
const pos=e=>turned?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};

function goFull(){
  if(document.fullscreenElement||!document.documentElement.requestFullscreen)return;
  document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{});
}

cv.addEventListener('pointerup',e=>{if(e.pointerType==='touch')goFull();});

const stick={id:null,dx:0,dy:0}, fire={id:null,dx:0,dy:0,sx:0,sy:0}, keys={};

const stickBase=()=>({x:105,y:H-115,r:62}), fireBase=()=>({x:W-95,y:H-110,r:48}), recallBase=()=>({x:W-196,y:H-52,r:30});

function drag(o,b,e){const p=pos(e);let dx=(p.x-b.x)/b.r,dy=(p.y-b.y)/b.r;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}o.dx=dx;o.dy=dy;}

cv.addEventListener('pointerdown',e=>{
  if(over){Cmd.restart();return;}
  const f=fireBase(),p=pos(e),rb=recallBase();
  if(Math.hypot(p.x-rb.x,p.y-rb.y)<rb.r*1.3){Cmd.recall();return;}
  if(Math.hypot(p.x-f.x,p.y-f.y)<f.r*1.5&&fire.id===null){fire.id=e.pointerId;fire.sx=p.x;fire.sy=p.y;fire.dx=fire.dy=0;}
  else if(p.x<W/2&&stick.id===null){stick.id=e.pointerId;drag(stick,stickBase(),e);}
  cv.setPointerCapture(e.pointerId);
});

cv.addEventListener('pointermove',e=>{
  if(e.pointerId===stick.id)drag(stick,stickBase(),e);
  if(e.pointerId===fire.id){const p=pos(e),r=fireBase().r;let dx=(p.x-fire.sx)/r,dy=(p.y-fire.sy)/r;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}fire.dx=dx;fire.dy=dy;}
});

function release(e){
  if(e.pointerId===stick.id){stick.id=null;stick.dx=stick.dy=0;}
  if(e.pointerId===fire.id){
    if(e.type==='pointerup'){const aimed=Math.hypot(fire.dx,fire.dy)>.35;Cmd.shoot(aimed?Math.atan2(fire.dy,fire.dx):null,!aimed);}
    fire.id=null;fire.dx=fire.dy=0;
  }
}

cv.addEventListener('pointerup',release);

cv.addEventListener('pointercancel',release);

addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='Space')Cmd.shoot(null,true);if(e.code==='KeyB')Cmd.recall();});

addEventListener('keyup',e=>keys[e.code]=0);

// هر فریم قبل از منطق: وضعیت لمس/کیبورد را به «قصد» تبدیل می‌کند
function pollInput(){
  intent.mx=stick.dx+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
  intent.my=stick.dy+(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
  intent.aiming=fire.id!==null;
}

