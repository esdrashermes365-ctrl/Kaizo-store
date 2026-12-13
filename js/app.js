const WA = '8618671640647';
const PRODUCTS = [
  { id:'casque-audio', name:'Casque audio', cat:'Audio', mode:'stock', price:14000, img:'img/casque-audio', w:736, h:1104, pos:'50% 55%',
    desc:'Son ample et coussinets confortables : le casque du quotidien, à la maison comme en déplacement.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Blanc',c:'#f2f2f2'}]}] },
  { id:'coque-telephone', name:'Coque de téléphone', cat:'Accessoires', mode:'stock', price:3000, img:'img/coque-telephone', w:736, h:736, pos:'50% 50%',
    desc:'Coque en silicone doux au toucher mat, ajustée au millimètre pour protéger ton téléphone sans l\'alourdir.',
    opts:[{name:'Modèle',type:'text',values:[{v:'iPhone 13'},{v:'iPhone 14'},{v:'Samsung S23'}]}] },
  { id:'lunettes-soleil', name:'Lunettes de soleil', cat:'Accessoires', mode:'stock', price:6000, img:'img/lunettes-soleil', w:736, h:980, pos:'50% 56%',
    desc:'Monture épaisse, verres teintés : la touche solaire qui va avec tout.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Marron',c:'#6b4226'}]}] },
  { id:'sac-bandouliere', name:'Sac bandoulière', cat:'Sacs', mode:'stock', price:9000, img:'img/sac-bandouliere', w:736, h:920, pos:'50% 45%',
    desc:'Format compact, bandoulière réglable : l\'essentiel tient dedans.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Camel',c:'#a87642'}]}] },
  { id:'baskets-urbaines', name:'Baskets urbaines', cat:'Chaussures', mode:'order', price:25000, img:'img/baskets-urbaines', w:736, h:976, pos:'50% 48%',
    desc:'Silhouette basse et semelle souple, pour arpenter la ville sans y penser.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Beige',c:'#e8e2d2'},{v:'Blanc',c:'#f5f5f5'}]},
          {name:'Taille',type:'text',values:['38','39','40','41','42','43','44','45'].map(v=>({v}))}] },
  { id:'ecouteurs-sans-fil', name:'Écouteurs sans fil', cat:'Audio', mode:'order', price:12000, img:'img/ecouteurs-sans-fil', w:736, h:1308, pos:'50% 70%',
    desc:'Écouteurs sans fil et boîtier de charge compact : le son qui te suit partout.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Blanc',c:'#f2f2f2'},{v:'Noir',c:'#111111'}]}] },
  { id:'montre-connectee', name:'Montre connectée', cat:'Accessoires', mode:'order', price:18000, img:'img/montre-connectee', w:736, h:805, pos:'50% 45%',
    desc:'Grand écran, bracelet souple : notifications, sport et autonomie au poignet.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Argent',c:'#c9c9c9'}]}] },
  { id:'sac-a-dos-extensible', name:'Sac à dos extensible', cat:'Sacs', mode:'order', price:15000, img:'img/sac-a-dos-extensible', w:735, h:725, pos:'50% 40%',
    desc:'Rabats à boucles, compartiment extensible : pour le quotidien comme pour les week-ends.',
    opts:[{name:'Couleur',type:'color',values:[{v:'Noir',c:'#111111'},{v:'Bleu',c:'#2f4b73'},{v:'Gris',c:'#4a4a4a'}]},
          {name:'Taille',type:'text',values:[{v:'Petit'},{v:'Moyen'},{v:'Grand'}]}] }
];

