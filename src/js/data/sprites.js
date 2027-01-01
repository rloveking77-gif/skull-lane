/* هندسه‌ی تصویرها: مقیاس و مختصات قطعه‌ها، دهانه‌ی تفنگ‌ها و نوک سلاح‌ها (هم منطق هم نمایش استفاده می‌کنند). */
// قهرمان جدید: قطعه‌ها در مختصات عکس (آینه‌شده، رو به راست، ۱۲۵۴ پیکسل)
const HK=.1333, HBAR=1.8, HPIV=[1104,700], HMUZ=[-34,330];

// مقیاس، زاویه‌ی لوله (تفنگ رو به پایین)، مچ دست، دهانه‌ی تفنگ
const hLX=ox=>(ox-680)*HK, hLY=oy=>(oy-1000)*HK;

function kickCurve(t){return t<.5?Math.exp(-7*t)*Math.cos(16*t):0;}

// بالا می‌رود، کمی پایین می‌افتد، آرام می‌شود
function heroMuzzle(a,extra){
  const f=hero.face,aa=f<0?Math.PI-a:a,th=aa-HBAR+(extra||0),c=Math.cos(th),s=Math.sin(th);
  return {x:hero.x+f*(hLX(HPIV[0])+(HMUZ[0]*c-HMUZ[1]*s)*HK),y:hero.y+hLY(HPIV[1])+(HMUZ[0]*s+HMUZ[1]*c)*HK};
}

const UF=.26;

const UN={
  'blue-melee':{k:.076,cx:657,by:1108,wl:true,body:['um_body',197,131],wp:{key:'um_dag',o:[120,663],piv:[335,910]},fist:{key:'um_fist',o:[961,830],piv:[1063,925]}},
  'blue-far':{k:.072,cx:656,by:1122,wl:true,body:['ua_body',377,169],wp:{key:'ua_staff',o:[88,123],piv:[380,810]},fist:{key:'ua_fist',o:[822,720],piv:[919,818]},tip:[230,330]},
  'red-far':{k:.067,cx:565,by:1159,wl:false,body:['cr_body',272,95],wp:{key:'cr_staff',o:[792,170],piv:[925,855]},fist:{key:'cr_fist',o:[149,707],piv:[250,817]},tip:[1010,350]},
  'red-melee':{k:.073,cx:586,by:1101,wl:false,body:['cm_body',276,92],wp:{key:'cm_gr',o:[811,695],piv:[980,870]},fist:{key:'cm_gl',o:[59,522],piv:[205,680]}}
};

const unitCfg=u=>UN[u.team+'-'+(u.far?'far':'melee')];

function unitTip(u){ // مختصات نوک سلاح (کریستال / سر گرز) در دنیا
  const cf=unitCfg(u),ur=u.r/24,sgn=cf.wl?u.fd:-u.fd;
  const lx=(cf.tip[0]-cf.cx)*cf.k*ur,ly=(cf.tip[1]-cf.by)*cf.k*ur;
  return {x:u.x+sgn*lx,y:u.y,h:-(16*ur+ly)};
}

// قطعه‌ها در مختصات عکس اصلی (۱۵۳۶ پیکسل) چیده شده‌اند
const BK=.145, BAR=-.44;

// مقیاس و زاویه‌ی لوله‌ی تفنگ در عکس
const bLX=ox=>(ox-700)*BK, bLY=oy=>(oy-1090)*BK+40;

const GUN_PIV=[1290,790], MUZZLE=[150,-200];

function botKick(B){const t=B.kickT;return t<.5?Math.exp(-7*t)*Math.cos(16*t):0;}

// بالا می‌رود، کمی پایین می‌افتد و آرام می‌شود
function botMuzzleLocal(B,a){
  const f=B.face,aa=f<0?Math.PI-a:a,th=aa-BAR-.55*botKick(B),c=Math.cos(th),s=Math.sin(th);
  return {lx:bLX(GUN_PIV[0])+(MUZZLE[0]*c-MUZZLE[1]*s)*BK, ly:bLY(GUN_PIV[1])+(MUZZLE[0]*s+MUZZLE[1]*c)*BK};
}

function botMuzzle(B,a){const m=botMuzzleLocal(B,a);return {x:B.x+B.face*m.lx,y:B.y+m.ly};}

function towerMuzzle(b){ // محل خروج پرتابه‌ی تاور
  return {ox:b.x-(b.team==='red'?(b.base?48:55):0),h0:b.team==='blue'?(b.base?100:110):(b.base?108:119)};
}
const TREE_K={tree_f0:.66,tree_f1:.78,tree_f2:.66,tree_f3:.62,tree_d0:.62,tree_d1:.7,tree_d2:.62,tree_d3:.6};

