(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var sel=['.flow .ph','.life .scr','.isos .iso','.fv .tk','.fv .shots','.au .ag'],els=[];
sel.forEach(function(s){document.querySelectorAll(s).forEach(function(e){e.setAttribute('data-3d','');els.push(e)})});
document.querySelectorAll('.steps li').forEach(function(l,i){l.style.setProperty('--i',i)});
var bar=document.createElement('div');bar.className='sprog';document.body.appendChild(bar);
var busy=0;
function tick(){busy=0;var vh=innerHeight;
 els.forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
  var k=Math.max(-1,Math.min(1,((r.top+r.height/2)/vh-.5)*2));
  e.style.setProperty('--rx',(k*13).toFixed(2)+'deg');e.style.setProperty('--ry',(k*-7).toFixed(2)+'deg');e.style.setProperty('--tz',(-Math.abs(k)*70).toFixed(0)+'px')});
 var m=document.documentElement.scrollHeight-vh;bar.style.setProperty('--p',m>0?Math.min(scrollY/m,1).toFixed(4):0)}
function req(){if(!busy){busy=1;requestAnimationFrame(tick)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);addEventListener('click',function(){setTimeout(req,60)});tick();
var d=document.getElementById('desk'),demo=document.querySelector('.demo');
if(d&&demo&&matchMedia('(pointer:fine)').matches){
 demo.addEventListener('pointermove',function(e){var r=demo.getBoundingClientRect();d.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));d.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
 demo.addEventListener('pointerleave',function(){d.style.setProperty('--mx',0);d.style.setProperty('--my',0)})}
})();
