// menu mobilne
(function(){
  var top=document.getElementById('top'),b=top.querySelector('.burger');
  b.addEventListener('click',function(){var o=top.classList.toggle('otw');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
  top.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('otw');b.setAttribute('aria-expanded','false')})});
  // aktywna pozycja menu
  var linki=[].slice.call(top.querySelectorAll('.menu a:not(.kupm)'));
  var sekcje=linki.map(function(a){return document.querySelector(a.getAttribute('href'))});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(w){w.forEach(function(e){if(e.isIntersecting){var i=sekcje.indexOf(e.target);linki.forEach(function(a,j){a.classList.toggle('on',j===i)})}})},{rootMargin:'-45% 0px -50% 0px'});
    sekcje.forEach(function(s){s&&io.observe(s)});
  }
})();
// galeria: palec, mysz, strzałki
(function(){
  var g=document.getElementById('gal');if(!g)return;
  var x0,s0,ruch=false;
  g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ruch=true;x0=e.clientX;s0=g.scrollLeft;g.classList.add('ciag');g.setPointerCapture(e.pointerId)});
  g.addEventListener('pointermove',function(e){if(!ruch)return;g.scrollLeft=s0-(e.clientX-x0)});
  function stop(){ruch=false;g.classList.remove('ciag')}
  g.addEventListener('pointerup',stop);g.addEventListener('pointercancel',stop);
  document.querySelectorAll('.strz button').forEach(function(b){b.addEventListener('click',function(){var f=g.querySelector('figure');g.scrollBy({left:(f?f.offsetWidth+18:400)*b.dataset.k,behavior:'smooth'})})});
})();
// koszyk (pokazowo)
(function(){
  var ile=document.getElementById('ile'),info=document.getElementById('dodano');
  document.querySelectorAll('.ilosc button').forEach(function(b){b.addEventListener('click',function(){var n=Math.max(1,(parseInt(ile.value,10)||1)+parseInt(b.dataset.i,10));ile.value=n})});
  // wybór wersji: sama Miksturka albo Miksturka + ebook
  var box=document.getElementById('sklep-box');
  function wersja(){var z=box.querySelector('input[name=wersja]:checked');return z?z.value:'miksturka'}
  box.querySelectorAll('input[name=wersja]').forEach(function(r){r.addEventListener('change',function(){box.classList.toggle('zestaw',wersja()==='zestaw');info.textContent=''})});
  document.getElementById('dodaj').addEventListener('click',function(){var n=parseInt(ile.value,10)||1;var nazwa=wersja()==='zestaw'?'Miksturka + ebook':'Miksturka';info.textContent='Dodano do koszyka: '+nazwa+', '+n+' szt. (w podglądzie koszyk jest pokazowy)'});
  document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();document.getElementById('form-info').textContent='To podgląd: formularz zacznie wysyłać wiadomości na docelowej stronie.'});
})();
