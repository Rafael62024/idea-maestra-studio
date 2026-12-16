// Cambia el número de "price" en la fila de cada maqueta. Precios desde, en soles.
const topics=['Cuerpo humano y salud','Tierra y espacio','Seres vivos y ecosistemas','Historia y geografía del Perú','Casa, comunidad y transporte','Ambiente, energía y tecnología'];
const models=[
{"id":"MAQ-001","name":"Sistema solar","price":65,"group":1,"image":"assets/maq-001-sistema-solar.jpg","description":"Los planetas y sus órbitas alrededor del Sol."},
{"id":"MAQ-002","name":"Ciclo del agua","price":55,"group":1,"image":"assets/maq-002-ciclo-del-agua.jpg","description":"Del mar a las nubes y de la lluvia a los ríos."},
{"id":"MAQ-004","name":"Ecosistemas","price":70,"group":2,"image":"assets/maq-004-ecosistemas.jpg","description":"Relación entre los seres vivos y su entorno."},
{"id":"MAQ-007","name":"Sistema digestivo","price":65,"group":0,"image":"assets/maq-007-sistema-digestivo.jpg","description":"El recorrido de los alimentos por el cuerpo."},
{"id":"MAQ-008","name":"Sistema respiratorio","price":60,"group":0,"image":"assets/maq-008-sistema-respiratorio.jpg","description":"El camino del aire hasta los pulmones."},
{"id":"MAQ-009","name":"Sistema circulatorio","price":75,"group":0,"image":"assets/maq-009-sistema-circulatorio.jpg","description":"El corazón y el recorrido de la sangre."},
{"id":"MAQ-010","name":"Partes de la planta","price":40,"group":2,"image":"assets/maq-010-partes-de-la-planta.jpg","description":"Raíz, tallo, hojas y flor con sus funciones."},
{"id":"MAQ-011","name":"Regiones del Perú","price":85,"group":3,"image":"assets/maq-011-regiones-del-peru.jpg","description":"Paisajes de la costa, la sierra y la selva."},
{"id":"MAQ-012","name":"Machu Picchu","price":120,"group":3,"image":"assets/maq-012-machu-picchu.jpg","description":"Andenes y construcciones de la ciudad inca."},
{"id":"MAQ-013","name":"Cultura Caral","price":95,"group":3,"image":"assets/maq-013-cultura-caral.jpg","description":"Pirámides y plazas de la antigua ciudad de Caral."},
{"id":"MAQ-014","name":"Instituciones de la comunidad","price":100,"group":4,"image":"assets/maq-014-instituciones-de-la-comunidad.jpg","description":"Los servicios del barrio y sus edificios."},
{"id":"MAQ-017","name":"Energía eólica","price":85,"group":5,"image":"assets/maq-017-energia-eolica.jpg","description":"Cómo se aprovecha la fuerza del viento."},
{"id":"MAQ-018","name":"Contaminación ambiental","price":70,"group":5,"image":"assets/maq-018-contaminacion-ambiental.jpg","description":"Contraste entre un entorno limpio y uno contaminado."},
{"id":"MAQ-019","name":"Capas de la Tierra","price":45,"group":1,"image":"assets/maq-019-capas-de-la-tierra.jpg","description":"Un corte del planeta para identificar sus capas."},
{"id":"MAQ-020","name":"Granja de animales","price":75,"group":2,"image":"assets/maq-020-granja-de-animales.jpg","description":"Animales de granja y los espacios donde viven."},
{"id":"MAQ-024","name":"Ojo humano","price":55,"group":0,"image":"assets/maq-024-ojo-humano.jpg","description":"Las partes del ojo y su papel en la visión."},
{"id":"MAQ-025","name":"Higiene dental","price":45,"group":0,"image":"assets/maq-025-higiene-dental.jpg","description":"Dientes y encías para explicar el cepillado."},
{"id":"MAQ-026","name":"Casa por ambientes","price":80,"group":4,"image":"assets/maq-026-casa-por-ambientes.jpg","description":"Distribución de las habitaciones de una vivienda."},
{"id":"MAQ-027","name":"Campo y ciudad","price":85,"group":4,"image":"assets/maq-027-campo-y-ciudad.jpg","description":"Diferencias entre espacios rurales y urbanos."},
{"id":"MAQ-028","name":"Medios de transporte","price":65,"group":4,"image":"assets/maq-028-medios-de-transporte.jpg","description":"Viajes por tierra, agua y aire."},
{"id":"MAQ-037","name":"Sistema nervioso","price":65,"group":0,"image":"assets/maq-037-sistema-nervioso.jpg","description":"El cerebro, la médula espinal y los nervios."},
{"id":"MAQ-038","name":"Oído humano","price":60,"group":0,"image":"assets/maq-038-oido-humano.jpg","description":"El recorrido del sonido por el oído."},
{"id":"MAQ-040","name":"Puente hidráulico","price":95,"group":5,"image":"assets/maq-040-puente-hidraulico.jpg","description":"Principio hidráulico aplicado a un puente levadizo."}
].map(p=>({...p,category:'Maquetas',emoji:'✂',color:'#f8ebcf'}));
let topic=null;
const products = [
  ...models,
  {id:"lapbook",name:"Lapbook interactivo",category:"Proyectos",price:30,emoji:"📖",color:"#f6d8c7",description:"Solapas y recursos para explicar un tema con claridad.",tag:"Personalizable"},
  {id:"triptico",name:"Tríptico escolar",category:"Proyectos",price:15,emoji:"📋",color:"#f7e4a9",description:"Diseño colorido, ordenado y listo para presentar.",tag:"Desde"},
  {id:"ruleta",name:"Ruleta de aprendizaje",category:"Material didáctico",price:22,emoji:"🎡",color:"#f7c8c4",description:"Un recurso entretenido para repasar y jugar.",tag:"Aprender jugando"},
  {id:"llavero",name:"Llavero con tabla",category:"Material didáctico",price:3,emoji:"🔑",color:"#d3e8ef",description:"Un recordatorio práctico para llevar a todas partes.",tag:"Desde"},
  {id:"stickers",name:"Stickers personalizados",category:"Detalles",price:8,emoji:"🌈",color:"#eddbf0",description:"Diseñados para tu salón, evento o emprendimiento.",tag:"Set desde"},
  {id:"kit-fiesta",name:"Kit de detalles escolares",category:"Detalles",price:25,emoji:"🎁",color:"#ffe2ad",description:"Un detalle alegre para fechas y celebraciones.",tag:"A pedido"}
];
const cfg = window.STORE_CONFIG || {name:"Idea Maestra Studio",whatsapp:"51900000000",currency:"S/",currencyLocale:"es-PE"};
const cart = new Map();
let activeFilter = "Todos";
let searchTerm = "";
let toastTimer;
const $ = (sel,root=document)=>root.querySelector(sel);
const $$ = (sel,root=document)=>[...root.querySelectorAll(sel)];
const money = n => `${cfg.currency} ${Number(n).toFixed(2)}`;
function modelCard(p){
 const url=whatsappUrl(`Hola, Indira. Quisiera cotizar la maqueta ${p.name} (${p.id}), desde ${money(p.price)}. ¿Qué tamaños y fechas de entrega tienen disponibles?`);
 return `<article class="product-card">
 <a href="${p.image}" target="_blank" rel="noopener" aria-label="Ampliar foto de ${p.name}"><img loading="lazy" decoding="async" style="width:100%;height:230px;object-fit:contain;background:#faf7f0;display:block" src="${p.image}" alt="${p.name}"></a>
 <div class="product-content"><span class="product-category">${p.id} · Foto referencial</span>
 <h3>${p.name}</h3><p class="product-description">${p.description}</p>
 <div class="product-meta"><span class="price">Desde ${money(p.price)}</span></div>
 <a href="${url}" target="_blank" rel="noopener" style="display:block;text-align:center;padding:12px;background:#176744;color:white;border-radius:24px;margin-bottom:8px;font-weight:700">Cotizar por WhatsApp ↗</a>
 <button class="add-button" data-add="${p.id}">Agregar al pedido ＋</button></div></article>`;
}
function showTopics(){
 let panel=$('#topics');
 if(!panel){
  panel=document.createElement('div');
  panel.id='topics';
  $('#product-grid').before(panel);
  panel.onclick=e=>{
   const b=e.target.closest('[data-topic]');
   if(!b)return;
   topic=b.dataset.topic===''?null:Number(b.dataset.topic);
   renderProducts();
   panel.scrollIntoView({block:'center'});
  };
 }
 panel.hidden=activeFilter!=='Maquetas';
 if(panel.hidden)return;
 panel.innerHTML=`<div style="margin:12px 0 24px"><button class="filter-chip-topic" style="cursor:pointer;padding:9px 15px;border-radius:24px;background:#284036;color:white" data-topic="">Todos los temas</button>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,45%),1fr));gap:12px;margin-top:12px">${topics.map((name,i)=>{
 const items=models.filter(p=>p.group===i);
 return `<button data-topic="${i}" aria-pressed="${topic===i}" style="cursor:pointer;overflow:hidden;background:#fffaf2;color:#243e33;border-radius:15px;border:2px solid ${topic===i?'#246450':'#eee4d6'};padding:0 0 12px;font:inherit;font-size:14px"><img alt="" src="${items[0].image}" style="display:block;width:100%;height:105px;object-fit:cover;margin-bottom:8px"><strong>${name}</strong><br><small>${items.length} modelos</small></button>`;
 }).join('')}</div></div>`;
}
function filteredProducts(){return products.filter(p=>(activeFilter==="Todos"||p.category===activeFilter)&&(topic===null||p.group===topic)&&`${p.id} ${topics[p.group]||''} ${p.name} ${p.category} ${p.description}`.toLowerCase().includes(searchTerm.toLowerCase()))}
function renderProducts(){showTopics();const list=filteredProducts();$('#product-grid').innerHTML=list.map(p=>p.image?modelCard(p):`<article class="product-card"><div class="product-art" style="background:${p.color}"><span class="product-tag">${p.tag}</span><span class="product-emoji" aria-hidden="true">${p.emoji}</span></div><div class="product-content"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-description">${p.description}</p><div class="product-meta"><span class="price">${money(p.price)} <small>ref.</small></span><span class="rating" aria-label="Diseño personalizado">✦ ✦ ✦</span></div><button class="add-button" data-add="${p.id}">Agregar al pedido <span>＋</span></button></div></article>`).join('');$('#empty-state').hidden=list.length!==0;$('#results-count').textContent=`${list.length} ${list.length===1?'idea':'ideas'}`}
function cartQuantity(){return [...cart.values()].reduce((sum,item)=>sum+item.qty,0)}
function renderCart(){const items=[...cart.values()];$('#cart-count').textContent=cartQuantity();$('#cart-empty').hidden=items.length>0;$('#cart-items').innerHTML=items.map(({product:p,qty})=>`<div class="cart-line"><div class="cart-line-art" style="background:${p.color}">${p.emoji}</div><div><h3>${p.name}</h3><small>${money(p.price)} · precio referencial</small><div class="qty-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Quitar uno">−</button><span>${qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Agregar uno">+</button></div></div><span class="line-price">${money(p.price*qty)}</span></div>`).join('');const total=items.reduce((sum,item)=>sum+item.product.price*item.qty,0);$('#cart-total').textContent=money(total);$('#checkout-button').disabled=items.length===0}
function showToast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function openCart(){ $('#cart-drawer').classList.add('open');$('#drawer-backdrop').classList.add('open');$('#cart-drawer').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#cart-close').focus() }
function closeCart(){ $('#cart-drawer').classList.remove('open');$('#drawer-backdrop').classList.remove('open');$('#cart-drawer').setAttribute('aria-hidden','true');document.body.style.overflow='';$('#cart-open').focus() }
function addToCart(id){const p=products.find(p=>p.id===id);if(!p)return;const old=cart.get(id);cart.set(id,{product:p,qty:(old?.qty||0)+1});renderCart();showToast(`${p.name} se agregó a tu pedido`)}
function whatsappUrl(message){const phone=(cfg.whatsapp||'').replace(/\D/g,'');return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
function checkout(){const lines=[...cart.values()].map(({product:p,qty})=>`• ${p.name} x${qty} — ${money(p.price*qty)}`);if(!lines.length)return;const total=[...cart.values()].reduce((s,i)=>s+i.product.price*i.qty,0);const msg=`¡Hola, ${cfg.name}! Quisiera consultar por este pedido:\n\n${lines.join('\n')}\n\nTotal referencial: ${money(total)}\n\n¿Me ayudan a confirmar detalles, disponibilidad y entrega?`;window.open(whatsappUrl(msg),'_blank','noopener,noreferrer')}
function contactSubmit(e){e.preventDefault();const data=new FormData(e.currentTarget);const name=data.get('name').trim();const interest=data.get('interest');const message=data.get('message').trim();const text=`¡Hola, ${cfg.name}! Soy ${name}. Me interesa: ${interest}.\n\n${message}\n\n¿Podrían ayudarme con una cotización?`;window.open(whatsappUrl(text),'_blank','noopener,noreferrer')}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){addToCart(add.dataset.add);return}const qty=e.target.closest('[data-qty]');if(qty){const item=cart.get(qty.dataset.qty);if(item){item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart.delete(qty.dataset.qty);renderCart()}return}const filter=e.target.closest('.filter-chip');if(filter){topic=null;activeFilter=filter.dataset.filter;$$('.filter-chip').forEach(b=>b.classList.toggle('active',b===filter));renderProducts();return}const link=e.target.closest('[data-filter-link]');if(link){topic=null;activeFilter=link.dataset.filterLink;$$('.filter-chip').forEach(b=>b.classList.toggle('active',b.dataset.filter===activeFilter));renderProducts()}});
$('#search-input').addEventListener('input',e=>{searchTerm=e.target.value.trim();renderProducts()});
$('#cart-open').addEventListener('click',openCart);$('#cart-close').addEventListener('click',closeCart);$('#drawer-backdrop').addEventListener('click',closeCart);$('#checkout-button').addEventListener('click',checkout);$('#contact-form').addEventListener('submit',contactSubmit);
$('#menu-toggle').addEventListener('click',()=>{const nav=$('#main-nav'),open=nav.classList.toggle('open');$('#menu-toggle').setAttribute('aria-expanded',String(open));$('#menu-toggle').setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});
$('#main-nav').addEventListener('click',e=>{if(e.target.closest('a')){$('#main-nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#cart-drawer').classList.contains('open'))closeCart()});
$('#year').textContent=new Date().getFullYear();$('#contact-phone').textContent=cfg.whatsapp&&cfg.whatsapp!=='51900000000'?`+${cfg.whatsapp}`:'Escríbenos para coordinar';
renderProducts();renderCart();

