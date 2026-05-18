// ─── CARRITO ──────────────────────────────────────

function saveC() { localStorage.setItem('v_cart', JSON.stringify(S.cart)); }

function addToCart(id, size, color, qty = 1) {
  const p  = S.prods.find(x => x.id === id);
  if (!p) return;
  const ex = S.cart.find(i => i.id === id && i.size === size && i.color === color);
  if (ex) ex.qty = Math.min(ex.qty + qty, p.stock);
  else     S.cart.push({ id, size, color, qty });
  saveC();
  updCartUI();
  toast(`"${p.name}" agregado al carrito`, 'ok');
}

function quickCart(id) {
  const p = S.prods.find(x => x.id === id);
  if (!p || !p.stock) { toast('Producto agotado', 'err'); return; }
  addToCart(id, p.sizes[0], p.colors[0], 1);
}

function rmCart(id, sz, cl) {
  S.cart = S.cart.filter(i => !(i.id === id && i.size === sz && i.color === cl));
  saveC();
  updCartUI();
}

function cQty(id, sz, cl, d) {
  const it = S.cart.find(i => i.id === id && i.size === sz && i.color === cl);
  if (!it) return;
  const p = S.prods.find(x => x.id === id);
  it.qty  = Math.max(1, Math.min(it.qty + d, p.stock));
  saveC();
  updCartUI();
}

function cartTotal() {
  return S.cart.reduce((sum, i) => {
    const p = S.prods.find(x => x.id === i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}

function updCartUI() {
  const n   = S.cart.reduce((s, i) => s + i.qty, 0);
  const pip = document.getElementById('cPip');
  pip.textContent   = n;
  pip.style.display = n ? 'flex' : 'none';
  document.getElementById('cartCnt').textContent = n;
  renderDrawer();
}

function renderDrawer() {
  const body = document.getElementById('drawerBody');
  const foot = document.getElementById('drawerFoot');

  if (!S.cart.length) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-line"></div>
        <p>Tu carrito está vacío</p>
        <button class="btn btn-o btn-sm" onclick="toggleCart();sp('store')">Ir a la tienda</button>
      </div>`;
    foot.style.display = 'none';
    return;
  }

  body.innerHTML = S.cart.map(it => {
    const p = S.prods.find(x => x.id === it.id);
    if (!p) return '';
    return `
      <div class="citem">
        <img class="citem-img" src="${p.imgs[0]}" alt="${p.name}">
        <div class="citem-info">
          <div class="citem-brand">${p.brand}</div>
          <div class="citem-name">${p.name}</div>
          <div class="citem-meta">
            Talle: ${it.size} ·
            <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${it.color};vertical-align:middle"></span>
          </div>
          <div class="citem-row">
            <div class="cqty">
              <button class="cqty-btn" onclick="cQty(${it.id},'${it.size}','${it.color}',-1)">−</button>
              <span class="cqty-val">${it.qty}</span>
              <button class="cqty-btn" onclick="cQty(${it.id},'${it.size}','${it.color}',1)">+</button>
            </div>
            <span class="citem-price">$${(p.price * it.qty).toLocaleString('es-AR')}</span>
            <span class="citem-del" onclick="rmCart(${it.id},'${it.size}','${it.color}')">Eliminar</span>
          </div>
        </div>
      </div>`;
  }).join('');

  const t = cartTotal();
  document.getElementById('dSubtotal').textContent = '$' + t.toLocaleString('es-AR');
  document.getElementById('dTotal').textContent    = '$' + t.toLocaleString('es-AR');
  foot.style.display = 'block';
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartVeil').classList.toggle('open');
  document.body.style.overflow =
    document.getElementById('cartDrawer').classList.contains('open') ? 'hidden' : '';
}

function goCheckout() {
  toggleCart();
  if (!S.user) { openModal('loginModal'); return; }
  sp('checkout');
}

// ─── WISHLIST ─────────────────────────────────────

function saveW() { localStorage.setItem('v_wish', JSON.stringify(S.wish)); }

function toggleWish(id, btn) {
  const idx = S.wish.indexOf(id);
  if (idx >= 0) {
    S.wish.splice(idx, 1);
    if (btn) { btn.classList.remove('on'); btn.style.color = 'var(--txt3)'; btn.innerHTML = svgHeart(false); }
    toast('Eliminado de favoritos', 'inf');
  } else {
    S.wish.push(id);
    if (btn) { btn.classList.add('on'); btn.style.color = 'var(--txt)'; btn.innerHTML = svgHeart(true); }
    toast('Agregado a favoritos', 'ok');
  }
  saveW();
  const pip = document.getElementById('wPip');
  pip.textContent   = S.wish.length;
  pip.style.display = S.wish.length ? 'flex' : 'none';
}

function renderWish() {
  const el = document.getElementById('wishContent');
  if (!S.wish.length) {
    el.innerHTML = `
      <div class="wish-empty">
        <div class="wish-empty-line"></div>
        <p>No tenés favoritos aún</p>
        <button class="btn btn-w btn-lg" onclick="sp('store')">Explorar Tienda</button>
      </div>`;
    return;
  }
  el.innerHTML = `<div class="prod-grid">
    ${S.wish.map(id => S.prods.find(p => p.id === id)).filter(Boolean).map(pCard).join('')}
  </div>`;
  setupReveal();
}
