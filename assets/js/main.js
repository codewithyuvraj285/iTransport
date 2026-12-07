(function(){
var WA='910000000000',MAIL='hello@itransport.in';
var $=function(i){return document.getElementById(i)};

/* header */
var hd=document.querySelector('header.site');
function sc(){hd.classList.toggle('s',scrollY>40)}
addEventListener('scroll',sc,{passive:true});sc();
var bg=document.querySelector('.burger');
if(bg)bg.onclick=function(){hd.classList.toggle('open');bg.setAttribute('aria-expanded',hd.classList.contains('open'))};
document.querySelectorAll('nav.main a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open')})});

/* reveal */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
}else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});

/* counters */
function count(el){
  var to=+el.dataset.to,suf=el.dataset.suf||'',s=performance.now(),d=1600;
  (function f(n){var k=Math.min((n-s)/d,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-IN')+suf;if(k<1)requestAnimationFrame(f)})(s);
}
if('IntersectionObserver' in window){
  var co=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.4});
  document.querySelectorAll('[data-to]').forEach(function(el){co.observe(el)});
}else document.querySelectorAll('[data-to]').forEach(function(el){el.textContent=(+el.dataset.to).toLocaleString('en-IN')+(el.dataset.suf||'')});

/* gallery filter + lightbox */
document.querySelectorAll('.fl button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.fl button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  document.querySelectorAll('.gal figure').forEach(function(p){p.style.display=(b.dataset.f=='all'||p.dataset.c==b.dataset.f)?'':'none'})}});
var lb=$('lb');
if(lb){
  document.querySelectorAll('[data-zoom]').forEach(function(f){f.addEventListener('click',function(){lb.querySelector('img').src=f.dataset.zoom;lb.classList.add('on')})});
  lb.onclick=function(){lb.classList.remove('on')};
  addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
}

/* demo request */
function msg(){
  var g=function(i){return $(i)?$(i).value:''};
  return 'Hi iTransport, I would like a demo of your transport management software.'+(g('nm')?' Name: '+g('nm')+'.':'')+(g('co')?' Company: '+g('co')+'.':'')+(g('ph')?' Phone: '+g('ph')+'.':'')+(g('ms')?' '+g('ms'):'');
}
function upd(){
  if($('fw'))$('fw').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi iTransport, I would like to know more about your transport management software.');
  var m='mailto:'+MAIL+'?subject='+encodeURIComponent('iTransport demo request')+'&body='+encodeURIComponent(msg());
  if($('fe'))$('fe').href=m;if($('em'))$('em').href=m;
}
['nm','co','ph','ms'].forEach(function(i){if($(i))$(i).addEventListener('input',upd)});
if($('q'))$('q').onsubmit=function(e){e.preventDefault();upd();window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg()),'_blank','noopener')};
upd();

