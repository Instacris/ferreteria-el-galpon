/* ═══════════════════════════════════════════════════════════════
   EL GALPÓN — Motor de la tienda
   Vanilla JS, sin dependencias. Carro con precio mayorista
   automático, filtros, búsqueda, vista rápida y checkout.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Con JS presente se habilitan los estados ocultos de .reveal/.rise (sin JS, todo visible) */
  document.documentElement.classList.add('js');

  /* ── helpers ── */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
  const CLP = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
  const fmt = (v) => CLP.format(Math.round(v));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const icon = (k) => window.ICONS[k] || window.ICON_FALLBACK;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── constantes / estado ── */
  const FREE_SHIP = 60000, SHIP = 4990, PAGE = 24;
  const PRODUCTS = window.PRODUCTS, CATS = window.CATS;
  const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
  const catName = new Map(CATS.map((c) => [c.id, c.nombre]));

  const state = { q: '', cat: 'all', brands: new Set(), sort: 'relevance', onlyMay: false, onlyFavs: false, page: 1 };
  let cart = new Map(), favs = new Set(), lastList = [];

  function loadStore() {
    try {
      const c = JSON.parse(localStorage.getItem('galpon_cart') || '[]');
      c.forEach(([id, q]) => { if (byId.has(id)) cart.set(id, clamp(q | 0, 1, 999)); });
      JSON.parse(localStorage.getItem('galpon_favs') || '[]').forEach((id) => { if (byId.has(id)) favs.add(id); });
    } catch (e) { /* almacenamiento no disponible: el carro vive en memoria */ }
  }
  function save() {
    try {
      localStorage.setItem('galpon_cart', JSON.stringify(Array.from(cart.entries())));
      localStorage.setItem('galpon_favs', JSON.stringify(Array.from(favs)));
    } catch (e) { /* sin persistencia */ }
  }

  /* ── precios ── */
  const unit = (p, qty) => (p.may && qty >= p.may[0] ? p.may[1] : p.precio);
  const mayPct = (p) => Math.round((1 - p.may[1] / p.precio) * 100);
  const offPct = (p) => Math.round((1 - p.precio / p.old) * 100);

  /* ══════════ TARJETA DE PRODUCTO ══════════ */
  function badgesHTML(p) {
    let h = '';
    if (p.old) h += '<span class="badge badge-off">−' + offPct(p) + '%</span>';
    if (p.b === 'top') h += '<span class="badge badge-top">MÁS VENDIDO</span>';
    if (p.b === 'new') h += '<span class="badge badge-new">NUEVO</span>';
    return h ? '<span class="pcard-badges">' + h + '</span>' : '';
  }
  const heartSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16 3 12.6 3 8.9 3 6.2 5.1 4 7.8 4c1.7 0 3.2.8 4.2 2.2C13 4.8 14.5 4 16.2 4 18.9 4 21 6.2 21 8.9c0 3.7-3 7.1-9 11.6Z"/></svg>';

  function ratingHTML(p) {
    return '<div class="pcard-rating"><span class="stars" style="--r:' + (p.r / 5 * 100).toFixed(0) + '%">★★★★★</span><small>' +
      p.r.toLocaleString('es-CL') + ' · ' + p.v + ' vendidos</small></div>';
  }

  function cardHTML(p, delay, noReveal) {
    const fav = favs.has(p.id);
    return '<article class="pcard' + (p.may ? ' has-may' : '') + (noReveal ? '' : ' reveal') + '" data-id="' + p.id + '"' +
      (noReveal ? '' : ' style="--d:' + delay + 'ms"') + '>' +
      '<div class="pcard-media">' +
        badgesHTML(p) +
        (p.may ? '<span class="ribbon-may">MAYORISTA</span>' : '') +
        '<button class="fav' + (fav ? ' is-fav' : '') + '" data-action="fav" data-id="' + p.id + '" aria-label="Marcar favorito">' + heartSVG + '</button>' +
        '<span class="pcard-ico">' + icon(p.icon) + '</span>' +
        '<button class="btn btn-cream btn-sm pcard-qv" data-action="qv" data-id="' + p.id + '">Vista rápida</button>' +
      '</div>' +
      '<div class="pcard-body">' +
        '<span class="pcard-brand">' + esc(p.marca) + ' · ' + esc(p.modelo) + '</span>' +
        '<h3 class="pcard-name">' + esc(p.nombre) + '</h3>' +
        ratingHTML(p) +
        (p.may ? '<div class="pcard-may">📦 ' + p.may[0] + '+ un: <b>' + fmt(p.may[1]) + '</b> c/u (−' + mayPct(p) + '%)</div>' : '') +
        '<div class="pcard-foot">' +
          '<div class="price">' + (p.old ? '<s>' + fmt(p.old) + '</s>' : '') +
            '<b>' + fmt(p.precio) + '</b><small>' + esc(p.u) + '</small></div>' +
          '<button class="btn btn-primary btn-sm" data-action="add" data-id="' + p.id + '">+ Agregar</button>' +
        '</div>' +
      '</div></article>';
  }

  /* ══════════ FILTROS Y GRILLA ══════════ */
  function applyFilters() {
    const q = norm(state.q);
    let list = PRODUCTS.filter((p) =>
      (state.cat === 'all' || p.cat === state.cat) &&
      (!state.onlyMay || p.may) &&
      (!state.onlyFavs || favs.has(p.id)) &&
      (!state.brands.size || state.brands.has(p.marca)) &&
      (!q || norm(p.nombre + ' ' + p.marca + ' ' + p.modelo + ' ' + (catName.get(p.cat) || '')).indexOf(q) !== -1)
    );
    const score = (p) => (p.b === 'top' ? 3 : 0) + (p.b === 'new' ? 1 : 0) + (p.old ? 1 : 0) + p.v / 500;
    switch (state.sort) {
      case 'priceAsc': list.sort((a, b) => a.precio - b.precio); break;
      case 'priceDesc': list.sort((a, b) => b.precio - a.precio); break;
      case 'rating': list.sort((a, b) => b.r - a.r || b.v - a.v); break;
      case 'sold': list.sort((a, b) => b.v - a.v); break;
      default: list.sort((a, b) => score(b) - score(a));
    }
    return list;
  }

  function renderGrid(reset) {
    const grid = $('#grid');
    if (reset) state.page = 1;
    lastList = applyFilters();
    const shown = lastList.slice(0, state.page * PAGE);
    if (reset) {
      grid.innerHTML = shown.map((p, i) => cardHTML(p, (i % PAGE) * 28)).join('');
      grid.classList.remove('swap'); void grid.offsetWidth; grid.classList.add('swap');
    } else {
      const start = grid.children.length;
      const frag = document.createElement('template');
      frag.innerHTML = lastList.slice(start, state.page * PAGE).map((p, i) => cardHTML(p, i * 28)).join('');
      grid.appendChild(frag.content);
    }
    $('#gridEmpty').hidden = shown.length > 0;
    $('#loadMore').hidden = shown.length >= lastList.length;
    $('#resultCount').innerHTML = 'Mostrando <b>' + Math.min(shown.length, lastList.length) + '</b> de <b>' + lastList.length + '</b> productos' +
      (state.onlyFavs ? ' · <b>favoritos</b>' : '') + (state.onlyMay ? ' · <b>mayorista</b>' : '');
    observeReveals(grid);
  }

  function renderCatChips() {
    const counts = {}; PRODUCTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    $('#catChips').innerHTML =
      '<button class="chip' + (state.cat === 'all' ? ' is-on' : '') + '" data-action="cat" data-cat="all">Todo (' + PRODUCTS.length + ')</button>' +
      CATS.map((c) => '<button class="chip' + (state.cat === c.id ? ' is-on' : '') + '" data-action="cat" data-cat="' + c.id + '">' + c.nombre + '</button>').join('');
  }

  function renderCatGrid() {
    const counts = {}; PRODUCTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    $('#catGrid').innerHTML = CATS.map((c, i) =>
      '<button class="catcard reveal' + (state.cat === c.id ? ' is-on' : '') + '" data-action="cat-go" data-cat="' + c.id + '" style="--d:' + i * 45 + 'ms">' +
      '<span class="catcard-ico">' + icon(c.icon) + '</span>' +
      '<span class="catcard-name">' + c.nombre + '</span>' +
      '<span class="catcard-n">' + counts[c.id] + ' productos</span></button>').join('');
    observeReveals($('#catGrid'));
  }

  function brandCounts() {
    const m = new Map();
    PRODUCTS.forEach((p) => m.set(p.marca, (m.get(p.marca) || 0) + 1));
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
  }

  function renderBrandChips() {
    $('#brandChips').innerHTML = brandCounts().slice(0, 16).map(([b, c]) =>
      '<button class="bchip' + (state.brands.has(b) ? ' is-on' : '') + '" data-action="brand" data-brand="' + esc(b) + '">' +
      esc(b) + ' <small>' + c + '</small></button>').join('');
  }

  function renderOffers() {
    const offers = PRODUCTS.filter((p) => p.old).sort((a, b) => offPct(b) - offPct(a));
    $('#ofertasTrack').innerHTML = offers.map((p) => cardHTML(p, 0, true)).join('');
  }

  function renderMayGrid() {
    const top = PRODUCTS.filter((p) => p.may).sort((a, b) => b.v - a.v).slice(0, 8);
    $('#mayGrid').innerHTML = top.map((p, i) => cardHTML(p, i * 40)).join('');
    observeReveals($('#mayGrid'));
  }

  function renderMarquee() {
    const names = brandCounts().slice(0, 18).map(([b]) => b);
    const seq = names.map((b) => '<span class="mq-item">' + esc(b).toUpperCase() + '</span><span class="mq-dot"></span>').join('');
    $('#marqueeInner').innerHTML = seq + seq;
  }

  function renderHeroTools() {
    const picks = [
      ['taladro', 'Taladro', 54990, -2], ['amoladora', 'Galletera', 39990, 2],
      ['martillo', 'Martillo', 12990, -1], ['soldadora', 'Soldadora', 69990, 1.5],
      ['huincha', 'Huincha', 4990, -2.5], ['casco', 'Casco', 4990, 2]
    ];
    $('#heroTools').innerHTML = picks.map((t, i) =>
      '<div class="htool" style="--rot:' + t[3] + 'deg;--d:' + (i * 0.35) + 's">' + icon(t[0]) +
      '<span>' + t[1] + '</span><i class="htool-tag">' + fmt(t[2]) + '</i></div>').join('');
  }

  /* ══════════ CARRO ══════════ */
  function cartQty() { let t = 0; cart.forEach((q) => t += q); return t; }

  function totals() {
    let sub = 0, base = 0;
    cart.forEach((qty, id) => { const p = byId.get(id); sub += unit(p, qty) * qty; base += p.precio * qty; });
    const ship = cart.size === 0 ? 0 : (sub >= FREE_SHIP ? 0 : SHIP);
    return { sub, save: base - sub, ship, total: sub + ship };
  }

  function updateBadges() {
    const n = cartQty();
    const cc = $('#cartCount');
    cc.hidden = n === 0; cc.textContent = n;
    cc.classList.remove('pop'); void cc.offsetWidth; cc.classList.add('pop');
    $('#cartBtn').setAttribute('aria-label', 'Abrir carro de compras, ' + n + ' productos');
    const fc = $('#favCount');
    fc.hidden = favs.size === 0; fc.textContent = favs.size;
    $('#drawerCount').textContent = n ? '(' + n + ' un.)' : '';
  }

  function cartItemHTML(p, qty) {
    const u = unit(p, qty), active = p.may && qty >= p.may[0];
    let hint = '';
    if (p.may && !active) {
      hint = '<p class="citem-hint">🏷 Lleva ' + (p.may[0] - qty) + ' más y baja a ' + fmt(p.may[1]) + ' c/u</p>';
    }
    return '<div class="citem" data-id="' + p.id + '">' +
      '<span class="citem-ico">' + icon(p.icon) + '</span>' +
      '<div class="citem-info">' +
        '<span class="citem-brand">' + esc(p.marca) + ' · ' + esc(p.modelo) + '</span>' +
        '<p class="citem-name">' + esc(p.nombre) + '</p>' +
        '<div class="citem-price"><b>' + fmt(u) + '</b>' +
          (active ? '<s>' + fmt(p.precio) + '</s><span class="pill-may">MAYORISTA −' + mayPct(p) + '%</span>' : '<small>' + esc(p.u) + '</small>') +
        '</div>' + hint +
        '<div class="citem-ctl">' +
          '<div class="stepper">' +
            '<button data-action="cqty" data-d="-1" data-id="' + p.id + '" aria-label="Quitar uno">−</button>' +
            '<input class="cart-qty-input" type="number" min="1" max="999" value="' + qty + '" data-id="' + p.id + '" aria-label="Cantidad">' +
            '<button data-action="cqty" data-d="1" data-id="' + p.id + '" aria-label="Agregar uno">+</button>' +
          '</div>' +
          '<b class="citem-total">' + fmt(u * qty) + '</b>' +
          '<button class="citem-rm" data-action="remove" data-id="' + p.id + '" aria-label="Eliminar del carro">✕</button>' +
        '</div>' +
      '</div></div>';
  }

  function renderCart() {
    const box = $('#cartItems'), t = totals();
    if (cart.size === 0) {
      box.innerHTML = '<div class="cart-empty">' + icon('carretilla') +
        '<h3>Tu carro está vacío</h3><p>Échale fierro: parte por las ofertas de la semana.</p>' +
        '<button class="btn btn-primary btn-sm" data-action="go-ofertas">Ver ofertas</button></div>';
      $('#cartFoot').style.display = 'none';
      $('#shipBar').style.display = 'none';
      return;
    }
    $('#cartFoot').style.display = '';
    $('#shipBar').style.display = '';
    box.innerHTML = Array.from(cart.entries()).map(([id, qty]) => cartItemHTML(byId.get(id), qty)).join('');

    const pct = clamp(t.sub / FREE_SHIP * 100, 0, 100);
    $('#shipFill').style.width = pct + '%';
    $('#shipFill').classList.toggle('full', t.sub >= FREE_SHIP);
    $('#shipMsg').innerHTML = t.sub >= FREE_SHIP
      ? '🎉 ¡Tienes <b>envío GRATIS</b>!'
      : 'Te faltan <b>' + fmt(FREE_SHIP - t.sub) + '</b> para el envío gratis';

    $('#cartTotals').innerHTML =
      '<div class="trow"><span>Subtotal</span><b>' + fmt(t.sub) + '</b></div>' +
      (t.save > 0 ? '<div class="trow trow-save"><span>Ahorro mayorista</span><b>−' + fmt(t.save) + '</b></div>' : '') +
      '<div class="trow"><span>Despacho</span><b>' + (t.ship === 0 ? 'Gratis' : fmt(t.ship)) + '</b></div>' +
      '<div class="trow trow-total"><span>Total</span><b>' + fmt(t.total) + '</b></div>';
  }

  function setQty(id, qty) {
    if (!byId.has(id)) return;
    if (qty <= 0) cart.delete(id); else cart.set(id, clamp(qty, 1, 999));
    save(); updateBadges(); renderCart();
  }

  function add(id, qty, fromEl) {
    const p = byId.get(id); if (!p) return;
    const prev = cart.get(id) || 0;
    cart.set(id, clamp(prev + qty, 1, 999));
    save(); updateBadges(); renderCart();
    const now = cart.get(id);
    if (p.may && now >= p.may[0] && prev < p.may[0]) {
      toast('🏷 ¡Precio mayorista activado!', p.nombre + ' quedó a ' + fmt(p.may[1]) + ' c/u');
    } else {
      toast('Agregado al carro', p.nombre + (qty > 1 ? ' × ' + qty : ''));
    }
    if (fromEl) fly(fromEl);
  }

  /* drawer */
  function openCart() {
    renderCart();
    $('#cartDrawer').classList.add('open');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    const ov = $('#overlay'); ov.hidden = false; requestAnimationFrame(() => ov.classList.add('show'));
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    $('#cartDrawer').classList.remove('open');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    const ov = $('#overlay'); ov.classList.remove('show');
    setTimeout(() => { ov.hidden = true; }, 300);
    document.body.style.overflow = '';
  }

  /* animación de vuelo al carro */
  function fly(fromEl) {
    if (reduceMotion) return;
    const a = fromEl.getBoundingClientRect(), b = $('#cartBtn').getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'fly';
    el.innerHTML = '<svg viewBox="0 0 64 64"><path d="M32 4 56 18v28L32 60 8 46V18Z" fill="var(--amber)" stroke="var(--ink)" stroke-width="4"/><circle cx="32" cy="32" r="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="4"/></svg>';
    el.style.left = (a.left + a.width / 2 - 17) + 'px';
    el.style.top = (a.top + a.height / 2 - 17) + 'px';
    document.body.appendChild(el);
    void el.offsetWidth;
    el.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,' +
      (b.top + b.height / 2 - a.top - a.height / 2) + 'px) scale(.25) rotate(240deg)';
    el.style.opacity = '.15';
    setTimeout(() => el.remove(), 750);
  }

  /* ══════════ VISTA RÁPIDA ══════════ */
  let qvId = null;
  function qvPriceRow(p, qty) {
    const u = unit(p, qty);
    return '<div class="qv-price">' +
      (p.old && u === p.precio ? '<s>' + fmt(p.old) + '</s>' : '') +
      (p.may && u === p.may[1] ? '<s>' + fmt(p.precio) + '</s>' : '') +
      '<b>' + fmt(u) + '</b><span class="muted">' + esc(p.u) + '</span></div>';
  }
  function openQV(id) {
    const p = byId.get(id); if (!p) return;
    qvId = id;
    const qty = 1;
    $('#qvBody').innerHTML = '<div class="qv">' +
      '<div class="qv-media">' + badgesHTML(p) + (p.may ? '<span class="ribbon-may">MAYORISTA</span>' : '') +
        '<span class="pcard-ico">' + icon(p.icon) + '</span></div>' +
      '<div class="qv-info">' +
        '<span class="pcard-brand">' + esc(p.marca) + ' · ' + esc(p.modelo) + '</span>' +
        '<h2>' + esc(p.nombre) + '</h2>' +
        ratingHTML(p) +
        '<p class="qv-desc">' + esc(p.d) + '</p>' +
        (p.s.length ? '<ul class="qv-specs">' + p.s.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
        '<div id="qvPrice">' + qvPriceRow(p, qty) + '</div>' +
        (p.may ?
          '<div class="qv-maytable" id="qvMayTable">' +
            '<div class="qv-mayrow on" data-tier="0"><span>1 – ' + (p.may[0] - 1) + ' unidades</span><span>' + fmt(p.precio) + ' c/u</span></div>' +
            '<div class="qv-mayrow" data-tier="1"><span>' + p.may[0] + ' o más <span class="tagm">MAYORISTA −' + mayPct(p) + '%</span></span><span>' + fmt(p.may[1]) + ' c/u</span></div>' +
          '</div>' : '') +
        '<div class="qv-buy">' +
          '<div class="stepper">' +
            '<button data-action="qv-dec" aria-label="Menos">−</button>' +
            '<input id="qvQty" type="number" min="1" max="999" value="' + qty + '" aria-label="Cantidad">' +
            '<button data-action="qv-inc" aria-label="Más">+</button>' +
          '</div>' +
          '<button class="btn btn-primary" data-action="qv-add" data-id="' + p.id + '" id="qvAdd">Agregar — ' + fmt(unit(p, qty) * qty) + '</button>' +
        '</div>' +
        '<p class="qv-stock">✔ Stock: ' + p.stock + ' disponibles · listo para despacho</p>' +
      '</div></div>';
    openModal('#qvModal');
  }
  function qvUpdate() {
    const p = byId.get(qvId); if (!p) return;
    const input = $('#qvQty');
    const qty = clamp(parseInt(input.value, 10) || 1, 1, 999);
    input.value = qty;
    $('#qvPrice').innerHTML = qvPriceRow(p, qty);
    $('#qvAdd').innerHTML = 'Agregar — ' + fmt(unit(p, qty) * qty);
    if (p.may) $$('#qvMayTable .qv-mayrow').forEach((r) =>
      r.classList.toggle('on', (r.dataset.tier === '1') === (qty >= p.may[0])));
  }

  /* ══════════ MODALES ══════════ */
  function openModal(sel) {
    const m = $(sel);
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    const x = $('.modal-x', m); if (x) x.focus({ preventScroll: true });
  }
  function closeModals() {
    let any = false;
    $$('.modal').forEach((m) => { if (!m.hidden) { m.hidden = true; any = true; } });
    if (any && !$('#cartDrawer').classList.contains('open')) document.body.style.overflow = '';
    return any;
  }

  /* ══════════ CHECKOUT ══════════ */
  function ckSummaryHTML() {
    const t = totals();
    const lines = Array.from(cart.entries()).slice(0, 5).map(([id, qty]) => {
      const p = byId.get(id);
      return '<div class="ck-line"><span>' + qty + ' × ' + esc(p.nombre) + '</span><em>' + fmt(unit(p, qty) * qty) + '</em></div>';
    }).join('');
    const more = cart.size > 5 ? '<div class="ck-line"><span>… y ' + (cart.size - 5) + ' productos más</span></div>' : '';
    return '<aside class="ck-sum"><h3>Tu pedido</h3>' + lines + more +
      '<div class="trow"><span>Subtotal</span><b>' + fmt(t.sub) + '</b></div>' +
      (t.save > 0 ? '<div class="trow trow-save"><span>Ahorro mayorista</span><b>−' + fmt(t.save) + '</b></div>' : '') +
      '<div class="trow" id="ckShipRow"><span>Despacho</span><b>' + (t.ship === 0 ? 'Gratis' : fmt(t.ship)) + '</b></div>' +
      '<div class="trow trow-total"><span>Total</span><b id="ckTotal">' + fmt(t.total) + '</b></div></aside>';
  }

  function openCheckout() {
    if (cart.size === 0) { toast('Tu carro está vacío', 'Agrega productos antes de finalizar'); return; }
    $('#ckBody').innerHTML = '<h2 class="modal-title">FINALIZAR COMPRA</h2>' +
      '<div class="ck-grid"><form id="ckForm" class="form" novalidate>' +
        '<label>Nombre y apellido<input name="nombre" type="text" required placeholder="Juan Pérez"></label>' +
        '<div class="form-row">' +
          '<label>Correo<input name="correo" type="email" required placeholder="juan@correo.cl"></label>' +
          '<label>Teléfono<input name="fono" type="tel" required placeholder="+56 9 1234 5678"></label>' +
        '</div>' +
        '<div class="radio-row">' +
          '<label class="radio-card"><input type="radio" name="entrega" value="despacho" checked><span>🚚 Despacho<small>24/48 h a tu dirección</small></span></label>' +
          '<label class="radio-card"><input type="radio" name="entrega" value="retiro"><span>🏠 Retiro en tienda<small>Gratis · listo en 2 h</small></span></label>' +
        '</div>' +
        '<label id="ckDirWrap">Dirección de despacho<input name="direccion" type="text" required placeholder="Av. Los Aromos 1420, Puente Alto"></label>' +
        '<label>Notas para el pedido <small>(opcional)</small><textarea name="notas" rows="2" placeholder="Ej: dejar en conserjería"></textarea></label>' +
        '<button class="btn btn-primary btn-block" type="submit">Confirmar pedido 🔩</button>' +
        '<p class="muted" style="font-size:.75rem;text-align:center">Demo: no se procesa ningún pago real.</p>' +
      '</form>' + ckSummaryHTML() + '</div>';
    openModal('#ckModal');
  }

  function ckUpdateShip() {
    const retiro = $('#ckForm input[name="entrega"]:checked').value === 'retiro';
    $('#ckDirWrap').style.display = retiro ? 'none' : '';
    $('#ckForm input[name="direccion"]').required = !retiro;
    const t = totals();
    const ship = retiro ? 0 : t.ship;
    $('#ckShipRow').innerHTML = '<span>' + (retiro ? 'Retiro en tienda' : 'Despacho') + '</span><b>' + (ship === 0 ? 'Gratis' : fmt(ship)) + '</b>';
    $('#ckTotal').textContent = fmt(t.sub + ship);
  }

  function validateForm(form) {
    let ok = true;
    $$('input,textarea', form).forEach((el) => {
      let bad = el.required && !el.value.trim();
      if (!bad && el.type === 'email' && el.required) bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim());
      el.classList.toggle('err', bad);
      if (bad) ok = false;
    });
    return ok;
  }

  function ckSubmit(form) {
    if (!validateForm(form)) { toast('Revisa el formulario', 'Faltan datos por completar'); return; }
    const correo = form.correo.value.trim();
    const nOrden = 'GLP-' + String(Date.now()).slice(-6);
    const t = totals();
    const retiro = form.entrega.value === 'retiro';
    const total = t.sub + (retiro ? 0 : t.ship);
    cart.clear(); save(); updateBadges(); renderCart();
    $('#ckBody').innerHTML = '<div class="ck-success">' +
      '<span class="stamp">¡PEDIDO<br>CONFIRMADO!</span>' +
      '<p class="ck-order">Orden <b>' + nOrden + '</b> · Total ' + fmt(total) + '</p>' +
      '<p class="muted">Te enviamos el detalle a <b>' + esc(correo) + '</b>.<br>' +
      (retiro ? 'Retíralo en Av. Los Aromos 1420 en unas 2 horas.' : 'Llega en 24/48 h hábiles. 🚚') + '</p>' +
      '<button class="btn btn-green" data-action="modal-close">Seguir comprando</button></div>';
  }

  /* ══════════ BÚSQUEDA ══════════ */
  let sugTimer = null;
  function searchSuggest(qRaw) {
    const box = $('#searchSug');
    const q = norm(qRaw.trim());
    if (q.length < 2) { box.hidden = true; return; }
    const scored = [];
    PRODUCTS.forEach((p) => {
      const hay = norm(p.nombre + ' ' + p.marca + ' ' + p.modelo);
      const i = hay.indexOf(q);
      if (i !== -1) scored.push([i === 0 ? 0 : 1, -p.v, p]);
    });
    scored.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const top = scored.slice(0, 7).map((x) => x[2]);
    if (!top.length) { box.hidden = true; return; }
    box.innerHTML = top.map((p) =>
      '<button class="sug-item" data-action="sug" data-id="' + p.id + '">' +
        '<span class="sug-ico">' + icon(p.icon) + '</span>' +
        '<span class="sug-name">' + esc(p.nombre) + '<small>' + esc(p.marca) + ' · ' + esc(catName.get(p.cat)) + '</small></span>' +
        '<span class="sug-price">' + fmt(p.precio) + '</span></button>').join('') +
      '<button class="sug-all" data-action="sug-all">Ver los ' + scored.length + ' resultados en el catálogo ↓</button>';
    box.hidden = false;
  }

  /* ══════════ REVEAL / SCROLL ══════════ */
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -4% 0px' }) : null;

  function observeReveals(root) {
    $$('.reveal:not(.in)', root || document).forEach((el) => {
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  /* ══════════ TOAST ══════════ */
  function toast(title, sub) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '');
    box.appendChild(el);
    setTimeout(() => el.classList.add('out'), 2600);
    setTimeout(() => el.remove(), 3000);
    while (box.children.length > 4) box.firstChild.remove();
  }

  /* ══════════ CUENTA REGRESIVA (domingo 23:59) ══════════ */
  function nextSunday() {
    const d = new Date();
    const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + ((7 - d.getDay()) % 7), 23, 59, 59);
    if (t <= d) t.setDate(t.getDate() + 7);
    return t;
  }
  let cdTarget = nextSunday();
  function tickCountdown() {
    let ms = cdTarget - Date.now();
    if (ms < 0) { cdTarget = nextSunday(); ms = cdTarget - Date.now(); }
    const s = Math.floor(ms / 1000);
    $('#cdD').textContent = Math.floor(s / 86400);
    $('#cdH').textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, '0');
    $('#cdM').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
    $('#cdS').textContent = String(s % 60).padStart(2, '0');
  }

  /* ══════════ ACCIONES (delegación) ══════════ */
  function setCat(cat, scroll) {
    state.cat = cat; state.page = 1;
    renderCatChips();
    $$('#catGrid .catcard').forEach((c) => c.classList.toggle('is-on', c.dataset.cat === cat));
    renderGrid(true);
    if (scroll) $('#catalogo').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-action]');
    // cierre de modal al pinchar el fondo
    if (!t && ev.target.classList && ev.target.classList.contains('modal')) { closeModals(); return; }
    if (!t) return;
    const act = t.dataset.action, id = t.dataset.id;
    switch (act) {
      case 'add': add(id, 1, t); break;
      case 'qv': openQV(id); break;
      case 'sug': $('#searchSug').hidden = true; openQV(id); break;
      case 'sug-all': $('#searchSug').hidden = true; renderGrid(true); $('#catalogo').scrollIntoView({ behavior: 'smooth' }); break;
      case 'fav': {
        favs.has(id) ? favs.delete(id) : favs.add(id);
        t.classList.toggle('is-fav', favs.has(id));
        save(); updateBadges();
        if (state.onlyFavs) renderGrid(true);
        break;
      }
      case 'toggle-favs': {
        state.onlyFavs = !state.onlyFavs;
        $('#favBtn').classList.toggle('favs-on', state.onlyFavs);
        renderGrid(true);
        if (state.onlyFavs) $('#catalogo').scrollIntoView({ behavior: 'smooth' });
        break;
      }
      case 'cat': setCat(t.dataset.cat, true); break;
      case 'cat-go': setCat(t.dataset.cat, true); break;
      case 'foot-cat': setCat(t.dataset.cat, false); break;
      case 'brand': {
        const b = t.dataset.brand;
        state.brands.has(b) ? state.brands.delete(b) : state.brands.add(b);
        renderBrandChips(); renderGrid(true);
        break;
      }
      case 'clear-filters': {
        state.q = ''; $('#searchInput').value = '';
        state.cat = 'all'; state.brands.clear(); state.onlyMay = false; state.onlyFavs = false;
        $('#mayToggle').checked = false; $('#favBtn').classList.remove('favs-on');
        renderCatChips(); renderBrandChips(); renderGrid(true);
        $$('#catGrid .catcard').forEach((c) => c.classList.remove('is-on'));
        break;
      }
      case 'load-more': state.page++; renderGrid(false); break;
      case 'car-prev': case 'car-next': {
        const tr = $('#ofertasTrack');
        tr.scrollBy({ left: (act === 'car-next' ? 1 : -1) * tr.clientWidth * .8, behavior: 'smooth' });
        break;
      }
      case 'cart-open': openCart(); break;
      case 'cart-close': closeCart(); break;
      case 'cart-clear': cart.clear(); save(); updateBadges(); renderCart(); toast('Carro vaciado'); break;
      case 'cqty': setQty(id, (cart.get(id) || 0) + parseInt(t.dataset.d, 10)); break;
      case 'remove': setQty(id, 0); break;
      case 'go-ofertas': closeCart(); $('#ofertas').scrollIntoView({ behavior: 'smooth' }); break;
      case 'checkout-open': closeCart(); openCheckout(); break;
      case 'modal-close': closeModals(); break;
      case 'cot-open': closeModals(); openModal('#cotModal'); break;
      case 'may-demo': {
        const galleta = PRODUCTS.find((p) => p.may && p.icon === 'disco');
        if (galleta) { add(galleta.id, galleta.may[0], t); openCart(); }
        break;
      }
      case 'qv-inc': case 'qv-dec': {
        const inp = $('#qvQty');
        inp.value = clamp((parseInt(inp.value, 10) || 1) + (act === 'qv-inc' ? 1 : -1), 1, 999);
        qvUpdate();
        break;
      }
      case 'qv-add': {
        const qty = clamp(parseInt($('#qvQty').value, 10) || 1, 1, 999);
        add(id, qty, t);
        closeModals();
        break;
      }
    }
  });

  /* cambios (inputs) */
  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (el.id === 'sortSel') { state.sort = el.value; renderGrid(true); }
    else if (el.id === 'mayToggle') { state.onlyMay = el.checked; renderGrid(true); }
    else if (el.classList.contains('cart-qty-input')) setQty(el.dataset.id, parseInt(el.value, 10) || 1);
    else if (el.name === 'entrega' && el.closest('#ckForm')) ckUpdateShip();
  });
  document.addEventListener('input', (ev) => {
    if (ev.target.id === 'qvQty') qvUpdate();
  });

  /* formularios */
  document.addEventListener('submit', (ev) => {
    const f = ev.target;
    if (f.id === 'ckForm') { ev.preventDefault(); ckSubmit(f); }
    else if (f.id === 'cotForm') {
      ev.preventDefault();
      if (!validateForm(f)) { toast('Revisa el formulario', 'Faltan datos por completar'); return; }
      closeModals(); f.reset();
      toast('¡Cotización enviada! 📋', 'Te respondemos en menos de 24 h hábiles');
    } else if (f.id === 'newsForm') {
      ev.preventDefault();
      const em = $('#newsEmail');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) { em.classList.add('err'); em.focus(); return; }
      em.classList.remove('err'); em.value = '';
      toast('¡Bienvenido a la lista! 🔩', 'Ofertas de galpón todos los lunes');
    }
  });

  /* búsqueda */
  const si = $('#searchInput');
  si.addEventListener('input', () => {
    clearTimeout(sugTimer);
    sugTimer = setTimeout(() => {
      state.q = si.value; renderGrid(true); searchSuggest(si.value);
    }, 130);
  });
  si.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      $('#searchSug').hidden = true;
      $('#catalogo').scrollIntoView({ behavior: 'smooth' });
    } else if (ev.key === 'Escape') { $('#searchSug').hidden = true; }
  });
  document.addEventListener('mousedown', (ev) => {
    if (!ev.target.closest('.search')) $('#searchSug').hidden = true;
  });

  /* teclado global */
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (!closeModals() && $('#cartDrawer').classList.contains('open')) closeCart();
    }
  });
  $('#overlay').addEventListener('click', closeCart);

  /* header sombra */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      $('#siteHeader').classList.toggle('scrolled', window.scrollY > 12);
      ticking = false;
    });
  }, { passive: true });

  /* ══════════ INIT ══════════ */
  loadStore();
  renderCatChips();
  renderCatGrid();
  renderBrandChips();
  renderOffers();
  renderMayGrid();
  renderMarquee();
  renderHeroTools();
  renderGrid(true);
  renderCart();
  updateBadges();
  observeReveals(document);
  tickCountdown();
  setInterval(tickCountdown, 1000);
  requestAnimationFrame(() => document.body.classList.add('loaded'));
})();
