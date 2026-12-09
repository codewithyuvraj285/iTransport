/* iTransport home page: scroll-scrubbed "staged" animation
   (blocks rise in from below and travel out upward, headlines reveal word by word,
   images drift at their own speed, hero lines travel apart, scroll cue). */
(function(){
var hero=document.querySelector('.hero.sw');
if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var secs=[].slice.call(document.querySelectorAll('main > section:not(.hero)'));
var small=matchMedia('(max-width:700px)').matches;
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var easeOut=function(t){return 1-Math.pow(1-t,2)};            /* power2.out */

/* ---- 1. block targets ---- */
var blocks=[];
secs.forEach(function(s){
  var w=s.querySelector(':scope > .wrap');if(!w)return;
  var list=[];
  [].slice.call(w.children).forEach(function(c){
    if(/\b(dgrid|g2|top|faq|rdy-in)\b/.test(c.className)||/\b(dgrid|g2|top|faq)\b/.test(w.className)&&c===w){}
    list.push(c)});
  /* two-column wraps: move the columns separately */
  if(/\b(dgrid|g2|faq)\b/.test(w.className)){list=[].slice.call(w.children)}
  else if(w.children.length===1&&w.firstElementChild.children.length>1){list=[].slice.call(w.firstElementChild.children)}
  else if(w.querySelector(':scope > .top')){var top=w.querySelector(':scope > .top');list=[].slice.call(w.children).filter(function(c){return c!==top}).concat([].slice.call(top.children))}
  list.forEach(function(el,i){blocks.push({el:el,rv:el.classList.contains('rv'),i:i%3})})
});

/* ---- 2. headline words ---- */
var heads=[];
secs.forEach(function(s){s.querySelectorAll('h2').forEach(function(h){
  var n=0;
  (function walk(node){
    [].slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var parts=c.nodeValue.split(/(\s+)/),f=document.createDocumentFragment();
        parts.forEach(function(p){
          if(!p)return;
          if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));return}
          var o=document.createElement('span');o.className='sw-o';
          var i=document.createElement('span');i.className='sw-i';i.textContent=p;o.appendChild(i);f.appendChild(o);n++;
        });
        c.parentNode.replaceChild(f,c)}
      else if(c.nodeType===1&&c.tagName!=='SVG'&&c.tagName!=='BR')walk(c)})
  })(h);
  heads.push({el:h,words:[].slice.call(h.querySelectorAll('.sw-i')),n:n});
})});

/* ---- 3. parallax images ---- */
var par=[];
[['.flow .ph',-1],['.demo .dgrid > div:last-child',1.2],['.isos .g2 > div:last-child',1],['.fv .tk',-.6],['.au .mid',.8]].forEach(function(p){
  var el=document.querySelector(p[0]);if(el)par.push({el:el,sp:p[1]})});

/* ---- 4. hero lines + scroll cue ---- */
var lns=[].slice.call(hero.querySelectorAll('h1 .ln'));
var cue=document.createElement('div');cue.className='scroll-cue';cue.setAttribute('aria-hidden','true');cue.innerHTML='<span></span>';
hero.appendChild(cue);

var busy=0;
function tick(){
  busy=0;
  var vh=innerHeight,y=scrollY,m=small?.5:1;
  var rem=document.documentElement.scrollHeight-vh-y,tail=clamp(rem/(vh*.6),0,1);
  /* hero: lines travel apart while scrolling out */
  var hp=clamp(y/(vh*.8),0,1);
  lns.forEach(function(l,i){l.style.translate=((i%2?1:-1)*hp*80*m).toFixed(1)+'px '+(-hp*30*m).toFixed(1)+'px'});
  cue.style.opacity=(1-clamp(y/120,0,1)).toFixed(2);
  /* blocks */
  blocks.forEach(function(b){
    var r=b.el.getBoundingClientRect();if(r.bottom<-vh*.4||r.top>vh*1.2)return;
    var e=easeOut(clamp((r.top-vh*.62)/(vh*.38),0,1))*tail;          /* 1 = below, 0 = settled */
    var l=clamp((vh*.3-r.bottom)/(vh*.3),0,1);                          /* 0..1 while leaving upward */
    var ty=e*(70+b.i*22)*m-l*60*m;
    b.el.style.translate='0 '+ty.toFixed(1)+'px';
    if(!b.rv)b.el.style.opacity=(1-e-l*.8).toFixed(3);
  });
  /* headline words */
  heads.forEach(function(h){
    var r=h.el.getBoundingClientRect();if(r.bottom<-vh*.4||r.top>vh*1.2)return;
    var p=clamp((vh*.9-r.top)/(vh*.35),0,1)*1.0;
    if(tail<1&&r.top>vh*.5)p=1;
    h.words.forEach(function(w,i){
      var d=clamp((p*(h.n+3)-i)/3,0,1);
      w.style.transform='translateY('+((1-easeOut(d))*110).toFixed(1)+'%)'});
  });
  /* parallax */
  par.forEach(function(p){
    var r=p.el.parentElement.getBoundingClientRect();if(r.bottom<-vh||r.top>vh*2)return;
    var c=(r.top+r.height/2-vh/2)/vh;
    p.el.style.translate='0 '+(c*-38*p.sp*m).toFixed(1)+'px'});
}
function req(){if(!busy){busy=1;requestAnimationFrame(tick)}}
addEventListener('scroll',req,{passive:true});
addEventListener('resize',function(){small=matchMedia('(max-width:700px)').matches;req()});
tick();
})();
