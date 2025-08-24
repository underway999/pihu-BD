
// reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); } });
},{ threshold:.12 });
document.querySelectorAll('.section .title, .section .note, .card, .letter, .timeline li, .final .subrato-wrap, .wish, .closing').forEach(el=>{
  el.classList.add('reveal'); observer.observe(el);
});

// smooth scroll helper
function scrollToId(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }

// falling petals (subtle)
const petalsContainer = document.getElementById('petals');
function spawnPetal(){
  const p = document.createElement('div');
  const size = 8 + Math.random()*10;
  p.style.position='absolute';
  p.style.left = Math.random()*100 + 'vw';
  p.style.top = '-20px';
  p.style.width = size+'px';
  p.style.height = size*1.2+'px';
  p.style.background = 'radial-gradient(circle at 30% 30%, #ffc0cb, #e11d48)';
  p.style.borderRadius = '60% 40% 60% 40% / 60% 40% 60% 40%';
  p.style.filter = 'blur(0.2px)';
  p.style.opacity = 0.8;
  p.style.transform = `rotate(${Math.random()*360}deg)`;
  p.style.pointerEvents='none';
  petalsContainer.appendChild(p);
  const duration = 7000 + Math.random()*6000;
  const drift = (Math.random()*40-20);
  const anim = p.animate([
    { transform: `translate(0,0) rotate(0deg)`},
    { transform: `translate(${drift}vw,100vh) rotate(${180+Math.random()*180}deg)`}
  ], { duration, easing:'linear' });
  anim.onfinish=()=> p.remove();
}
setInterval(()=>{ if(document.hasFocus()) spawnPetal(); }, 400);

// optional: preload images
['assets/pihu_baby_1.jpg','assets/pihu_baby_2.jpg','assets/pihu_black_saree.jpg','assets/pihu_red_kurta.jpg'].forEach(src=>{const i = new Image(); i.src=src;});