const ICON = {
  wa:'<svg class="ico fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15.06L2 22l5.08-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.14 15.06l-.3-.18-3.02.89.9-2.95-.2-.31A8.1 8.1 0 0 1 12.04 3.8Z"/></svg>',
  plus:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
  check:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>',
  close:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const nf = new Intl.NumberFormat('fr-FR');
const fmt = n => nf.format(n).replace(/ /g,' ') + ' FCFA';
const waURL = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = id => PRODUCTS.find(p => p.id === id);
const state = { mode:'all', cat:'', q:'' };

const photo = (p, cls='', o={}) => p.img
  ? `<img class="${cls}" src="${p.img}-736.webp" srcset="${p.img}-400.webp 400w, ${p.img}-736.webp 736w" sizes="${o.sizes||'(max-width:720px) 50vw, 25vw'}" width="${p.w}" height="${p.h}" style="object-position:${p.pos}" alt="${esc(p.name)}" loading="${o.eager?'eager':'lazy'}" decoding="async">`
  : `<div class="ph-img ${cls}" role="img" aria-label="${esc(p.name)}">${esc(p.name)}</div>`;
const colorValues = p => ((p.opts||[]).find(o => o.type==='color')||{values:[]}).values;
const defaults = p => { const o={}; (p.opts||[]).forEach(g => { o[g.name]=g.values[0].v; }); return o; };

/* ---------- Catalogue ---------- */
const picks = {};
function cardHTML(p, i) {
  const cols = colorValues(p);
  const dots = cols.map((c, k) => `<button class="dotb" type="button" data-pick="${p.id}" data-val="${esc(c.v)}" style="--c:${c.c}" aria-label="Couleur ${esc(c.v)}" aria-pressed="${k===0}"></button>`).join('');
  return `<article class="card rv" style="--i:${i%4}">
    <div class="media">
      <button class="media-hit" type="button" data-quick="${p.id}" aria-label="Voir ${esc(p.name)} en détail">${photo(p, '', {sizes:'(max-width:720px) 46vw, (max-width:1040px) 30vw, 300px'})}</button>
      <span class="badge ${p.mode}">${p.mode==='stock'?'En stock':'Sur commande'}</span>
      <button class="add" type="button" data-add="${p.id}" aria-label="Ajouter ${esc(p.name)} au panier" title="Ajouter au panier">${ICON.plus}</button>
    </div>
    <div class="meta">
      <div class="meta-row"><h3>${esc(p.name)}</h3><span class="price">${fmt(p.price)}</span></div>
      <div class="meta-row sub"><span class="cat">${esc(p.cat)}${cols.length?` · <span data-pickname>${esc(cols[0].v)}</span>`:''}</span><span class="dots">${dots}</span></div>
    </div>
  </article>`;
}
function sectionHTML(kind, list) {
  const stock = kind==='stock';
  return `<section class="cat-section" id="${kind}" aria-labelledby="${kind}-h"><div class="wrap">
    <header class="sec-head rv">
      <div>
        <p class="kicker"><span class="dot ${stock?'':'order'}"></span>${stock?'En stock':'Sur commande'}</p>
        <h2 class="t" id="${kind}-h">${stock?'Disponible tout de suite':'Commandé en Chine pour toi'}</h2>
        <p class="sub">${stock?'Déjà au Bénin : on confirme sur WhatsApp et on organise la livraison rapidement.':'On passe la commande auprès du fournisseur dès ta confirmation, puis on te livre au Bénin.'}</p>
      </div>
      <span class="count">${list.length} produit${list.length>1?'s':''}</span>
    </header>
    <div class="grid">${list.map((p, i) => cardHTML(p, i)).join('')}</div>
  </div></section>`;
}
const emptyHTML = () => `<section class="cat-section"><div class="wrap"><div class="empty">
  <b>Aucun produit ne correspond</b>
  <p>Essaie une autre catégorie, un autre mot, ou remets tous les filtres à zéro.</p>
  <button class="btn btn-primary" type="button" data-reset>Voir toute la boutique</button>
</div></div></section>`;

function renderCatalogue() {
  const q = norm(state.q.trim());
  const list = PRODUCTS.filter(p => (!state.cat || p.cat===state.cat) && (!q || norm(`${p.name} ${p.cat} ${p.desc}`).includes(q)));
  const stock = list.filter(p => p.mode==='stock'), order = list.filter(p => p.mode==='order');
  const parts = [];
  if (state.mode!=='order' && stock.length) parts.push(sectionHTML('stock', stock));
  if (state.mode!=='stock' && order.length) parts.push(sectionHTML('order', order));
  $('#results').innerHTML = parts.length ? parts.join('') : emptyHTML();
  observeRv($('#results'));
  $$('.chip').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.cat||'')===state.cat)));
  $$('.seg [data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode===state.mode)));
  $('[data-clear]').hidden = !state.q;
  $$('.nav-links [data-mode-link]').forEach(a => {
    const m = a.dataset.modeLink;
    (state.mode==='all' ? m==='all' : m===state.mode) ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current');
  });
}
/* ---------- Panier (conservé entre les visites) ---------- */
let cart = [], seq = 0;
const KEY = 'kaizo-cart-v1';
function saveCart() { try { localStorage.setItem(KEY, JSON.stringify(cart.map(l => ({id:l.p.id, opts:l.opts, qty:l.qty})))); } catch(e){} }
function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    cart = raw.map(r => { const p = byId(r.id); return p ? {uid:++seq, p, opts:r.opts||defaults(p), sig:JSON.stringify(r.opts||defaults(p)), qty:Math.max(1,+r.qty||1)} : null; }).filter(Boolean);
  } catch(e){ cart = []; }
}
const cartCount = () => cart.reduce((s,l) => s+l.qty, 0);
const cartTotal = () => cart.reduce((s,l) => s+l.p.price*l.qty, 0);
function addToCart(p, opts=defaults(p), qty=1) {
  const sig = JSON.stringify(opts);
  const line = cart.find(l => l.p.id===p.id && l.sig===sig);
  if (line) line.qty += qty; else cart.push({uid:++seq, p, opts, sig, qty});
  renderCart();
  $$('.cart-count').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  toast(`${p.name} ajouté au panier`);
}
function renderCart() {
  saveCart();
  $$('.cart-count').forEach(el => { el.textContent = cartCount(); });
  const box = $('#cartItems');
  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty"><b>Ton panier est vide</b><p>Parcours la boutique et ajoute ce qui te plaît. On confirme ensuite tout sur WhatsApp.</p><button class="btn btn-ghost" type="button" data-scroll="catalogue">Voir la boutique</button></div>`;
  } else {
    box.innerHTML = cart.map(l => {
      const o = Object.values(l.opts).filter(Boolean).join(' · ');
      return `<div class="ci"><div class="ci-img">${l.p.img?`<img src="${l.p.img}-400.webp" alt="" width="72" height="84" loading="lazy">`:''}</div><div class="ci-b">
        <div class="ci-t"><b>${esc(l.p.name)}</b><span>${fmt(l.p.price*l.qty)}</span></div>
        ${o?`<p class="ci-o">${esc(o)}</p>`:''}
        <div class="ci-a">
          <div class="stepper" role="group" aria-label="Quantité pour ${esc(l.p.name)}">
            <button type="button" data-dec="${l.uid}" aria-label="Diminuer la quantité">${ICON.minus}</button><span>${l.qty}</span><button type="button" data-inc="${l.uid}" aria-label="Augmenter la quantité">${ICON.plus}</button>
          </div>
          <button class="ci-rm" type="button" data-del="${l.uid}">Retirer</button>
        </div></div></div>`;
    }).join('');
  }
  $('#cartTotal').textContent = fmt(cartTotal());
  $('#waCart').disabled = !cart.length;
  syncBar(); renderBubble();
}
function cartMessage() {
  const lines = cart.map(l => { const o = Object.values(l.opts).filter(Boolean).join(', '); return `• ${l.qty} × ${l.p.name}${o?` (${o})`:''} : ${fmt(l.p.price*l.qty)}`; });
  return `Bonjour Kaizo Store, je souhaite commander :\n${lines.join('\n')}\n\nTotal : ${fmt(cartTotal())}\nMerci de me confirmer la disponibilité et la livraison.`;
}
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.innerHTML = `${ICON.check}<span>${esc(msg)}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---------- Calques ---------- */
let activeLayer = null, lastFocus = null, modalProduct = null, modalSel = {};
const layerEl = n => n==='cart' ? $('#drawer') : n==='modal' ? $('#modal') : $('#mmenu');
function lock(on) { document.documentElement.classList.toggle('locked', on); document.body.classList.toggle('locked', on); }
function openLayer(name, keep=false) {
  if (activeLayer && activeLayer!==name) closeLayer(false);
  if (!keep) lastFocus = document.activeElement;
  activeLayer = name; lock(true); syncBar();
  const el = layerEl(name);
  el.inert = false; el.classList.add('open');
  if (name!=='menu') $('#scrim').classList.add('open');
  if (name==='menu') $('.menu-btn').setAttribute('aria-expanded','true');
  setTimeout(() => el.querySelector('[data-close]')?.focus({preventScroll:true}), 80);
}
function closeLayer(restore=true) {
  if (!activeLayer) return;
  activeLayer = null; lock(false); syncBar();
  $('#scrim').classList.remove('open');
  ['#drawer','#modal','#mmenu'].forEach(s => { const e=$(s); e.classList.remove('open'); e.inert = true; });
  $('.menu-btn').setAttribute('aria-expanded','false');
  if (location.hash.startsWith('#produit=')) history.replaceState(null,'',location.pathname+location.search);
  if (restore && lastFocus && lastFocus.isConnected) lastFocus.focus({preventScroll:true});
}
function go(id) {
  const el = document.getElementById(id); if (!el) return;
  closeLayer(false);
  el.scrollIntoView({behavior: reduced?'auto':'smooth', block:'start'});
}

/* ---------- Fiche produit (lien partageable) ---------- */
function productURL(p) { return location.href.split('#')[0] + '#produit=' + p.id; }
function modalHTML(p) {
  const groups = (p.opts||[]).map(g => `<div class="m-opt"><p class="m-opt-label">${esc(g.name)}</p><div class="m-opt-vals">${g.values.map(v =>
    `<button type="button" class="opt-btn" data-opt="${esc(g.name)}" data-val="${esc(v.v)}" aria-pressed="${modalSel[g.name]===v.v}">${g.type==='color'?`<span class="sw" style="--c:${v.c}"></span>`:''}${esc(v.v)}</button>`).join('')}</div></div>`).join('');
  return `<button class="modal-close" type="button" data-close aria-label="Fermer">${ICON.close}</button>
    <div class="modal-media">${photo(p, '', {eager:true, sizes:'(max-width:1040px) 92vw, 480px'})}<span class="badge ${p.mode}">${p.mode==='stock'?'En stock':'Sur commande'}</span></div>
    <div class="modal-info">
      <p class="kicker"><span class="dot ${p.mode==='stock'?'':'order'}"></span>${esc(p.cat)}</p>
      <h2 id="modalTitle">${esc(p.name)}</h2>
      <p class="m-price">${fmt(p.price)}</p>
      <p class="m-avail ${p.mode}">${p.mode==='stock'?'Disponible au Bénin':'Sur commande : expédié depuis la Chine'}</p>
      <p class="m-desc">${esc(p.desc)}</p>
      ${groups}
      <div class="m-actions">
        <button class="btn btn-primary" type="button" data-add-modal>Ajouter au panier</button>
        <a class="btn btn-ghost" id="modalWa" href="#" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
      </div>
      <div class="m-share"><span>Aucun paiement en ligne</span><button class="link" type="button" data-copy>Copier le lien du produit</button></div>
    </div>`;
}
function updateModalWa() {
  const a = $('#modalWa'); if (!a || !modalProduct) return;
  const o = Object.values(modalSel).filter(Boolean).join(', ');
  a.href = waURL(`Bonjour Kaizo Store, je suis intéressé(e) par : ${modalProduct.name}${o?` (${o})`:''} : ${fmt(modalProduct.price)}. Est-il disponible ?\n${productURL(modalProduct)}`);
}
function openQuick(id) {
  const p = byId(id); if (!p) return;
  modalProduct = p; modalSel = defaults(p);
  $('#modalCard').innerHTML = modalHTML(p);
  updateModalWa();
  openLayer('modal');
  history.replaceState(null,'','#produit='+p.id);
}

/* ---------- Événements ---------- */
document.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { closeLayer(); return; }
  if (e.target.closest('[data-open-cart]')) { renderCart(); openLayer('cart'); return; }
  if (e.target.closest('[data-open-menu]')) { openLayer('menu'); return; }
  const ml = e.target.closest('[data-mode-link]');
  if (ml) {
    e.preventDefault();
    if (ml.dataset.modeLink==='all') { clearTimeout(searchTimer); state.cat=''; state.q=''; $('#q').value=''; }
    state.mode = ml.dataset.modeLink; renderCatalogue(); go('catalogue'); return;
  }
  if (e.target.closest('[data-top]')) { e.preventDefault(); closeLayer(false); window.scrollTo({top:0, behavior:reduced?'auto':'smooth'}); return; }
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); go(sc.dataset.scroll); return; }
  const chip = e.target.closest('[data-cat]');
  if (chip) { const c = chip.dataset.cat||''; state.cat = state.cat===c ? '' : c; renderCatalogue(); return; }
  const mb = e.target.closest('.seg [data-mode]');
  if (mb) { state.mode = mb.dataset.mode; renderCatalogue(); return; }
  const qv = e.target.closest('[data-quick]');
  if (qv) { openQuick(qv.dataset.quick); return; }
  const pick = e.target.closest('[data-pick]');
  if (pick) {
    picks[pick.dataset.pick] = pick.dataset.val;
    $$('[data-pick="' + pick.dataset.pick + '"]', pick.parentElement).forEach(b => b.setAttribute('aria-pressed', String(b===pick)));
    const nm = pick.closest('.card')?.querySelector('[data-pickname]'); if (nm) nm.textContent = pick.dataset.val;
    return;
  }
  const add = e.target.closest('[data-add]');
  if (add) {
    const p = byId(add.dataset.add);
    if (p) { const o = defaults(p); const g = (p.opts||[]).find(x => x.type==='color'); if (g && picks[p.id]) o[g.name] = picks[p.id]; addToCart(p, o); }
    return;
  }
  const inc = e.target.closest('[data-inc]');
  if (inc) { const l = cart.find(x => x.uid===+inc.dataset.inc); if (l) { l.qty++; renderCart(); } return; }
  const dec = e.target.closest('[data-dec]');
  if (dec) { const l = cart.find(x => x.uid===+dec.dataset.dec); if (l) { if (l.qty>1) l.qty--; else cart = cart.filter(x => x.uid!==l.uid); renderCart(); } return; }
  const del = e.target.closest('[data-del]');
  if (del) { cart = cart.filter(x => x.uid!==+del.dataset.del); renderCart(); return; }
  const opt = e.target.closest('[data-opt]');
  if (opt) {
    modalSel[opt.dataset.opt] = opt.dataset.val;
    $$('.opt-btn', $('#modalCard')).forEach(b => { if (b.dataset.opt===opt.dataset.opt) b.setAttribute('aria-pressed', String(b.dataset.val===opt.dataset.val)); });
    updateModalWa(); return;
  }
  if (e.target.closest('[data-add-modal]')) { if (modalProduct) { addToCart(modalProduct, {...modalSel}, 1); closeLayer(false); renderCart(); openLayer('cart', true); } return; }
  if (e.target.closest('[data-copy]')) {
    const url = productURL(modalProduct);
    (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Lien copié')).catch(() => toast('Copie impossible, copie l\'adresse du navigateur'));
    return;
  }
  if (e.target.closest('[data-reset]')) { clearTimeout(searchTimer); state.mode='all'; state.cat=''; state.q=''; $('#q').value=''; renderCatalogue(); return; }
  if (e.target.closest('[data-clear]')) { clearTimeout(searchTimer); state.q=''; $('#q').value=''; $('#q').focus(); renderCatalogue(); return; }
  if (e.target===$('#modal')) closeLayer();
});
$('#waCart').addEventListener('click', () => { if (cart.length) window.open(waURL(cartMessage()), '_blank', 'noopener'); });
let searchTimer;
$('#q').addEventListener('input', e => { const v = e.target.value; clearTimeout(searchTimer); searchTimer = setTimeout(() => { state.q = v; renderCatalogue(); }, 130); });
document.addEventListener('keydown', e => {
  if (e.key==='Escape') { closeLayer(); return; }
  if (e.key!=='Tab' || !activeLayer) return;
  const f = $$('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])', layerEl(activeLayer)).filter(el => el.offsetParent!==null || el===document.activeElement);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement===f[0]) { e.preventDefault(); f[f.length-1].focus(); }
  else if (!e.shiftKey && document.activeElement===f[f.length-1]) { e.preventDefault(); f[0].focus(); }
});
addEventListener('scroll', () => document.documentElement.classList.toggle('scrolled', scrollY>12), {passive:true});

/* ---------- Vitrine du hero ---------- */
const SHOW_STOCK = PRODUCTS.filter(p => p.mode==='stock');
const SHOW_ORDER = PRODUCTS.filter(p => p.mode==='order');
const TONES = ['#243f31', '#2a3f3b', '#33402b', '#283a44'];
let si = 0, paused = reduced;
function paintShow(i) {
  si = i;
  const p = SHOW_STOCK[i], o = SHOW_ORDER[i % SHOW_ORDER.length];
  const arch = $('#showArch');
  arch.style.background = TONES[i % TONES.length];
  arch.querySelector('.show-media').innerHTML = photo(p, '', {eager:true, sizes:'(max-width:1040px) 92vw, 560px'});
  const tag = $('#showTag');
  tag.dataset.quick = p.id;
  tag.innerHTML = `<i>En stock</i><b>${esc(p.name)}</b><span>${fmt(p.price)}</span>`;
  const sec = $('#showSecond');
  sec.dataset.quick = o.id;
  sec.setAttribute('aria-label', `Voir ${o.name}, sur commande`);
  sec.querySelector('.show-media2').innerHTML = photo(o, '', {eager:true, sizes:'160px'});
  $$('#tabs .tab').forEach((t, k) => { t.classList.toggle('on', k===i); t.setAttribute('aria-pressed', String(k===i)); });
  const tabs = $('#tabs');
  tabs.dataset.run = '0'; void tabs.offsetWidth; tabs.dataset.run = paused ? '0' : '1';
}
function setPaused(v) {
  paused = v;
  const b = $('#pauseBtn');
  b.textContent = v ? 'Reprendre' : 'Mettre en pause';
  b.setAttribute('aria-pressed', String(v));
  paintShow(si);
}
function initShowcase() {
  const tabs = $('#tabs');
  tabs.innerHTML = SHOW_STOCK.map((p, k) =>
    `<button class="tab" type="button" data-tab="${k}" aria-pressed="false"><span class="thumb">${p.img ? `<img src="${p.img}-400.webp" alt="" width="56" height="56" style="object-position:${p.pos}" loading="lazy">` : ''}</span><div><b>${esc(p.name)}</b><span class="p">${fmt(p.price)}</span></div><i class="bar"></i></button>`).join('');
  tabs.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t) return;
    const k = +t.dataset.tab;
    if (k === si) { openQuick(SHOW_STOCK[k].id); return; }
    paused = true; $('#pauseBtn').textContent = 'Reprendre'; $('#pauseBtn').setAttribute('aria-pressed','true');
    paintShow(k);
  });
  tabs.addEventListener('animationend', e => { if (e.animationName==='tabbar' && !paused) paintShow((si+1) % SHOW_STOCK.length); });
  $('#pauseBtn').addEventListener('click', () => setPaused(!paused));
  if (reduced) $('#pauseBtn').hidden = true;
  const band = $('.hero-band');
  if (matchMedia('(hover:hover)').matches) {
    band.addEventListener('pointerenter', () => band.setAttribute('data-hold',''));
    band.addEventListener('pointerleave', () => band.removeAttribute('data-hold'));
  }
  band.addEventListener('focusin', () => band.setAttribute('data-hold',''));
  band.addEventListener('focusout', () => band.removeAttribute('data-hold'));
  paintShow(0);
}

/* ---------- Apparition légère ---------- */
const io = ('IntersectionObserver' in window && !reduced) ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('in'); io.unobserve(el);
  const d = (parseInt(getComputedStyle(el).getPropertyValue('--i')) || 0) * 70;
  setTimeout(() => el.classList.remove('rv', 'in'), 1000 + d);
}), { rootMargin: '0px 0px -6% 0px', threshold: .08 }) : null;
function observeRv(root=document) {
  $$('.rv:not(.in)', root).forEach(el => { if (io) io.observe(el); else el.classList.remove('rv'); });
}

/* ---------- Aperçu du message et barre panier ---------- */
function renderBubble() {
  const b = $('#bubble'); if (!b) return;
  if (cart.length) { $('#bubbleLabel').textContent = "Ton message, tel qu'il partira"; b.textContent = cartMessage(); return; }
  const p = byId('sac-bandouliere'), o = defaults(p);
  $('#bubbleLabel').textContent = 'Exemple de message';
  b.textContent = `Bonjour Kaizo Store, je souhaite commander :\n• 1 × ${p.name} (${Object.values(o).join(', ')}) : ${fmt(p.price)}\n\nTotal : ${fmt(p.price)}\nMerci de me confirmer la disponibilité et la livraison.`;
}
function syncBar() {
  const bar = $('#cartbar'); if (!bar) return;
  const show = cart.length > 0 && !activeLayer;
  bar.classList.toggle('show', show);
  document.body.classList.toggle('has-bar', show);
  const n = cartCount();
  $('#cartbarTxt').textContent = `${n} article${n>1?'s':''} · ${fmt(cartTotal())}`;
}

/* ---------- Image absente : on affiche le nom du produit ---------- */
document.addEventListener('error', e => {
  const im = e.target;
  if (!im || im.tagName !== 'IMG' || im.dataset.failed) return;
  im.dataset.failed = '1';
  const d = document.createElement('div');
  d.className = 'ph-img'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', im.alt || 'Photo indisponible');
  d.textContent = im.alt || '';
  im.replaceWith(d);
}, true);

/* ---------- Démarrage ---------- */
loadCart(); initShowcase(); renderCatalogue(); renderCart(); observeRv(document);
if (location.hash.startsWith('#produit=')) openQuick(decodeURIComponent(location.hash.slice(9)));
addEventListener('hashchange', () => { if (location.hash.startsWith('#produit=')) openQuick(decodeURIComponent(location.hash.slice(9))); });
