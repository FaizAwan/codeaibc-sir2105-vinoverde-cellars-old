
const KEY='13-vinoverde-cellars-admin-items'; const WA='923012481127';
let cart=[]; let items=[...window.SITE_ITEMS];
try{ const saved=JSON.parse(localStorage.getItem(KEY)||'[]'); items=items.concat(saved);}catch(e){}
const $=s=>document.querySelector(s);
function money(n){return '€'+Number(n).toLocaleString('en-IE');}
function cats(){return ['All',...new Set(items.map(i=>i.cat))];}
function renderCats(){ $('#cats').innerHTML=cats().map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join('');
 document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');render();});
 const first=document.querySelector('.chip'); if(first)first.classList.add('on'); }
function current(){ const q=($('#search').value||'').toLowerCase();
 const cat=(document.querySelector('.chip.on')||{}).dataset?.cat||'All';
 let list=items.filter(i=>(cat==='All'||i.cat===cat)&&(i.name+' '+i.cat+' '+i.desc).toLowerCase().includes(q));
 const pr=$('#priceRange'); if(pr) list=list.filter(i=>i.price<=Number(pr.value));
 const s=$('#sort').value; if(s==='low')list.sort((a,b)=>a.price-b.price); if(s==='high')list.sort((a,b)=>b.price-a.price);
 if(s==='name')list.sort((a,b)=>a.name.localeCompare(b.name)); return list; }
function render(){ const list=current();
 $('#grid').innerHTML=list.length?list.map(i=>`<article class="card reveal"><button class="wish heart" aria-label="Wishlist" onclick="toggleWish('${i.name.replace(/'/g,"\\'")}',this)">${wishlist().includes(i.name)?'♥':'♡'}</button><div class="art" onclick="quickView('${i.name.replace(/'/g,"\\'")}')">${i.emoji||'✦'}</div>
 <span class="tag">${i.cat}</span><h3>${i.name}</h3><p>${i.desc}</p>
 <div class="row"><strong>${i.price===0?'Free':money(i.price)}</strong>
 <button onclick="addToCart('${i.name.replace(/'/g,"\\'")}',${i.price})">${window.SITE_MODE==='booking'?'Book':'Add to cart'}</button></div></article>`).join('')
 :'<p class="empty">No results. Try another search.</p>';
 $('#count').textContent=list.length+' items'; }
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); requestAnimationFrame(()=>t.classList.add('show')); setTimeout(()=>{t.classList.remove('show'); setTimeout(()=>t.remove(),300);},2400); }
function addToCart(name,price){ const f=cart.find(c=>c.name===name); if(f)f.qty++; else cart.push({name,price,qty:1}); renderCart(); toast(name+' added'); }
const WKEY='13-vinoverde-cellars-wishlist';
function wishlist(){ try{return JSON.parse(localStorage.getItem(WKEY)||'[]');}catch(e){return[];} }
function toggleWish(name,btn){ let w=wishlist(); const on=w.includes(name);
 w=on?w.filter(x=>x!==name):[...w,name]; localStorage.setItem(WKEY,JSON.stringify(w));
 if(btn){btn.textContent=w.includes(name)?'♥':'♡'; btn.classList.toggle('on',w.includes(name));}
 toast(on?'Removed from wishlist':'Saved to wishlist'); }
function quickView(name){ const i=items.find(x=>x.name===name); if(!i)return;
 $('#qvBody').innerHTML=`<div class="art">${i.emoji||'✦'}</div><span class="tag">${i.cat}</span><h3>${i.name}</h3><p>${i.desc}</p><p><strong>${i.price===0?'Free':money(i.price)}</strong></p><div class="row"><button onclick="addToCart('${i.name.replace(/'/g,"\\'")}',${i.price})">${window.SITE_MODE==='booking'?'Book now':'Add to cart'}</button><button class="wish" onclick="toggleWish('${i.name.replace(/'/g,"\\'")}',this)">${wishlist().includes(i.name)?'♥':'♡'}</button></div>`;
 $('#qv').classList.add('open'); }
function renderCart(){ const n=cart.reduce((a,c)=>a+c.qty,0), total=cart.reduce((a,c)=>a+c.qty*c.price,0);
 $('#cartBtn').textContent=`Cart (${n}) · ${money(total)}`;
 $('#cartItems').innerHTML=cart.length?cart.map((c,i)=>`<div class="row"><span>${c.name} × ${c.qty}</span><span>${money(c.price*c.qty)} <button onclick="removeItem(${i})">×</button></span></div>`).join(''):'<p>Your cart is empty.</p>';
 $('#cartTotal').textContent='Total: '+money(total); }
