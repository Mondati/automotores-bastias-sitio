(() => {
const track=document.getElementById('opinions');
const section=document.getElementById('opiniones');
const dots=section.querySelector('.dots');
const arrows=[...section.querySelectorAll('[data-review-step]')];
const status=document.getElementById('review-status');
const count=track.children.length;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let steps=1, width=0, pending=0;
function active(){
if(!width)return 0;
return Math.min(steps-1, Math.max(0,Math.round(track.scrollLeft/width)));
}
function update(){
const first=active(), last=first+count-steps+1;
[...dots.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===first)));
status.textContent=(first+1===last?'Reseña '+last:'Reseñas '+(first+1)+' a '+last)+' de '+count;
}
function move(n){
const i=(n+steps)%steps;
track.scrollTo({left:i*width,behavior:reduce.matches?'instant':'smooth'});
}
function resize(){
if(!track.clientWidth||count<2)return;
width=track.children[1].offsetLeft-track.children[0].offsetLeft;
const next=Math.round((track.scrollWidth-track.clientWidth)/width)+1;
if(next!==steps||!dots.children.length){
steps=next;
dots.replaceChildren(...Array.from({length:steps},(_,i)=>{
const b=document.createElement('button');
b.type='button';b.setAttribute('aria-controls','opinions');
b.setAttribute('aria-label','Mostrar desde la reseña '+(i+1));
b.onclick=()=>move(i);
return b;
}));
}
/* Si todas las reseñas entran en pantalla, no hace falta mostrar controles */
const fits=steps<2;
dots.hidden=fits;arrows.forEach(a=>a.hidden=fits);
if(fits)track.removeAttribute('tabindex');else track.setAttribute('tabindex','0');
update();
}
for(const b of arrows)b.onclick=()=>move(active()+Number(b.dataset.reviewStep));
track.addEventListener('keydown',e=>{
if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
e.preventDefault();move(e.key==='Home'?0:e.key==='End'?steps-1:active()+(e.key==='ArrowRight'?1:-1))
});
track.addEventListener('scroll',()=>{clearTimeout(pending);pending=setTimeout(update,100)},{passive:true});
new ResizeObserver(resize).observe(track);
resize();
})();
