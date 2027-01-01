/* شروع بازی و حلقه‌ی اصلی. */
EVENTS_ON=true;
reset();
let last=performance.now();
function loop(now){
  const dt=Math.min(.033,(now-last)/1000);last=now;
  setFrameDt(dt);pollInput();
  update(dt);
  if(!over)fxUpdate(dt);
  fxProcessEvents();
  draw();
  requestAnimationFrame(loop);
}
showMenu(()=>{reset();last=performance.now();requestAnimationFrame(loop);});