function removeItem(i){cart.splice(i,1);renderCart();}
function checkout(){ if(!cart.length){alert('Cart is empty');return;}
 const lines=cart.map(c=>`• ${c.name} × ${c.qty} = ${money(c.price*c.qty)}`);
 const total=cart.reduce((a,c)=>a+c.qty*c.price,0);
 const msg=`Hello VinoVerde Cellars, I would like to order/book:\n${lines.join('\n')}\nTotal: ${money(total)}\nName: \nAddress/Date: `;
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank'); }
document.addEventListener('DOMContentLoaded',()=>{ renderCats(); render(); renderCart();
 $('#search').addEventListener('input',render); $('#sort').addEventListener('change',render);
 $('#cartBtn').onclick=()=>$('#drawer').classList.toggle('open');
 $('#checkout').onclick=checkout;
 // Featured slider: auto-play, arrows, dots, swipe
 const slides=items.slice(0,4); let cur=0, timer;
 $('#slides').innerHTML=slides.map((i,n)=>`<div class="slide${n===0?' on':''}"><div class="slideArt">${i.emoji||'✦'}</div><div><span class="tag">Featured · ${i.cat}</span><h2>${i.name}</h2><p>${i.desc}</p><strong>${i.price===0?'Free':money(i.price)}</strong> <button onclick="quickView('${i.name.replace(/'/g,"\\'")}')">Quick view</button></div></div>`).join('');
 $('#dots').innerHTML=slides.map((_,n)=>`<button class="dot${n===0?' on':''}" aria-label="Slide ${n+1}"></button>`).join('');
 function go(n){ cur=(n+slides.length)%slides.length;
   document.querySelectorAll('.slide').forEach((el,k)=>el.classList.toggle('on',k===cur));
   document.querySelectorAll('.dot').forEach((el,k)=>el.classList.toggle('on',k===cur)); }
 function auto(){ clearInterval(timer); timer=setInterval(()=>go(cur+1),3500); }
 $('#prev').onclick=()=>{go(cur-1);auto();}; $('#next').onclick=()=>{go(cur+1);auto();};
 document.querySelectorAll('.dot').forEach((d,n)=>d.onclick=()=>{go(n);auto();});
 let tx=null; const sl=$('#slider');
 sl.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
 sl.addEventListener('touchend',e=>{ if(tx===null)return; const dx=e.changedTouches[0].clientX-tx;
   if(Math.abs(dx)>40) go(cur+(dx<0?1:-1)); tx=null; auto(); },{passive:true});
 sl.addEventListener('mouseenter',()=>clearInterval(timer)); sl.addEventListener('mouseleave',auto); auto();
 // Reveal on scroll
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.12});
 document.querySelectorAll('.reveal,.hero').forEach(el=>io.observe(el));
 const mo=new MutationObserver(()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el)));
 mo.observe($('#grid'),{childList:true});
 // Countdown deal (if present)
 const cd=$('#countdown'); if(cd){ const end=Date.now()+1000*60*60*26;
   setInterval(()=>{ let d=Math.max(0,end-Date.now()); const h=Math.floor(d/3.6e6),m=Math.floor(d%3.6e6/6e4),sec=Math.floor(d%6e4/1e3);
     cd.textContent=`Deal ends in ${h}h ${String(m).padStart(2,'0')}m ${String(sec).padStart(2,'0')}s`; },1000); }
 // Testimonial slider (if present)
 const ts=document.querySelectorAll('.testi'); if(ts.length){ let ti=0;
   setInterval(()=>{ ts[ti].classList.remove('on'); ti=(ti+1)%ts.length; ts[ti].classList.add('on'); },4200); }
 const pr=$('#priceRange'); if(pr){ const lab=$('#priceLabel');
   const upd=()=>{lab.textContent='Max €'+Number(pr.value).toLocaleString('en-IE'); render();};
   pr.addEventListener('input',upd); lab.textContent='Max €'+Number(pr.value).toLocaleString('en-IE'); }
 $('#qvClose').onclick=()=>$('#qv').classList.remove('open');
 $('#qv').addEventListener('click',e=>{if(e.target.id==='qv')e.target.classList.remove('open');});
 $('#adminForm').addEventListener('submit',e=>{e.preventDefault();
  const item={name:$('#aName').value.trim(),cat:$('#aCat').value.trim()||'New',price:Number($('#aPrice').value||0),desc:$('#aDesc').value.trim(),emoji:'✦'};
  if(!item.name)return; items.push(item);
  let saved=[]; try{saved=JSON.parse(localStorage.getItem(KEY)||'[]');}catch(err){}
  saved.push(item); localStorage.setItem(KEY,JSON.stringify(saved));
  e.target.reset(); renderCats(); render(); toast('Item added (saved in this browser)');});
});
