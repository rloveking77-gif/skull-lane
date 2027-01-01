/* تعریف قهرمان‌ها (فقط داده). برای قهرمان جدید یک ورودی به HEROES اضافه کن؛ توانایی‌ها در abilities و اسکین‌ها در skins. */
const HEROES={
  skull:{id:'skull',name:'اسکلت',hp:600,speed:230,range:330,damage:60,fireDelay:.45,reload:1.4,mag:6,
         bulletSpeed:900,bulletExtra:90,regen:150,r:30,abilities:[],skins:{default:{}}}
};
HEROES.chick={...HEROES.skull,id:'chick',name:'جوجه',hp:650,speed:210,range:300,fireDelay:.6};
let HERO_DEF=HEROES.skull; // قهرمان فعلی بازی

