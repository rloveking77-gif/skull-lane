/* بوم، اندازه و چرخش خودکار صفحه. */
const cv=document.getElementById('c'),g=cv.getContext('2d');

let W,H,Z,DPR,turned=false;

function resize(){DPR=Math.min(devicePixelRatio||1,2);turned=innerHeight>innerWidth;W=turned?innerHeight:innerWidth;H=turned?innerWidth:innerHeight;
cv.style.width=W+'px';cv.style.height=H+'px';cv.style.transform=turned?'translateX('+innerWidth+'px) rotate(90deg)':'none';cv.width=W*DPR;cv.height=H*DPR;Z=Math.max(.45,Math.min(W,H)/500);}

addEventListener('resize',resize);

resize();

