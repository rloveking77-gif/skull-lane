/* اندازه‌ی نقشه، مرز زیست‌بوم‌ها، دایره‌های شروع و چیدمان ساختمان‌ها. */
const COLOR={blue:'#3d8bff',red:'#ff4d3d'};

const WORLD={w:8700,h:3000}, LANE_Y=1430, SPAWN={x:268,y:1430}, PAD=285, MIDX=4304, PLAZA={x:4304,y:1438,r:426};

// اعداد از اسکن نقشه
const BX1=4090, BX2=4808;

// مرز زیست‌بوم‌ها: جنگل | آب | دشت خشک
const biome=x=>x<BX1?'forest':x>BX2?'desert':'water';

const LAYOUT={outer:3350,inner:2450,house:1700,base:1000}; // جای تاورها و خانه‌ها از لبه‌ی هر تیم

const HOUSE_X=LAYOUT.house;

// دو خانه کنار هم و در امتداد هم (بالا: دورزن، پایین: نزدیک‌زن) وسط لاین
const pads=[{x:SPAWN.x,y:SPAWN.y,team:'blue'},{x:8418,y:1430,team:'red'}];