/* chat */
if($('cb')){
var KB=[[/demo|trial|try/,'You can book a demo on the Demo page. Fill in the form and it opens WhatsApp with your details.'],
[/price|cost|plan|licen/,'Pricing depends on locations and users. Send a demo request and we will share a quote.'],
[/feature|module|what can|do/,'iTransport covers masters, D.O. registration, dispatch and challans, fuel and cash slips, freight vouchers, transport invoices, reports and salary. See the Features page.'],
[/flow|process|step/,'The flow goes from masters to D.O. registration, dispatch entry, cash and fuel, bank payment, received quantity, freight voucher, invoice and reports. See the Workflow page.'],
[/tech|laravel|php|stack|excel|pdf|qr/,'It is a web application on Laravel 12 and PHP 8.2, with PDF, Excel import/export and QR code support. See the Technology page.'],
[/screen|image|photo|see/,'Open the Screens page to see the real software screens.'],
[/contact|phone|call|email|mail|whatsapp/,'Use the green WhatsApp or the email button on the right, or open the Demo page.'],
[/hi|hello|hey|namaste/,'Hello! Ask me about features, workflow, technology or booking a demo.']];
var CH=['Book a demo','Features','Workflow','Technology'];
function add(t,c){var d=document.createElement('div');d.className='m '+c;d.textContent=t;$('msgs').appendChild(d);$('msgs').scrollTop=1e5}
function ask(q){add(q,'u');var l=q.toLowerCase(),a='I am not sure about that. A person can help on WhatsApp, or ask about features, workflow, technology or a demo.';for(var i=0;i<KB.length;i++)if(KB[i][0].test(l)){a=KB[i][1];break}setTimeout(function(){add(a,'b')},350)}
CH.forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){ask(c)};$('chips').appendChild(b)});
add('Hi, I am the iTransport assistant. Ask me about the software.','b');
$('cbt').onclick=function(){$('cb').classList.toggle('on');if($('cb').classList.contains('on'))$('ci').focus()};
$('cx').onclick=function(){$('cb').classList.remove('on')};
$('cf').onsubmit=function(e){e.preventDefault();var v=$('ci').value.trim();if(v){ask(v);$('ci').value=''}};
}
})();
/* theme v2 interactions */
(function(){
document.querySelectorAll('.tile').forEach(function(t){t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')})});
var tb=document.querySelectorAll('.tabs button'),pn=document.querySelectorAll('.pn'),pg=document.querySelector('.tprog'),cur=0,tm;
function go(i,auto){cur=i;tb.forEach(function(b,k){b.classList.toggle('on',k==i);b.setAttribute('aria-selected',k==i)});pn.forEach(function(p,k){p.classList.toggle('on',k==i)});
 if(pg){pg.classList.remove('run');void pg.offsetWidth;pg.classList.add('run')}clearTimeout(tm);tm=setTimeout(function(){go((cur+1)%tb.length,1)},6000);
 if(!auto&&tb[i].scrollIntoView)tb[i].scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
if(tb.length){tb.forEach(function(b,i){b.onclick=function(){go(i)}});var lf=document.querySelector('.life');
 if('IntersectionObserver' in window)new IntersectionObserver(function(en,o){if(en[0].isIntersecting){go(0,1);o.disconnect()}},{threshold:.2}).observe(lf);else go(0,1);
 lf.addEventListener('mouseenter',function(){clearTimeout(tm);pg.classList.remove('run')})}
document.querySelectorAll('.qa button').forEach(function(b){b.onclick=function(){var q=b.parentNode,a=q.querySelector('.a'),open=q.classList.contains('on');
 document.querySelectorAll('.qa.on').forEach(function(x){x.classList.remove('on');x.querySelector('.a').style.maxHeight=0});
 if(!open){q.classList.add('on');a.style.maxHeight=a.scrollHeight+'px'}}});
var f=document.querySelector('.qa button');if(f)f.click();
})();
(function(){
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});
document.querySelectorAll('.iso,.ag,.ld .tr').forEach(function(x){io.observe(x)});
var ck=document.getElementById('ck');if(ck){var done=0;try{done=localStorage.getItem('itck')}catch(e){}
 if(!done)setTimeout(function(){ck.classList.add('on')},1200);
 ck.querySelectorAll('button').forEach(function(b){b.onclick=function(){ck.classList.remove('on');try{localStorage.setItem('itck','1')}catch(e){}}})}
})();
(function(){var b=document.createElement('div');b.id='sp';document.body.appendChild(b);
function u(){var h=document.documentElement;b.style.transform='scaleX('+(scrollY/Math.max(1,h.scrollHeight-innerHeight))+')'}addEventListener('scroll',u,{passive:true});u()})();
/* v5: hero parallax, truck drive-in */
(function(){
var hero=document.querySelector('.hero.sw');
if(hero&&window.matchMedia&&matchMedia('(pointer:fine)').matches){
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();hero.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));hero.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))});
  hero.addEventListener('pointerleave',function(){hero.style.setProperty('--px',0);hero.style.setProperty('--py',0)});
}
var t=document.querySelector('.tk');
if(t){if('IntersectionObserver' in window){var o=new IntersectionObserver(function(en){en.forEach(function(e){t.classList.toggle('vis',e.isIntersecting);if(e.isIntersecting)t.classList.add('go')})},{threshold:.25});o.observe(t)}else t.classList.add('go','vis')}
})();
/* v6: header hide/show, scroll-linked hero, magnetic buttons, tilt, stagger */
(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var hd=document.querySelector('header.site'),hero=document.querySelector('.hero.sw'),tr=document.querySelector('.ld .tr');
var ann=document.querySelector('.ann');
function annh(){if(ann)document.documentElement.style.setProperty('--annh',ann.offsetHeight+'px')}annh();addEventListener('resize',annh);
/* stagger siblings */
var map=new Map();document.querySelectorAll('.rv').forEach(function(el){if(/\bd[123]\b/.test(el.className))return;var p=el.parentNode,n=map.get(p)||0;map.set(p,n+1);if(n)el.style.transitionDelay=Math.min(n,6)*.08+'s'});
document.querySelectorAll('.tiles>*,.gal>*,.cols3>*,.cards>*,.pillar,.row,.step,.stats>div,.lanes>div,.cert>span,.tl>div').forEach(function(el,i){if(!el.classList.contains('rv')){el.classList.add('rv');var p=el.parentNode,n=map.get(p)||0;map.set(p,n+1);if(n)el.style.transitionDelay=Math.min(n,6)*.08+'s';if(window.IntersectionObserver){var o=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.12});o.observe(el)}else el.classList.add('in')}});
if(reduce)return;
/* scroll */
var last=0,ticking=false,dir=0;
function frame(){ticking=false;var y=scrollY;
 if(hd&&!hd.classList.contains('open')){if(y>last+6&&y>320)hd.classList.add('hide');else if(y<last-6||y<120)hd.classList.remove('hide')}
 last=y;
 if(hero){var k=Math.min(Math.max(y/Math.max(innerHeight,1),0),1);hero.style.setProperty('--sy',k.toFixed(3))}
 if(tr){var r=tr.getBoundingClientRect(),v=(r.top+r.height/2-innerHeight/2)/innerHeight;tr.style.setProperty('--pp',Math.max(-1,Math.min(1,v)).toFixed(3))}
}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});frame();
if(!fine)return;
/* magnetic buttons */
document.querySelectorAll('.btn').forEach(function(b){b.classList.add('mag');
 b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;b.style.transform='translate('+(x*10).toFixed(1)+'px,'+(y*8-2).toFixed(1)+'px)'});
 b.addEventListener('pointerleave',function(){b.style.transform=''})});
