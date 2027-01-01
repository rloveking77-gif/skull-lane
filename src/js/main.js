/* شروع بازی، صفحه‌ی انتخاب هیرو، لودینگ و حلقه‌ی اصلی. */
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

const HINTS=[
  'روی دکمه‌ی شلیک بزنید تا هیرو خودکار به هدف نزدیک حمله کند.',
  'دکمه‌ی شلیک را بکشید تا خودتان نشانه بگیرید.',
  'در بیس خودتان جان هیرو دوباره پر می‌شود.',
  'دکمه‌ی بازگشت شما را به بیس می‌برد؛ حرکت کردن آن را لغو می‌کند.'
];

const CSS=`
.scr{position:fixed;left:0;top:0;z-index:10;transform-origin:0 0;box-sizing:border-box;padding:4% 6%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:radial-gradient(circle at 50% 30%,#5f8f3a,#14261a 75%);color:#ffe9bd;font:bold 16px Tahoma,sans-serif;direction:rtl;text-align:center}
.scr h2{margin:0;font-size:22px;text-shadow:0 3px 0 #000}
.row{display:flex;gap:14px;align-items:center;justify-content:center}
.scr button{font:inherit;color:#ffe9bd;background:#6b3f20;border:3px solid #2e1a0c;border-radius:12px;padding:10px 26px;box-shadow:inset 0 2px 0 #9a6536,0 4px 0 #0006}
.scr button.go{background:#d9651f;border-color:#ffb02e}
.card{width:120px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#4a2c17;border:3px solid #2e1a0c;border-radius:14px}
.card.on{border-color:#ffb02e;box-shadow:0 0 18px #ffb02e}
.card img{width:80px;height:80px;object-fit:contain}
.card.lock{opacity:.55;font-size:32px}
.bar{width:70%;height:18px;border:3px solid #2e1a0c;border-radius:10px;background:#0006;overflow:hidden;direction:ltr}
.bar i{display:block;height:100%;width:0;background:#ffb02e;transition:width 3s linear}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:CSS}));

// یک صفحه‌ی تمام‌صفحه که مثل بازی همیشه افقی است
function screenBox(html){
  const el=document.createElement('div');el.className='scr';el.innerHTML=html;
  const place=()=>{el.style.width=W+'px';el.style.height=H+'px';el.style.transform=turned?'translateX('+innerWidth+'px) rotate(90deg)':'none';};
  place();addEventListener('resize',place);
  document.body.appendChild(el);
  return {el,close(){removeEventListener('resize',place);el.remove();}};
}

function showHeroSelect(){
  const h=HEROES.skull; // فعلاً یک هیرو داریم
  const s=screenBox(`<h2>انتخاب هیرو</h2>
    <div class="row">
      <div class="card on"><img src="${IMG.nhead.src}" alt=""><span>${h.name}</span></div>
      <div class="card lock">🔒<small>به زودی</small></div>
      <div class="card lock">🔒<small>به زودی</small></div>
    </div>
    <div>جان ${h.hp} · آسیب ${h.damage} · سرعت ${h.speed}</div>
    <div class="row"><button class="go">تأیید</button><button class="back">بازگشت</button></div>`);
  s.el.querySelector('.go').onclick=()=>{s.close();showLoading();};
  s.el.querySelector('.back').onclick=()=>{s.close();showMenu(showHeroSelect);};
}

function showLoading(){
  const s=screenBox(`<h2>در حال آماده‌سازی نبرد…</h2><div>💡 ${HINTS[Math.floor(Math.random()*HINTS.length)]}</div><div class="bar"><i></i></div>`);
  setTimeout(()=>s.el.querySelector('i').style.width='100%',50);
  setTimeout(()=>{s.close();reset();last=performance.now();requestAnimationFrame(loop);},3200);
}

showMenu(showHeroSelect);
