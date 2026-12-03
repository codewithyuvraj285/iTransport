(function(){
var WA='910000000000',MAIL='hello@itransport.in';
var $=function(i){return document.getElementById(i)};
var sel=[];
try{sel=JSON.parse(localStorage.getItem('it_sel')||'[]')}catch(e){}
function save(){try{localStorage.setItem('it_sel',JSON.stringify(sel))}catch(e){}}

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
  var to=+el.dataset.to,suf=el.dataset.suf||'',s=performance.now(),d=+(el.dataset.d||1800);
  (function f(n){var k=Math.min((n-s)/d,1);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-IN')+suf;if(k<1)requestAnimationFrame(f)})(s);
}
if('IntersectionObserver' in window){
  var co=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){count(e.target);var r=e.target.closest('.ring');if(r)r.classList.add('go');co.unobserve(e.target)}})},{threshold:.4});
  document.querySelectorAll('[data-to]').forEach(function(el){co.observe(el)});
}else document.querySelectorAll('[data-to]').forEach(function(el){el.textContent=(+el.dataset.to).toLocaleString('en-IN')+(el.dataset.suf||'')});

/* enquiry */
function msg(){
  var g=function(i){return $(i)?$(i).value:''};
  return 'Hi iTransport, I need a quote.'+(sel.length?' Vehicles: '+sel.join(', ')+'.':'')+(g('nm')?' Name: '+g('nm')+'.':'')+(g('ph')?' Phone: '+g('ph')+'.':'')+(g('rt')?' Route: '+g('rt')+'.':'')+(g('ms')?' '+g('ms'):'');
}
function upd(){
  if($('sel'))$('sel').innerHTML=sel.length?sel.map(function(s){return '<i>'+s+'</i>'}).join(''):'<span class="muted">No vehicle added yet. Choose from the fleet page.</span>';
  if($('fw'))$('fw').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi iTransport, I would like to know more about your services.'+(sel.length?' Interested in: '+sel.join(', ')+'.':''));
  var m='mailto:'+MAIL+'?subject='+encodeURIComponent('iTransport enquiry')+'&body='+encodeURIComponent(msg());
  if($('fe'))$('fe').href=m;if($('em'))$('em').href=m;
  document.querySelectorAll('.card button[data-n]').forEach(function(b){var on=sel.indexOf(b.dataset.n)>=0;b.classList.toggle('on',on);b.textContent=on?'Added ✓':'Add to enquiry'});
  var c=$('selc');if(c)c.textContent=sel.length?sel.length+' selected':'';
}
document.querySelectorAll('.card button[data-n]').forEach(function(b){b.onclick=function(){var n=b.dataset.n,i=sel.indexOf(n);if(i<0)sel.push(n);else sel.splice(i,1);save();upd()}});
['nm','ph','rt','ms'].forEach(function(i){if($(i))$(i).addEventListener('input',upd)});
if($('q'))$('q').onsubmit=function(e){e.preventDefault();upd();window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg()),'_blank','noopener')};
upd();

/* fleet filter */
document.querySelectorAll('.fl button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.fl button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  document.querySelectorAll('.card[data-c]').forEach(function(p){p.style.display=(b.dataset.f=='all'||p.dataset.c==b.dataset.f)?'':'none'})}});

/* chat */
if($('cb')){
var KB=[[/quote|price|cost|rate/,'For a price, pick your vehicle on the Fleet page and fill in the enquiry form on Contact. It opens WhatsApp with everything filled in.'],
[/track|where|status/,'Share your shipment ID with our support desk on WhatsApp and we will send the live location.'],
[/truck|vehicle|container|trailer|fleet|flatbed/,'We run closed container trucks, container carriers, trailers and flatbeds, plus multimodal freight. See the Fleet page.'],
[/rail|air|sea|ship|multimodal/,'Yes, we combine road, rail, air and sea under one booking. Tell us the route and we will plan it.'],
[/ware|store|pick|pack/,'We offer warehousing with picking, packing and dispatch. Send us your volumes for a plan.'],
[/contact|phone|call|email|mail|whatsapp/,'Use the green WhatsApp or the email button on the right, or open the Contact page.'],
[/hi|hello|hey|namaste/,'Hello! I can help with vehicles, quotes, tracking and contact details.']];
var CH=['Get a quote','Our fleet','Track shipment','Contact'];
function add(t,c){var d=document.createElement('div');d.className='m '+c;d.textContent=t;$('msgs').appendChild(d);$('msgs').scrollTop=1e5}
function ask(q){add(q,'u');var l=q.toLowerCase(),a='I am not sure about that. A person can help on WhatsApp, or try asking about quotes, vehicles or tracking.';for(var i=0;i<KB.length;i++)if(KB[i][0].test(l)){a=KB[i][1];break}setTimeout(function(){add(a,'b')},350)}
CH.forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){ask(c)};$('chips').appendChild(b)});
add('Hi, I am the iTransport assistant. What can I help you with?','b');
$('cbt').onclick=function(){$('cb').classList.toggle('on');if($('cb').classList.contains('on'))$('ci').focus()};
$('cx').onclick=function(){$('cb').classList.remove('on')};
$('cf').onsubmit=function(e){e.preventDefault();var v=$('ci').value.trim();if(v){ask(v);$('ci').value=''}};
}
})();
