const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
/* Fotos y fuentes: si el sitio se abre desde la compu (file://) o desde un lugar sin las carpetas img/, autos/ y mini/,
   se toman del sitio publicado. Para forzarlo, definí window.ASSET_BASE antes de cargar app.js. */
const ORIGIN_HOST='automotores-bastiass-mendoza.agustinmondati.chatgpt.site';
/* Fuera del sitio publicado (la compu o GitHub Pages) las fotos de img/, autos/ y mini/ se piden al sitio publicado */
const ASSET=window.ASSET_BASE??(location.hostname===ORIGIN_HOST?'':'https://'+ORIGIN_HOST+'/');
if(ASSET){
/* Las fotos nuevas que vienen en el zip (img/banner-frente.webp) se usan del propio zip */
const LOCAL=['img/banner-frente.webp'];
document.querySelectorAll('img[src]').forEach(img=>{const s=img.getAttribute('src');if(/^(img|autos|mini)\//.test(s)&&!LOCAL.includes(s))img.src=ASSET+s});
const st=document.createElement('style');
st.textContent=['400','500','600','700','800'].map(w=>`@font-face{font-family:DM;src:url(${ASSET}img/${w}.ttf) format('truetype');font-weight:${w};font-display:swap}`).join('')+`#opiniones figcaption:after{background-image:url(${ASSET}img/google.png)}`;
document.head.appendChild(st);
const gf=document.createElement('link');gf.rel='stylesheet';gf.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap';document.head.appendChild(gf);
}
const paths={
pin:'M20 10c0 5.8-8 12-8 12s-8-6.2-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m5 9 7 7 7-7',
menu:'M3 6h18M3 12h18M3 18h18',x:'m5 5 14 14M19 5 5 19',
search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2.2 5.8 5.2 5.2',
camera:'M4 6.5h3l1.8-3h6.4l1.8 3h3a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
car:'M3 11 5 5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6M2 17v-5l2-2h16l2 2v5H2ZM4 17v3h2v-3m12 0v3h2v-3M5 14h2m10 0h2',
calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M7 3v4m10-4v4',
gauge:'M3 19a10 10 0 1 1 18 0H3Zm8-5 6-6m-4 6a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
gear:'M5 4v16M12 4v16M19 4v8H5M3 4h4m3 0h4m3 0h4M3 20h4m3 0h4',
share:'M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8.6 10.6l6.8-4.2m-6.8 7.1 6.8 4',
expand:'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
money:'M3 6h18v12H3V6Zm9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 9v.01M18 15v.01',
phone:'M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
mail:'M3 5h18v14H3V5Zm0 0 9 7 9-7',
route:'M3 11 21 3l-8 18-2-8-8-2Z',
wa:'M21.8 11.8a9.8 9.8 0 0 1-14.5 8.6L2 22l1.5-5.2A9.8 9.8 0 1 1 21.8 11.8Z'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/>'+(name==='wa'?'<path fill="currentColor" stroke="none" d="M7 7.2c.4-.6.6-.8 1.2-.8h.7c.3 0 .5.2.7.6l1 2.4c.1.3.1.5-.1.8l-.8 1c-.2.1-.2.4 0 .6.8 1.4 2 2.4 3.6 3.1.3.1.5.1.7-.2l1-1.2c.2-.3.4-.3.7-.2l2.3 1.1c.4.2.4.4.4.7-.1 1.6-1.5 2.8-3.2 2.7-3.5-.3-7.3-3.8-8.6-7.1-.6-1.5-.2-2.7.4-3.5Z"/>':'')+'</svg>'}
$$('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
const money=n=>n.toLocaleString('es-AR'),price=c=>c.price?c.currency+' '+money(c.price):'Precio a confirmar';
const nameOf=c=>c.brand+' '+c.model, title=c=>nameOf(c)+' '+c.year, photo=(c,i)=>ASSET+'autos/'+c.id+'-'+i+'.webp';
const km=c=>c.km?money(c.km)+' km':'Km a confirmar';
const find=id=>stock.find(c=>c.id===id);
const getOptions=(key,items=stock)=>[...new Set(items.map(c=>c[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
/* Único asesor de contacto */
const adviser={name:'Daniel',wa:'5492622404916',tel:'+5492622404916',shown:'2622 40 4916'};
const waLink=msg=>'https://wa.me/'+adviser.wa+'?text='+encodeURIComponent(msg);
const messages={
general:'¡Hola, Automotores Bastias! Quisiera consultar por los vehículos que tienen en la agencia.',
finance:'¡Hola! Me gustaría conocer las opciones de financiación y los requisitos.',
trade:'¡Hola! Me gustaría entregar mi usado como parte de pago. ¿Qué datos necesitan para evaluarlo?'
};
function vehicleMessage(c,kind){
const unit=nameOf(c)+' '+c.version+' ('+c.year+')';
if(kind==='trade')return '¡Hola! Vi la publicación de '+unit+' y quisiera entregar mi usado como parte de pago. Les cuento qué vehículo tengo:';
if(kind==='finance')return '¡Hola! Vi la publicación de '+unit+'. ¿Qué opciones de financiación tienen y qué requisitos piden?';
return '¡Hola! Vi la publicación de '+unit+'. ¿Sigue disponible? Me gustaría coordinar una visita para verlo.';
}
$('#contacts').innerHTML=
'<a class="btn white" target="_blank" rel="noopener" href="'+waLink(messages.general)+'">'+icon('wa')+'Escribir por WhatsApp</a>'+
'<a class="btn line" href="tel:'+adviser.tel+'">'+icon('phone')+'Llamar al '+adviser.shown+'</a>';
/* Abierto o cerrado ahora, con la hora de Mendoza */
(function(){
const el=$('#openstatus');if(!el)return;
try{
const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Argentina/Mendoza',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
const get=t=>parts.find(p=>p.type===t).value;
const day=get('weekday'),m=(+get('hour')%24)*60+(+get('minute'));
const weekday=['Mon','Tue','Wed','Thu','Fri'].includes(day),sat=day==='Sat';
const ranges=weekday?[[540,780],[1020,1260]]:sat?[[540,780]]:[];
const open=ranges.some(([a,b])=>m>=a&&m<b);
let text=open?'Abierto ahora':'Cerrado ahora';
if(!open&&weekday&&m>=780&&m<1020)text='Cerrado · abre a las 17';
el.textContent=text;el.classList.toggle('closed',!open);el.hidden=false;
}catch{}
})();
/* key: "general" | "finance" | "trade" | "<id>" | "trade:<id>" | "finance:<id>" */
function ask(key){
const [a,b]=key.split(':');
const c=find(b||a), kind=b?a:'';
const msg=c?vehicleMessage(c,kind):messages[a];
const titles={trade:'Entregar mi usado',finance:'Consultar financiación'};
$('#asktitle').textContent=titles[kind||(!c&&a)]||'Consultar por WhatsApp';
$('#message').textContent=msg;
$('#advisers').innerHTML='<a class="btn" target="_blank" rel="noopener" href="'+waLink(msg)+'">'+icon('wa')+'Abrir WhatsApp</a>';
$('#inquiry').showModal()
}
function card(c){return `<article class="tile"><a href="#ficha/${c.id}">
<div class="shot"><img loading="lazy" src="${photo(c,0)}" alt="${title(c)} en la agencia"><small>${icon('camera')}${c.n} fotos</small></div>
<div class="caption"><h3>${nameOf(c)}</h3><p>${c.version}</p>
<div class="specs"><span>${icon('calendar')}${c.year}</span><span>${icon('gauge')}${km(c)}</span>${c.trans?'<span>'+icon('gear')+c.trans+'</span>':''}</div>
<strong class="price">${price(c)}</strong></div></a></article>`}
document.addEventListener('error',e=>{
const img=e.target;
if(img instanceof HTMLImageElement&&img.closest('.tile,.album,.large')){
img.classList.add('unavailable');img.alt='Foto no disponible';
if(img.closest('.thumbs')&&!img.dataset.tried){img.dataset.tried='yes';img.src=img.src.replace('/mini/','/autos/')}
}
},true);
document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)e.target.classList.remove('unavailable')},true);
const rail=$('#featured');
const featuredIds=[
'ford-ranger-2021',
'toyota-hilux-2017',
'ford-ecosport-2019',
'ford-ranger-2024',
'citroen-c4-lounge-1-6-hdi-2018',
'chevrolet-chevy-coupe-serie-2-1974',
'ford-f-100-xl-plus-3-9-tdi',
'voge-rally-300-2023',
'beta-rr-125-2t-2018'
];
rail.innerHTML=featuredIds.map(find).filter(Boolean).map(card).join('');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function slide(n){
const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
let x=rail.scrollLeft+n*step;
if(n===1 && rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-5)x=0;
if(n===-1 && rail.scrollLeft<5)x=rail.scrollWidth;
rail.scrollTo({left:x,behavior:reduced.matches?'instant':'smooth'})
}
const budgets=['ARS 12.500.000','ARS 20.000.000','ARS 30.000.000','ARS 40.000.000','ARS 50.000.000','ARS 70.000.000','USD 5.000','USD 15.000','USD 20.000','USD 30.000'];
const sorts=['Año más reciente','Año más antiguo','Menor kilometraje','Menor precio (pesos, luego dólares)','Mayor precio (pesos, luego dólares)'];
const models=b=>getOptions('model',stock.filter(c=>!b||c.brand===b));
function opts(arr,def,val){return '<option value="">'+def+'</option>'+arr.map(o=>'<option'+(val===o?' selected':'')+'>'+o+'</option>').join('')}
function field(label,key,def,arr,value){return `<label class="field"><span>${label}</span><select name="${key}">${opts(arr,def,value)}</select>${icon('down')}</label>`}
function compactLabels(){
const narrow=matchMedia('(max-width: 380px), (min-width:801px) and (max-width:845px), (min-width:991px) and (max-width:1050px)').matches;
for(const select of $$('.finder select')){
const pair={marca:['Todas las marcas','Todas'],modelo:['Todos los modelos','Todos'],tipo:['Todos los tipos','Todos']}[select.name];
if(pair)select.options[0].textContent=pair[Number(narrow)]
}
}
window.addEventListener('resize',compactLabels);
function finder(host,params={}){
host.innerHTML=`<form class="finder" aria-label="Buscar vehículos">
${field('Marca','marca','Todas las marcas',getOptions('brand'),params.marca)}
${field('Modelo','modelo','Todos los modelos',models(params.marca),params.modelo)}
${field('Tipo de vehículo','tipo','Todos los tipos',getOptions('kind'),params.tipo)}
${field('Precio hasta','hasta','Sin límite',budgets,params.hasta)}
<button type="submit" class="btn">${icon('search')}Buscar</button></form>`;
const form=host.querySelector('form'),{marca,modelo}=form.elements;
function color(){compactLabels();[...form.querySelectorAll('select')].forEach(s=>s.toggleAttribute('data-empty',!s.value))}
color();
form.onchange=e=>{
if(e.target===marca)modelo.innerHTML=opts(models(marca.value),'Todos los modelos',modelo.value);
color()
};
form.onsubmit=e=>{
e.preventDefault();
let q=new URLSearchParams([...new FormData(form)].filter(([,v])=>v));
if(page==='vehiculos'&&$('#order').value)q.set('orden',$('#order').value);
const dest='#vehiculos'+(q.size?'?'+q:'');
if(location.hash===dest)showListing();else location.hash=dest;
}
}
let current=null,index=0,page='',lastHash='';
function empty(h,p,button='Ver todos los vehículos',extra=''){return `<div class="empty"><h2>${h}</h2><p>${p}</p>${extra}<a class="btn" href="#vehiculos">${button}</a></div>`}
const filterNames={marca:'Marca',modelo:'Modelo',tipo:'Tipo',hasta:'Precio hasta'};
function withoutParam(key){
const q=new URLSearchParams(location.hash.split('?')[1]);q.delete(key);
if(key==='marca')q.delete('modelo');
return '#vehiculos'+(q.size?'?'+q:'');
}
function plural(n,one,many){return n+' '+(n===1?one:many)}
function showListing(){
const p=Object.fromEntries(new URLSearchParams(location.hash.split('?')[1]));
const list=$('#listing');
list.innerHTML=`<h1>Catálogo de vehículos</h1><div id="refine"></div>
<div class="row"><h2 id="total" aria-live="polite"></h2><a href="#vehiculos" id="clear" class="textlink">Limpiar filtros</a>
<label class="sort"><select aria-label="Ordenar por" id="order">${opts(sorts,'Orden destacado',p.orden)}</select>${icon('down')}</label></div>
<p id="scope" class="scope" hidden></p><div id="results"></div>`;
finder($('#refine'),p);
const f=Object.fromEntries(new FormData($('#refine form')));
const [currency,ceiling]=f.hasta.split(' ');
const base=stock.filter(c=>(!f.marca||c.brand===f.marca)&&(!f.modelo||c.model===f.modelo)&&(!f.tipo||c.kind===f.tipo));
const cars=base.filter(c=>!currency||(currency===c.currency&&c.price<=Number(ceiling.replaceAll('.',''))));
const order=$('#order'),n=order.selectedIndex;
if(n===1||n===2)cars.sort((a,b)=>(a.year-b.year)*(n===1?-1:1));
if(n===3)cars.sort((a,b)=>(a.km||Infinity)-(b.km||Infinity));
if(n>3)cars.sort((a,b)=>((a.currency||'Z').localeCompare(b.currency||'Z'))||((a.price-b.price)*(n===4?1:-1)));
$('#total').textContent=plural(cars.length,'vehículo','vehículos');
$('#clear').hidden=!Object.values(f).some(Boolean)&&!n;
/* Aviso cuando el tope de precio deja afuera otra moneda o precios a confirmar */
if(currency){
const other=base.filter(c=>c.currency&&c.currency!==currency).length;
const unknown=base.filter(c=>!c.price).length;
const out=[other&&plural(other,'vehículo en '+(currency==='USD'?'pesos':'dólares'),'vehículos en '+(currency==='USD'?'pesos':'dólares')),unknown&&plural(unknown,'con precio a confirmar','con precio a confirmar')].filter(Boolean);
if(out.length){
$('#scope').hidden=false;
$('#scope').innerHTML=`Mostrando solo precios en ${currency==='USD'?'dólares':'pesos'} hasta ${f.hasta}. Quedan fuera ${out.join(' y ')}. <a class="textlink" href="${withoutParam('hasta')}">Ver sin tope de precio</a>`;
}
}
const active=Object.entries(f).filter(([,v])=>v);
const chips=active.length?'<div class="chips" aria-label="Filtros activos">'+active.map(([k,v])=>`<a class="chip" href="${withoutParam(k)}" aria-label="Quitar filtro ${filterNames[k]}: ${v}">${filterNames[k]}: ${v}${icon('x')}</a>`).join('')+'</div>':'';
$('#results').innerHTML=cars.length?'<div class="grid">'+cars.map(card).join('')+'</div>':empty('Sin coincidencias','Ningún vehículo cumple todos estos filtros a la vez. Quitá alguno para ver más opciones.','Ver todos los vehículos',chips);
order.onchange=()=>{
const q=new URLSearchParams(location.hash.split('?')[1]);
if(order.value)q.set('orden',order.value);else q.delete('orden');
history.replaceState(history.state,'','#vehiculos'+(q.size?'?'+q:''));
showListing();$('#order').focus({preventScroll:true})
};
}
function detail(c){
current=c;index=0;
const bar=$('#buybar');
if(!c){$('#vehicle').innerHTML=empty('Publicación no encontrada','Podés buscar otra unidad en el catálogo.');bar.hidden=true;return}
const facts=[['Año',c.year],['Kilometraje',c.km?km(c):'A confirmar'],['Transmisión',c.trans],['Combustible',c.fuel],['Color',c.color],['Tracción',c.traction],['Plazas',c.seats],['Puertas',c.doors]];
$('#vehicle').innerHTML=`<a href="#vehiculos" id="back" class="back">${icon('prev')}${history.state?.from==='inicio'?'Volver a destacados':'Volver al catálogo'}</a>
<div class="detail">
<div class="album"><div class="mainphoto">
<button aria-label="Ampliar foto" id="zoom"><img src="${photo(c,0)}" alt="${title(c)}"><span class="expand">${icon('expand')}</span></button>
<button class="circle left" data-move="-1" aria-label="Foto anterior">${icon('prev')}</button><button class="circle right" data-move="1" aria-label="Siguiente foto">${icon('next')}</button>
<span class="photo-count" role="status"></span></div>
<div class="thumbs">${Array.from({length:c.n},(_,i)=>`<button data-photo="${i}" aria-label="Foto ${i+1} de ${c.n}"><img src="${photo(c,i).replace(/autos\/([^/]+)$/,'mini/$1')}" loading="lazy" alt=""></button>`).join('')}</div></div>
<div class="info"><div class="over">${c.kind} · ${c.year}</div>
<h1>${nameOf(c)}</h1><p class="sub">${c.version}</p>
<strong class="amount">${price(c)}</strong>
<p class="note">${c.price?'Precio de referencia. Confirmá la disponibilidad antes de venir a la agencia.':'Consultá el precio y la disponibilidad con la agencia.'}</p>
<dl>${facts.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
<button class="btn" data-wa="${c.id}">${icon('wa')}Consultar por WhatsApp</button>
<div class="deal">
<button class="btn outline" data-wa="trade:${c.id}">${icon('car')}Entregar mi usado</button>
<button class="btn outline" data-wa="finance:${c.id}">${icon('money')}Consultar financiación</button>
</div>
<button id="share" class="textlink sharelink">${icon('share')}Compartir esta ficha</button>
<p class="extra">${c.notes}</p></div></div>`;
$('#back').onclick=e=>{if(history.state?.from){e.preventDefault();history.back()}};
$('#zoom').onclick=()=>{$('#photoTitle').textContent=title(c);$('#lightbox').showModal();display(index)};
$('#share').onclick=()=>{
const link=(location.protocol==='file:'?'https://'+ORIGIN_HOST+'/':location.origin+location.pathname)+'#ficha/'+c.id;
$('#sharetitle').textContent='Compartir '+title(c);$('#sharing input').value=link;$('#sharing [role=status]').textContent='';
$('#sendlink').href='https://wa.me/?text='+encodeURIComponent(title(c)+' · '+price(c)+' · Automotores Bastias '+link);$('#sharing').showModal()
};
/* Barra fija de consulta, visible solo en pantallas angostas (ver CSS) */
bar.innerHTML=`<div><strong>${price(c)}</strong><span>${nameOf(c)} ${c.year}</span></div><button class="btn" data-wa="${c.id}">${icon('wa')}Consultar</button>`;
bar.hidden=false;
display(0);
}
const tourImages=$$('[data-tour] img').map(img=>({src:img.src,alt:img.alt}));
tourImages.push(
{src:ASSET+'autos/chevrolet-chevy-coupe-serie-2-1974-0.webp',alt:'Chevy clásica en el salón de Automotores Bastias'},
{src:ASSET+'autos/beta-rr-125-2t-2018-0.webp',alt:'Motos y autos en exposición'},
{src:ASSET+'img/competicion.jpg',alt:'Auto de competición de la agencia en el salón'},
{src:ASSET+'img/salon.webp',alt:'Camionetas en el salón de la agencia'},
{src:ASSET+'img/fachada.jpg',alt:'Cartel y ventanales sobre avenida Belgrano'}
);
function display(i){
if(!current && $('#lightbox').open){
index=(i+tourImages.length)%tourImages.length;
const image=tourImages[index];
$('#bigPhoto').src=image.src;$('#bigPhoto').alt=image.alt;
$('#photoTitle').textContent=image.alt;
$('.counter').textContent=(index+1)+' / '+tourImages.length;
return;
}
if(!current)return;
index=(i+current.n)%current.n;
const src=photo(current,index),alt=title(current)+' · Foto '+(index+1)+' de '+current.n;
for(const img of [$('#zoom img'),$('#bigPhoto')]){img.src=src;img.alt=alt}
$$('.counter,.photo-count').forEach(el=>el.textContent=(index+1)+' / '+current.n);
$$('[data-photo]').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===index)));
const strip=$('.thumbs'),active=strip.children[index];
strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.clientWidth)/2;
}
$('#copylink').onclick=async()=>{
let target=$('#sharing input'),result=$('#sharing [role=status]');
try{await navigator.clipboard.writeText(target.value);result.textContent='Enlace copiado.'}
catch{target.select();result.textContent='Seleccioná Copiar en tu dispositivo.'}
};
/* El mapa de Google se carga solo cuando la persona lo pide */
$('#loadmap').onclick=()=>{
$('#map').innerHTML='<iframe class="map-frame" allowfullscreen title="Automotores Bastias en Google Maps, avenida Belgrano 734, Tupungato" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Automotores+Bastias%2C+Tupungato%2C+Mendoza%2C+Argentina&amp;z=17&amp;hl=es&amp;output=embed"></iframe>';
$('#map iframe').focus();
};
let start;
document.addEventListener('touchstart',e=>{start=e.target.closest('.large,.mainphoto')?e.touches[0]:null},{passive:true});
document.addEventListener('touchend',e=>{
if(!start)return;
const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;
if(Math.abs(x)>52&&Math.abs(y)<Math.abs(x)*.6)display(index+(x<0?1:-1));start=null
},{passive:true});
function menu(on){
$('#menu').classList.toggle('open',on);const b=$('#toggle');b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');b.innerHTML=icon(on?'x':'menu');
if(on)$('#menu a').focus()
}
document.addEventListener('keydown',e=>{
if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);$('#toggle').focus()}
if((page==='ficha'||$('#lightbox').open)&&!$('#inquiry').open&&!$('#sharing').open&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.target.closest('input,select,textarea')){e.preventDefault();display(index+(e.key==='ArrowLeft'?-1:1))}
});
document.addEventListener('click',e=>{
const b=e.target.closest('button,a');
if(b?.id==='toggle')return menu(!$('#menu').classList.contains('open'));
if($('#menu').classList.contains('open'))menu(false);
if(!b)return;
const d=b.dataset;
if('close'in d)b.closest('dialog').close();
if('tour' in d){$('#lightbox').showModal();display(Number(d.tour))}
if('move'in d)display(index+Number(d.move));
if('photo'in d)display(Number(d.photo));
if('dir'in d)slide(Number(d.dir));
if('wa'in d)ask(d.wa);
if(b.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.defaultPrevented){
if(b.hash==='#principal'){e.preventDefault();$('main').focus();return}
e.preventDefault();
const to=b.hash;
if(to===location.hash){if(to==='#vehiculos')showListing();goToSection();return}
history.replaceState({...history.state,y:scrollY,focus:b.closest('.tile')?b.hash:''},'');
history.pushState(to.startsWith('#ficha/')?{from:page}:{},'',to);
route()
}
});
function goToSection(){
if(['nosotros','financiacion','opiniones','contacto'].includes(page))$('#'+page).scrollIntoView();
else scrollTo(0,0)
}
function markNav(hash){
$$('#menu a').forEach(a=>{a.removeAttribute('aria-current');if(a.hash===hash)a.setAttribute('aria-current','page')});
}
/* En la portada, el menú sigue la sección que se está mirando */
const spySections=[['#inicio','#inicio'],['.highlights','#inicio'],['#financiacion','#financiacion'],['#nosotros','#nosotros'],['#opiniones','#opiniones'],['#contacto','#contacto']];
let spyFrame=0;
function spyUpdate(){
spyFrame=0;
if($('#home').hidden)return;
const line=Math.min(innerHeight*.4,220);
let hash='#inicio';
for(const [sel,h] of spySections){const el=$(sel);if(el&&el.getBoundingClientRect().top<=line)hash=h}
if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)hash='#contacto';
markNav(hash);
}
window.addEventListener('scroll',()=>{if(!spyFrame)spyFrame=requestAnimationFrame(spyUpdate)},{passive:true});
function route(back=false){
$$('dialog[open]').forEach(dialog=>dialog.close());
const [section,id]=location.hash.slice(1).split('?')[0].split('/');
page=section||'inicio';
const isList=page==='vehiculos',isDetail=page==='ficha';
$('#home').hidden=isList||isDetail;$('#listing').hidden=!isList;$('#vehicle').hidden=!isDetail;
if(!isList)$('#listing').innerHTML='';
if(!isDetail){$('#vehicle').innerHTML='';current=null;$('#buybar').hidden=true}
if(page==='vehiculos')showListing();else if(isDetail)detail(find(id));
document.body.classList.toggle('with-buybar',!$('#buybar').hidden);
markNav('#'+(isDetail?'vehiculos':page));
document.title=(current?title(current):isList?$('#listing h1').textContent:'Automotores Bastias')+' | '+(isList||isDetail?'Automotores Bastias':'Tupungato, Mendoza');
if(lastHash!==''||location.hash)$('main').focus({preventScroll:true});
lastHash=location.hash||'#inicio';
if(back&&history.state?.y!=null){
const a=$$('.tile>a').find(a=>a.hash===history.state.focus&&a.offsetWidth);
if(a)a.focus({preventScroll:true});
scrollTo(0,history.state.y)
}else goToSection()
}
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>route(true));
route();
