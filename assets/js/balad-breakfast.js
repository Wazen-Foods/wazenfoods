/* صفحة فطور البلد balad-breakfast.html: تاريخ انتهاء عروض نوفمبر، العدّاد، زر المشاركة */
try{ if(Date.now()>Date.UTC(2026,10,30,20,59,59)) document.documentElement.classList.add('ended'); }catch(e){} // عروض نوفمبر تنتهي 30 نوفمبر (توقيت الأردن)
try{
 var pr=document.getElementById('promo');
 if(document.documentElement.classList.contains('ended')){ if(pr) pr.hidden=true; }
 else{
  var J=3*3600*1000, dn=Math.floor((Date.now()+J)/864e5), de=Math.floor((Date.UTC(2026,10,30,20,59,59)+J)/864e5), n=de-dn+1, t;
  if(n<1)t=''; else if(n===1)t='آخر يوم اليوم'; else if(n===2)t='باقي يومان'; else if(n<=10)t='باقي '+n+' أيام'; else t='باقي '+n+' يوماً';
  var c=document.getElementById('promo-count'); if(c&&t)c.innerHTML='<b>'+t+'</b>';
 }
}catch(e){}
try{
 var sh=document.getElementById('share');
 if(navigator.share){sh.addEventListener('click',function(e){e.preventDefault();navigator.share({title:'فطور البلد من وازن',text:'شو رأيك نفطر سوا؟ فطور البلد من وازن',url:'https://wazenfoods.com/balad-breakfast.html'}).catch(function(){})})}
}catch(e){}
