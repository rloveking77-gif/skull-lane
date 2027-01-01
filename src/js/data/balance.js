/* اعداد بالانس بازی. برای تغییر تعادل فقط همین‌جا و heroes.js را عوض کن. */
const HERO_SPEED=HERO_DEF.speed, RANGE=HERO_DEF.range, DAMAGE=HERO_DEF.damage, FIRE_DELAY=HERO_DEF.fireDelay, RELOAD=HERO_DEF.reload, HERO_HP=HERO_DEF.hp;

const TOWER_RANGE=330, TOWER_DAMAGE=DAMAGE, TOWER_HP=900, BASE_HP=1400;

const WAVE_EVERY=30;

const HOUSE_HP=700, RECALL_TIME=5, BOT_RETREAT_HP=.15;

const BOT_HP=650, BOT_DMG=DAMAGE, BOT_CD=.6, BOT_RANGE=300, BOT_SPEED=210, BOT_RESPAWN=10;

const CREEP_RESPAWN=60, LEASH=240;


// ساختمان‌ها (شعاع برخورد، جان، فاصله‌ی خانه‌ها از مرکز لاین)
const BLD={tower:{r:50,hp:TOWER_HP},base:{r:70,hp:BASE_HP},house:{r:55,hp:HOUSE_HP,dy:90}};
const TOWER_FIRE={cd:1.2,appleSpeed:540,speed:780,left:1200};
// یونیت‌ها و موج‌ها
const UNIT_TYPES={melee:{hp:200,dmg:18,range:14,r:24},far:{hp:130,dmg:24,range:170,r:24}};
const WAVE={growth:.08,buffPower:.35,buffSize:.14,order:['melee','melee','melee','far','far'],spawnOffset:{melee:34,far:10},spawnY0:-80,spawnDy:40};
const UNIT_AI={aggro:230,cd:.9,atk:.35,speed:100,bladeSpeed:560,bladeLeft:900};
// هیولاهای جنگل
const CREEP_TYPES={big:{r:36,hp:900,dmg:55},small:{r:22,hp:300,dmg:25}};
const CREEP_CAMP=[[0,0,'big'],[-55,45,'small'],[55,45,'small']]; // [dx,dy,نوع] هر اردوگاه
const CREEP_AI={chase:130,back:190,cd:1};
const BOT_REGEN=150;

