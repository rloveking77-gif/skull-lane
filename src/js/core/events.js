/* رویدادهای منطق → نمایش. منطق بازی هیچ‌وقت مستقیم افکت نمی‌سازد؛ فقط emit می‌کند. */
let EVENTS_ON=false;const EVENTS=[];
function emit(type,data){if(EVENTS_ON)EVENTS.push({type,data});}