/* tilt */
document.querySelectorAll('.tile,.gal figure').forEach(function(t){
 t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.setProperty('--ry',(x*7).toFixed(2)+'deg');t.style.setProperty('--rx',(-y*7).toFixed(2)+'deg')});
 t.addEventListener('pointerleave',function(){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')})});
})();
document.addEventListener('transitionend',function(e){var t=e.target;if(e.propertyName==='opacity'&&t.classList&&t.classList.contains('rv')&&t.classList.contains('in'))t.classList.add('done')});
/* v6.1: split headings, ripple, cursor glow, truck honk, parallax */
(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var IO='IntersectionObserver' in window;
function watch(el,th){if(!IO){el.classList.add('in');return}var o=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:th||.15});o.observe(el)}
/* split section headings into rising words */
document.querySelectorAll('h2').forEach(function(h){
 if(h.children.length||h.closest('.hero'))return;
 var w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',h.textContent.trim());h.innerHTML='';
 w.forEach(function(t,i){var a=document.createElement('span');a.className='w';a.setAttribute('aria-hidden','true');a.style.setProperty('--i',i);var b=document.createElement('span');b.textContent=t;a.appendChild(b);h.appendChild(a);h.appendChild(document.createTextNode(' '))});
 h.classList.add('sp');h.classList.remove('d1','d2','d3');watch(h,.3)});
/* alternate slide-in directions */
document.querySelectorAll('.pn li,.isos li,.fv li,.ag .rt li').forEach(function(l,i){l.classList.add('rv',i%2?'rr':'rl');watch(l,.2)});
document.querySelectorAll('.ag .lf>div').forEach(function(l,i){l.classList.add('rv','rl');l.style.transitionDelay=i*.12+'s';watch(l,.2)});
document.querySelectorAll('.shots .frame,.tr,.pic').forEach(function(l){if(!l.classList.contains('rv')){l.classList.add('rv','rz');watch(l,.15)}});
/* parallax targets */
var par=[].slice.call(document.querySelectorAll('.shots .frame:first-child,.pn .frame,.iso svg,.pic'));
par.forEach(function(e){e.classList.add('par')});
document.querySelectorAll('.shots .frame+.frame').forEach(function(e){e.classList.add('par2')});
document.querySelectorAll('.pn .gn,.page-hero .num').forEach(function(e){e.classList.add('gnum')});
var pars=[].slice.call(document.querySelectorAll('.par,.par2,.gnum')),tk=document.querySelector('.tk');
function pf(){var H=innerHeight;pars.forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)return;e.style.setProperty('--pp',Math.max(-1,Math.min(1,(r.top+r.height/2-H/2)/H)).toFixed(3))});
 if(tk){var r=tk.getBoundingClientRect();tk.style.setProperty('--tp',Math.max(0,Math.min(1,(H-r.top)/(H+r.height))).toFixed(3))}}
if(!reduce){var tkk=false;addEventListener('scroll',function(){if(!tkk){tkk=true;requestAnimationFrame(function(){tkk=false;pf()})}},{passive:true});addEventListener('resize',pf);pf()}
/* tap / click ripple anywhere */
document.addEventListener('pointerdown',function(e){if(reduce)return;var r=document.createElement('i');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},800)});
/* truck: tap to honk */
if(tk)tk.addEventListener('click',function(){tk.classList.remove('honk');void tk.offsetWidth;tk.classList.add('honk');clearTimeout(tk._h);tk._h=setTimeout(function(){tk.classList.remove('honk')},1400);
 try{var A=window.AudioContext||window.webkitAudioContext;if(A){var c=new A(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=310;g.gain.value=.04;o.connect(g);g.connect(c.destination);o.start();g.gain.setTargetAtTime(0,c.currentTime+.28,.03);o.stop(c.currentTime+.45)}}catch(x){}});
/* replay block-truck drop on click */
document.querySelectorAll('.iso').forEach(function(i){i.addEventListener('click',function(){i.classList.remove('in');void i.offsetWidth;setTimeout(function(){i.classList.add('in')},60)})});
/* cursor glow */
if(fine&&!reduce){var g=document.createElement('div');g.className='cg';document.body.appendChild(g);var gx=0,gy=0,tx=0,ty=0,on=false;
 addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;if(!on){on=true;gx=tx;gy=ty;requestAnimationFrame(loop)}});
 function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;g.style.transform='translate('+gx.toFixed(1)+'px,'+gy.toFixed(1)+'px)';requestAnimationFrame(loop)}}
})();
