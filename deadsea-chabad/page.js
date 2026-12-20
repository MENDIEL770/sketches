(()=>{
const $=s=>document.querySelector(s);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches, hero=$('#heroImg');if(!hero)return;
let tk=false;
addEventListener('scroll',()=>{if(tk||RM)return;tk=true;requestAnimationFrame(()=>{const y=scrollY;if(y<innerHeight)hero.style.transform='translateY('+(y*.25)+'px) scale('+(1+y*.0004)+')';tk=false})},{passive:true});
const imgs=[...document.querySelectorAll('#gal img')];if(!$('#lb'))return;let li=0;
const show=i=>{li=(i+imgs.length)%imgs.length;$('#lbi').src=imgs[li].src;$('#lbi').alt=imgs[li].alt};
const open=i=>{show(i);const lb=$('#lb');lb.classList.add('open');requestAnimationFrame(()=>lb.classList.add('show'));document.body.style.overflow='hidden'};
const close=()=>{const lb=$('#lb');lb.classList.remove('show');setTimeout(()=>lb.classList.remove('open'),250);document.body.style.overflow=''};
imgs.forEach((im,i)=>im.parentElement.addEventListener('click',()=>open(i)));
$('#lbx').onclick=close;$('#lbn').onclick=()=>show(li+1);$('#lbp').onclick=()=>show(li-1);
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')close()});
document.addEventListener('keydown',e=>{if(!$('#lb').classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(li+1);if(e.key==='ArrowRight')show(li-1)});
let sx=null;$('#lb').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
$('#lb').addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(li+(dx<0?-1:1));sx=null});
})();
