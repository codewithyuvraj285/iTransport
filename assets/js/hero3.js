(function(){var d=document.getElementById('desk');if(!d)return;
var net=d.querySelector('[data-net]'),T=38420,t=[],raf;
function show(n){net.textContent='\u20B9 '+Math.round(n).toLocaleString('en-IN')}
function up(){var s=performance.now();(function f(n){var k=Math.min((n-s)/1100,1);show(T*(1-Math.pow(1-k,3)));if(k<1)raf=requestAnimationFrame(f)})(s)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){d.className='desk p1 p2 p3 p4 p5';show(T);return}
function play(){d.className='desk rs';void d.offsetWidth;d.className='desk';show(0);
[[500,'p1'],[2200,'p2'],[4000,'p3'],[4800,'p4'],[6400,'p5']].forEach(function(s){t.push(setTimeout(function(){d.classList.add(s[1]);if(s[1]=='p5')up()},s[0]))});
t.push(setTimeout(play,12500))}
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!t.length)play()}else{t.forEach(clearTimeout);t=[];cancelAnimationFrame(raf)}},{threshold:.25});io.observe(d)})();
