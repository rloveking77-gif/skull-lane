/* وضعیت بازی. هیچ چیز مربوط به رسم اینجا نیست (فقط چند زمان‌سنج انیمیشن روی خود موجودها). */
const hero={x:SPAWN.x,y:SPAWN.y,r:30,hp:HERO_HP,face:1,walk:0,moving:false,cd:0,ammo:6,reload:0,aim:0,aimT:0,kick:0,flash:0,dead:0,mx:1,my:0,kickT:9,mouth:0,raise:0,recall:0};

let bot,buff,buildings,units,creeps,bullets,waveT,waveN,over;
let FOES={blue:[],red:[]},BLOCKS=[];
// ورودی بازیکن به شکل «قصد» (intent): رابط کاربری آن را پر می‌کند و منطق می‌خواند
const intent={mx:0,my:0,aiming:false};

