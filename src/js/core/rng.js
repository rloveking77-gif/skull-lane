/* عدد تصادفی قابل‌تکرار برای منطق بازی (برای تست و آنلاین). افکت‌های ظاهری از Math.random استفاده می‌کنند. */
let _ls=((Date.now()>>>0)||1);
function setLogicSeed(n){_ls=(n>>>0)||1;}
function lrand(){_ls=(_ls+0x6D2B79F5)>>>0;let t=_ls;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}

