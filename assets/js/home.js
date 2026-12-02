/* الصفحة الرئيسية index.html: تواريخ إظهار/إخفاء البنرات (عدّلها هنا) */
// Extension banner is shown until 5 Dec 2026 (Jordan time, UTC+3). Edit END to change.
try{
 var END=Date.UTC(2026,11,5,20,59,59); // 5 Dec 23:59:59 Jordan
 if(Date.now()>END){var s=document.getElementById('season'); if(s)s.hidden=true;}
}catch(e){}
// Banner is live: upload balad-breakfast.html together with this file (set to false to hide)
var BALAD_READY=true;
try{ if(BALAD_READY){var b=document.getElementById('balad'); if(b)b.hidden=false;} }catch(e){}
