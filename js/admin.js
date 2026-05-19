// ─── ADMIN ────────────────────────────────────────
// Todas las modificaciones de productos se guardan en v_prods_all,
// que es la fuente de verdad que lee la tienda.

// ── Helpers de guardado ───────────────────────────
function saveAllProds() {
  localStorage.setItem('v_prods_all', JSON.stringify(S.prods));
}

// ── Navegación interna del admin ──────────────────
function showAS(sec) {
  document.querySelectorAll('.asec').forEach(s => s.classList.remove('on'));
  document.getElementById('asec-' + sec)?.classList.add('on');
  document.querySelectorAll('.aside-link').forEach(a => a.classList.remove('on'));
  event.currentTarget?.classList.add('on');
  if (sec === 'dash')     renderADash();
  if (sec === 'products') renderAProds();
  if (sec === 'orders')   renderAOrders();
  if (sec === 'users')    renderAUsers();
  if (sec === 'coupons')  renderACoupons();
  if (sec === 'shipping') renderAShipping();
  if (sec === 'stats')    renderAStats();
  if (sec === 'content')  renderAContent();
}

function renderAdminAll() {
  renderADash();
}

// ── DASHBOARD ─────────────────────────────────────
function renderADash() {
  const total = S.orders.reduce((s, o) => s + (o.total || 0), 0);
  const month = S.orders.filter(o => {
    if (!o.date) return false;
    return parseInt(o.date.split('/')[1]) === new Date().getMonth() + 1;
  }).reduce((s, o) => s + (o.total || 0), 0);

  document.getElementById('aDashStats').innerHTML = [
    { l: 'Ventas Totales',  v: '$' + total.toLocaleString('es-AR') },
    { l: 'Ventas del Mes',  v: '$' + month.toLocaleString('es-AR') },
    { l: 'Pedidos',         v: S.orders.length },
    { l: 'Productos',       v: S.prods.length },
    { l: 'Usuarios',        v: S.users.length + 1 },
    { l: 'Cupones Activos', v: getACoupons().filter(c => c.active).length },
  ].map(s => `
    <div class="astat">
      <div class="astat-label">${s.l}</div>
      <div class="astat-val">${s.v}</div>
    </div>`).join('');

  document.getElementById('aDashOrders').innerHTML = S.orders.slice(0, 8).map(o => `
    <tr>
      <td style="color:var(--txt);font-weight:500">${o.id}</td>
      <td>${o.customer || '—'}</td>
      <td>${o.date || '—'}</td>
      <td style="color:var(--txt)">$${(o.total || 0).toLocaleString('es-AR')}</td>
      <td><span class="ast ${aStClass[o.status] || 'ast-pro'}">${aStLabel[o.status] || 'Procesando'}</span></td>
      <td>${o.payment === 'cash' ? '💵' : '💳'}</td>
    </tr>`).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--txt3);padding:28px">Sin pedidos</td></tr>';

  const pc = {};
  S.orders.forEach(o => (o.items || []).forEach(it => {
    pc[it.id] = (pc[it.id] || 0) + (it.qty || 1);
  }));
  document.getElementById('aDashTopProds').innerHTML = Object.entries(pc)
    .sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, qty]) => {
      const p = S.prods.find(x => x.id == id);
      if (!p) return '';
      return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)">
        <img src="${p.imgs[0]}" style="width:30px;height:40px;object-fit:cover;border-radius:3px;flex-shrink:0">
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;color:var(--txt);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
          <div style="font-size:10px;color:var(--txt3)">${qty} vendidos</div>
        </div>
        <div style="font-size:12px;color:var(--txt2);font-weight:600">$${(p.price * qty).toLocaleString('es-AR')}</div>
      </div>`;
    }).join('') || '<div style="font-size:12px;color:var(--txt3);padding:14px 0">Sin datos</div>';
}

// ── PRODUCTOS ─────────────────────────────────────
let _aProdSearch = '';
let _editProdId  = null;

function renderAProds() {
  const q = _aProdSearch.toLowerCase();
  const list = q
    ? S.prods.filter(p => p.name.toLowerCase().includes(q) || (p.cat || '').includes(q))
    : S.prods;
  document.getElementById('aProdCount').textContent = list.length + ' productos';
  document.getElementById('aProdTable').innerHTML = list.map(p => `
    <tr>
      <td><img src="${p.imgs[0]}" style="width:32px;height:42px;object-fit:cover;border-radius:3px"></td>
      <td style="color:var(--txt);font-weight:500">${p.name}</td>
      <td>${CATS.find(c => c.key === p.cat)?.name || p.cat}</td>
      <td style="color:var(--txt)">$${p.price.toLocaleString('es-AR')}</td>
      <td>${p.og ? '<s style="color:var(--txt3)">$' + p.og.toLocaleString('es-AR') + '</s>' : '—'}</td>
      <td>
        <span style="display:inline-block;width:6px;height:6px;border-radius:50%;
          background:${p.stock > 10 ? 'var(--green)' : p.stock > 0 ? 'var(--acc)' : 'var(--red)'};
          margin-right:5px"></span>${p.stock}
      </td>
      <td style="font-size:9px">
        ${p.isNew ? '<span style="background:rgba(96,165,250,.12);color:#60a5fa;padding:2px 5px;border-radius:2px;font-weight:700">NEW</span> ' : ''}
        ${p.badge === 'sale' ? '<span style="background:rgba(248,113,113,.12);color:#f87171;padding:2px 5px;border-radius:2px;font-weight:700">SALE</span>' : ''}
      </td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-o btn-sm" onclick="openEditProd(${p.id})">Editar</button>
          <button class="btn btn-sm" style="background:#f87171;color:#fff;border:none" onclick="deleteProd(${p.id})">Eliminar</button>
        </div>
      </td>
    </tr>`).join('');
}

function searchProds(val) {
  _aProdSearch = val;
  renderAProds();
}

function openAddProd() {
  _editProdId = null;
  document.querySelector('#addProdModal .auth-title').textContent = 'Nuevo Producto';

  // Limpiar todos los campos
  document.getElementById('apN').value      = '';
  document.getElementById('apP').value      = '';
  document.getElementById('apS').value      = '';
  document.getElementById('apI').value      = '';
  document.getElementById('apD').value      = '';
  document.getElementById('apC').value      = 'mujer';
  document.getElementById('apBR').value     = 'VORTE';
  document.getElementById('apOG').value     = '';
  document.getElementById('apSizes').value  = 'XS,S,M,L,XL';
  document.getElementById('apColors').value = '#1a1a1a,#e8e0d0';
  document.getElementById('apNew').checked  = false;
  document.getElementById('apSale').checked = false;

  openModal('addProdModal');
}

function openEditProd(id) {
  const p = S.prods.find(x => x.id === id);
  if (!p) return;
  _editProdId = id;
  document.querySelector('#addProdModal .auth-title').textContent = 'Editar Producto';

  document.getElementById('apN').value      = p.name   || '';
  document.getElementById('apP').value      = p.price  || '';
  document.getElementById('apS').value      = p.stock  ?? 0;
  document.getElementById('apC').value      = p.cat    || 'mujer';
  document.getElementById('apBR').value     = p.brand  || 'VORTE';
  document.getElementById('apI').value      = p.imgs[0] || '';
  document.getElementById('apD').value      = p.desc   || '';
  document.getElementById('apOG').value     = p.og     || '';
  document.getElementById('apSizes').value  = (p.sizes  || []).join(',');
  document.getElementById('apColors').value = (p.colors || []).join(',');
  document.getElementById('apNew').checked  = !!p.isNew;
  document.getElementById('apSale').checked = p.badge === 'sale';

  openModal('addProdModal');
}

function saveProd() {
  const name  = document.getElementById('apN').value.trim();
  const price = parseInt(document.getElementById('apP').value);
  const stock = parseInt(document.getElementById('apS').value) || 0;

  if (!name || !price) { toast('Completá nombre y precio', 'err'); return; }

  // Imagen
  const imgVal = document.getElementById('apI').value.trim();
  const imgs   = imgVal
    ? [imgVal]
    : ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=85'];

  // Precio original (para tachado y badge sale)
  const ogRaw = document.getElementById('apOG').value;
  const og    = ogRaw ? parseInt(ogRaw) || null : null;

  // Talles: separados por coma, sin espacios
  const sizesRaw = document.getElementById('apSizes').value;
  const sizes    = sizesRaw
    ? sizesRaw.split(',').map(s => s.trim()).filter(Boolean)
    : ['S', 'M', 'L'];

  // Colores: separados por coma, sin espacios
  const colorsRaw = document.getElementById('apColors').value;
  const colors    = colorsRaw
    ? colorsRaw.split(',').map(s => s.trim()).filter(Boolean)
    : ['#1a1a1a'];

  const isNew  = document.getElementById('apNew').checked;
  const isSale = document.getElementById('apSale').checked;
  const badge  = isSale ? 'sale' : isNew ? 'new' : null;

  if (_editProdId !== null) {
    // ── Editar existente ──────────────────────────
    const p = S.prods.find(x => x.id === _editProdId);
    if (!p) return;
    Object.assign(p, {
      name,
      brand:  document.getElementById('apBR').value.trim() || 'VORTE',
      cat:    document.getElementById('apC').value,
      price, og, stock, imgs,
      sizes:  sizes.length  ? sizes  : ['S', 'M', 'L'],
      colors: colors.length ? colors : ['#1a1a1a'],
      desc:   document.getElementById('apD').value.trim(),
      isNew,
      badge,
    });
    toast('Producto actualizado ✓', 'ok');
  } else {
    // ── Nuevo producto ────────────────────────────
    S.prods.push({
      id:      Date.now(),
      name,
      brand:   document.getElementById('apBR').value.trim() || 'VORTE',
      cat:     document.getElementById('apC').value,
      price, og,
      colors:  colors.length ? colors : ['#1a1a1a'],
      sizes:   sizes.length  ? sizes  : ['S', 'M', 'L'],
      imgs,
      rating:  0,
      reviews: 0,
      badge,
      stock,
      desc:    document.getElementById('apD').value.trim(),
      isNew,
    });
    toast('Producto agregado ✓', 'ok');
  }

  // ✅ Guardar en localStorage → la tienda lo lee al instante
  saveAllProds();

  closeModal('addProdModal');
  _editProdId = null;
  renderAProds();

  // Actualizar grids de la tienda en tiempo real (sin recargar)
  renderFeatured();
  renderNew();
  buildFilters();
  renderStore();
}

function deleteProd(id) {
  if (!confirm('¿Eliminar este producto?')) return;
  S.prods = S.prods.filter(p => p.id !== id);

  // ✅ Guardar en localStorage → desaparece de la tienda al instante
  saveAllProds();

  renderAProds();
  renderFeatured();
  renderNew();
  buildFilters();
  renderStore();
  toast('Producto eliminado', 'ok');
}

// ── Resetear productos a los originales del archivo ──
// Útil durante desarrollo: llamar resetProds() desde consola
function resetProds() {
  if (!confirm('¿Resetear todos los productos al estado original del archivo?\nSe perderán todos los cambios del admin.')) return;
  localStorage.removeItem('v_prods_all');
  localStorage.removeItem('v_data_version'); // fuerza reload desde PRODS
  location.reload();
}

// ── PEDIDOS ───────────────────────────────────────
const aStClass = { processing:'ast-pro', delivered:'ast-del', shipped:'ast-shi', cancelled:'ast-can' };
const aStLabel = { processing:'Procesando', delivered:'Entregado', shipped:'En camino', cancelled:'Cancelado' };
const aStList  = ['processing','shipped','delivered','cancelled'];
let _aOrdFilter = 'all';

function renderAOrders() {
  const list = _aOrdFilter === 'all' ? S.orders : S.orders.filter(o => o.status === _aOrdFilter);
  const counts = { all: S.orders.length };
  aStList.forEach(s => counts[s] = S.orders.filter(o => o.status === s).length);

  document.getElementById('aOrdFilters').innerHTML = [
    { k:'all',l:'Todos' },{ k:'processing',l:'Procesando' },
    { k:'shipped',l:'En camino' },{ k:'delivered',l:'Entregados' },{ k:'cancelled',l:'Cancelados' }
  ].map(f => `<button class="btn ${_aOrdFilter===f.k?'btn-w':'btn-o'} btn-sm"
    onclick="_aOrdFilter='${f.k}';renderAOrders()">${f.l} (${counts[f.k]||0})</button>`).join('');

  document.getElementById('aOrdsTable').innerHTML = list.map(o => `
    <tr>
      <td style="color:var(--txt);font-weight:500">${o.id}</td>
      <td>${o.customer || '—'}</td>
      <td>${o.date || '—'}</td>
      <td style="color:var(--txt)">$${(o.total || 0).toLocaleString('es-AR')}</td>
      <td style="font-size:11px">${o.payment === 'cash' ? '💵 Efectivo' : '💳 Mercado Pago'}</td>
      <td style="font-size:11px">${o.shipping === 'pick' ? '🏪 Retiro' : o.shipping === 'exp' ? '🚀 Express' : '📦 Estándar'}</td>
      <td><span class="ast ${aStClass[o.status]||'ast-pro'}">${aStLabel[o.status]||'Procesando'}</span></td>
      <td>
        <select style="background:var(--bg3);border:1px solid var(--line);color:var(--txt);font-size:10px;padding:4px 8px;border-radius:var(--r4);outline:none;cursor:pointer"
          onchange="setAOrdStatus('${o.id}',this.value)">
          ${aStList.map(s => `<option value="${s}" ${o.status===s?'selected':''}>${aStLabel[s]}</option>`).join('')}
        </select>
      </td>
    </tr>`).join('') || '<tr><td colspan="8" style="text-align:center;color:var(--txt3);padding:28px">Sin pedidos</td></tr>';
}

function setAOrdStatus(id, status) {
  const o = S.orders.find(x => x.id === id);
  if (!o) return;
  o.status = status;
  localStorage.setItem('v_orders', JSON.stringify(S.orders));
  renderAOrders();
  toast('Estado: ' + aStLabel[status], 'ok');
}

// ── USUARIOS ──────────────────────────────────────
let _aUserSearch = '';

function renderAUsers() {
  const q = _aUserSearch.toLowerCase();
  const all = [
    { id:'admin', firstName:'Admin', lastName:'VORTE', email:'admin@vorte.com', role:'admin', dt:'01/01/2025' },
    ...S.users
  ];
  const list = q ? all.filter(u => `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(q)) : all;
  document.getElementById('aUserCount').textContent = list.length + ' usuarios';
  document.getElementById('aUsersTable').innerHTML = list.map(u => {
    const oc = S.orders.filter(o => o.uid === u.id).length;
    const ts = S.orders.filter(o => o.uid === u.id).reduce((s, o) => s + (o.total || 0), 0);
    return `<tr>
      <td><div style="width:28px;height:28px;border-radius:50%;background:var(--bg3);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond';font-size:13px;color:var(--txt2)">${(u.firstName?.[0] || 'U').toUpperCase()}</div></td>
      <td style="color:var(--txt);font-weight:500">${u.firstName} ${u.lastName}</td>
      <td>${u.email}</td>
      <td>${oc}</td>
      <td>$${ts.toLocaleString('es-AR')}</td>
      <td>${u.dt || '—'}</td>
      <td><span style="font-size:9px;padding:2px 8px;border-radius:2px;background:${u.role==='admin'?'rgba(200,184,154,.1)':'rgba(96,165,250,.08)'};color:${u.role==='admin'?'var(--txt2)':'#60a5fa'}">${u.role === 'admin' ? 'Admin' : 'Usuario'}</span></td>
      <td>${u.id !== 'admin' ? `<button class="btn btn-sm" style="background:#f87171;color:#fff;border:none" onclick="deleteAUser('${u.id}')">Eliminar</button>` : ''}</td>
    </tr>`;
  }).join('');
}

function searchUsers(val) { _aUserSearch = val; renderAUsers(); }

function deleteAUser(id) {
  if (!confirm('¿Eliminar este usuario?')) return;
  S.users = S.users.filter(u => u.id != id);
  localStorage.setItem('v_users', JSON.stringify(S.users));
  renderAUsers();
  toast('Usuario eliminado', 'ok');
}

// ── CUPONES ───────────────────────────────────────
let _editCouponId = null;

function getACoupons() {
  return JSON.parse(localStorage.getItem('v_coupons') || '[]');
}
function saveACoupons(c) {
  localStorage.setItem('v_coupons', JSON.stringify(c));
}

function renderACoupons() {
  const list = getACoupons();
  document.getElementById('aCouponsTable').innerHTML = list.map(c => `
    <tr>
      <td style="color:var(--txt);font-weight:600;letter-spacing:.1em">${c.code}</td>
      <td>${c.type === 'percent' ? c.value + '%' : '$' + c.value.toLocaleString('es-AR')}</td>
      <td>${c.minOrder ? '$' + c.minOrder.toLocaleString('es-AR') : '—'}</td>
      <td>${c.maxUses || '∞'}</td>
      <td>${c.used || 0}</td>
      <td><span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${c.active?'var(--green)':'#f87171'};margin-right:5px"></span>${c.active ? 'Activo' : 'Inactivo'}</td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-o btn-sm" onclick="editACoupon('${c.id}')">Editar</button>
          <button class="btn btn-o btn-sm" onclick="toggleACoupon('${c.id}')">${c.active ? 'Desactivar' : 'Activar'}</button>
          <button class="btn btn-sm" style="background:#f87171;color:#fff;border:none" onclick="deleteACoupon('${c.id}')">✕</button>
        </div>
      </td>
    </tr>`).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--txt3);padding:28px">Sin cupones</td></tr>';
}

function openAddCoupon() {
  _editCouponId = null;
  if (document.getElementById('couponModal')) {
    ['acCode','acValue','acMin','acMax'].forEach(id => document.getElementById(id) && (document.getElementById(id).value = ''));
    document.getElementById('acType')   && (document.getElementById('acType').value   = 'percent');
    document.getElementById('acActive') && (document.getElementById('acActive').checked = true);
    openModal('couponModal');
  } else {
    const code  = prompt('Código del cupón (ej: VORTE20):');
    if (!code) return;
    const value = parseFloat(prompt('Valor (número):'));
    if (!value) return;
    const type  = confirm('¿Es porcentaje? OK = sí, Cancelar = monto fijo') ? 'percent' : 'fixed';
    const list  = getACoupons();
    list.push({ id: 'cpn_' + Date.now(), code: code.toUpperCase(), type, value, minOrder: 0, maxUses: 0, used: 0, active: true });
    saveACoupons(list);
    renderACoupons();
    toast('Cupón creado', 'ok');
  }
}

function editACoupon(id) {
  _editCouponId = id;
  const c = getACoupons().find(x => x.id === id);
  if (!c) return;
  if (document.getElementById('couponModal')) {
    document.getElementById('acCode')   && (document.getElementById('acCode').value   = c.code);
    document.getElementById('acType')   && (document.getElementById('acType').value   = c.type);
    document.getElementById('acValue')  && (document.getElementById('acValue').value  = c.value);
    document.getElementById('acMin')    && (document.getElementById('acMin').value    = c.minOrder || '');
    document.getElementById('acMax')    && (document.getElementById('acMax').value    = c.maxUses || '');
    document.getElementById('acActive') && (document.getElementById('acActive').checked = c.active);
    openModal('couponModal');
  }
}

function saveCoupon() {
  const code  = document.getElementById('acCode')?.value.trim().toUpperCase();
  const type  = document.getElementById('acType')?.value;
  const value = parseFloat(document.getElementById('acValue')?.value);
  if (!code || !value) { toast('Completá código y valor', 'err'); return; }
  const data = {
    code, type, value,
    minOrder: parseInt(document.getElementById('acMin')?.value)  || 0,
    maxUses:  parseInt(document.getElementById('acMax')?.value)  || 0,
    active:   document.getElementById('acActive')?.checked ?? true,
  };
  const list = getACoupons();
  if (_editCouponId) {
    const c = list.find(x => x.id === _editCouponId);
    if (c) Object.assign(c, data);
    toast('Cupón actualizado', 'ok');
  } else {
    data.id = 'cpn_' + Date.now(); data.used = 0;
    list.push(data);
    toast('Cupón creado', 'ok');
  }
  saveACoupons(list);
  document.getElementById('couponModal') && closeModal('couponModal');
  renderACoupons();
}

function toggleACoupon(id) {
  const list = getACoupons();
  const c = list.find(x => x.id === id);
  if (c) { c.active = !c.active; saveACoupons(list); renderACoupons(); }
}

function deleteACoupon(id) {
  if (!confirm('¿Eliminar cupón?')) return;
  saveACoupons(getACoupons().filter(x => x.id !== id));
  renderACoupons();
  toast('Cupón eliminado', 'ok');
}

// ── ENVÍOS ────────────────────────────────────────
let _editShipId = null;

function getAShips() {
  const saved = localStorage.getItem('v_ships');
  return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(SHIPS));
}
function saveAShips(list) {
  localStorage.setItem('v_ships', JSON.stringify(list));
  // Actualizar SHIPS en memoria para que el checkout lo vea al instante
  SHIPS.length = 0;
  list.forEach(s => SHIPS.push(s));
}

function renderAShipping() {
  const list = getAShips();
  document.getElementById('aShipsTable').innerHTML = list.map(s => `
    <tr>
      <td style="color:var(--txt);font-weight:500">${s.name}</td>
      <td>${s.desc}</td>
      <td>${s.price === 0 ? '<span style="color:var(--green)">Gratis</span>' : '$' + s.price.toLocaleString('es-AR')}</td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-o btn-sm" onclick="editAShip('${s.id}')">Editar</button>
          ${list.length > 1 ? `<button class="btn btn-sm" style="background:#f87171;color:#fff;border:none" onclick="deleteAShip('${s.id}')">Eliminar</button>` : ''}
        </div>
      </td>
    </tr>`).join('');
}

function openAddShip() {
  _editShipId = null;
  if (document.getElementById('shipModal')) {
    ['asName','asDesc','asPrice','asId'].forEach(id => document.getElementById(id) && (document.getElementById(id).value = ''));
    openModal('shipModal');
  } else {
    const name  = prompt('Nombre del método:');
    if (!name) return;
    const desc  = prompt('Descripción:') || '';
    const price = parseInt(prompt('Precio ($), 0 para gratis:')) || 0;
    const id    = 'ship_' + Date.now();
    const list  = getAShips();
    list.push({ id, name, desc, price });
    saveAShips(list);
    renderAShipping();
    toast('Método agregado', 'ok');
  }
}

function editAShip(id) {
  const s = getAShips().find(x => x.id === id);
  if (!s) return;
  _editShipId = id;
  if (document.getElementById('shipModal')) {
    document.getElementById('asName')  && (document.getElementById('asName').value  = s.name);
    document.getElementById('asDesc')  && (document.getElementById('asDesc').value  = s.desc);
    document.getElementById('asPrice') && (document.getElementById('asPrice').value = s.price);
    document.getElementById('asId')    && (document.getElementById('asId').value    = s.id);
    openModal('shipModal');
  }
}

function saveShip() {
  const name  = document.getElementById('asName')?.value.trim();
  const desc  = document.getElementById('asDesc')?.value.trim() || '';
  const price = parseInt(document.getElementById('asPrice')?.value) || 0;
  if (!name) { toast('Ingresá un nombre', 'err'); return; }
  const list = getAShips();
  if (_editShipId) {
    const s = list.find(x => x.id === _editShipId);
    if (s) { s.name = name; s.desc = desc; s.price = price; }
    toast('Envío actualizado', 'ok');
  } else {
    const id = document.getElementById('asId')?.value.trim() || 'ship_' + Date.now();
    list.push({ id, name, desc, price });
    toast('Método agregado', 'ok');
  }
  saveAShips(list);
  document.getElementById('shipModal') && closeModal('shipModal');
  renderAShipping();
}

function deleteAShip(id) {
  if (!confirm('¿Eliminar este método?')) return;
  saveAShips(getAShips().filter(x => x.id !== id));
  renderAShipping();
  toast('Eliminado', 'ok');
}

// ── ESTADÍSTICAS ──────────────────────────────────
function renderAStats() {
  const total   = S.orders.reduce((s, o) => s + (o.total || 0), 0);
  const avg     = S.orders.length ? Math.round(total / S.orders.length) : 0;
  const monthly = {};
  S.orders.forEach(o => {
    if (!o.date) return;
    const [d, m, y] = o.date.split('/');
    const k = m + '/' + y;
    monthly[k] = (monthly[k] || 0) + (o.total || 0);
  });
  const catData = {};
  S.orders.forEach(o => (o.items || []).forEach(it => {
    const p = S.prods.find(x => x.id === it.id);
    if (p) catData[p.cat] = (catData[p.cat] || 0) + p.price * (it.qty || 1);
  }));

  document.getElementById('aStatsContent').innerHTML = `
    <div class="astats" style="grid-template-columns:repeat(3,1fr);margin-bottom:24px">
      <div class="astat"><div class="astat-label">Facturación Total</div><div class="astat-val">$${total.toLocaleString('es-AR')}</div></div>
      <div class="astat"><div class="astat-label">Ticket Promedio</div><div class="astat-val">$${avg.toLocaleString('es-AR')}</div></div>
      <div class="astat"><div class="astat-label">Total Pedidos</div><div class="astat-val">${S.orders.length}</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div class="atable-wrap" style="padding:20px">
        <div style="font-size:9px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--txt3);margin-bottom:14px">Ventas por Mes</div>
        ${Object.entries(monthly).map(([k,v]) => `
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line);font-size:12px">
            <span style="color:var(--txt)">${k}</span>
            <span style="color:var(--txt);font-weight:600">$${v.toLocaleString('es-AR')}</span>
          </div>`).join('') || '<div style="color:var(--txt3);font-size:12px;padding:14px 0">Sin datos</div>'}
      </div>
      <div class="atable-wrap" style="padding:20px">
        <div style="font-size:9px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--txt3);margin-bottom:14px">Por Categoría</div>
        ${Object.entries(catData).sort((a,b) => b[1]-a[1]).map(([k,v]) => {
          const pct = total ? Math.round(v/total*100) : 0;
          return `<div style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px">
              <span style="color:var(--txt)">${CATS.find(c=>c.key===k)?.name||k}</span>
              <span style="color:var(--txt2);font-weight:600">$${v.toLocaleString('es-AR')} (${pct}%)</span>
            </div>
            <div style="height:4px;background:var(--bg3);border-radius:2px">
              <div style="height:100%;width:${pct}%;background:var(--txt2);border-radius:2px;transition:width .6s"></div>
            </div>
          </div>`;
        }).join('') || '<div style="color:var(--txt3);font-size:12px">Sin datos</div>'}
      </div>
    </div>`;
}

// ── CONTENIDO ─────────────────────────────────────
function getAContent() {
  return JSON.parse(localStorage.getItem('v_content') || JSON.stringify({
    heroTag:     'Colección 2025 — Disponible Ahora',
    heroH1:      'VESTÍ<br><em>TU HISTORIA</em>',
    heroDesc:    'Ropa urbana de alta calidad.',
    tickerItems: ['Nueva Colección 2025','Envío Gratis +$50.000','Calidad Premium'],
    bannerKicker:'Tiempo Limitado',
    bannerTitle: 'SALE<br><strong>−40%</strong>',
  }));
}

function renderAContent() {
  const c = getAContent();
  document.getElementById('acHeroTag').value  = c.heroTag        || '';
  document.getElementById('acHeroH1').value   = c.heroH1         || '';
  document.getElementById('acHeroDesc').value = c.heroDesc       || '';
  document.getElementById('acTicker').value   = (c.tickerItems || []).join(', ');
  document.getElementById('acBannerK').value  = c.bannerKicker   || '';
  document.getElementById('acBannerT').value  = c.bannerTitle    || '';
}

function saveAdminContent() {
  const c = getAContent();
  c.heroTag      = document.getElementById('acHeroTag').value.trim();
  c.heroH1       = document.getElementById('acHeroH1').value.trim();
  c.heroDesc     = document.getElementById('acHeroDesc').value.trim();
  c.tickerItems  = document.getElementById('acTicker').value.split(',').map(s => s.trim()).filter(Boolean);
  c.bannerKicker = document.getElementById('acBannerK').value.trim();
  c.bannerTitle  = document.getElementById('acBannerT').value.trim();
  localStorage.setItem('v_content', JSON.stringify(c));
  applyContent(c);
  toast('Contenido guardado y aplicado ✓', 'ok');
}

// Aplica el contenido al DOM de la tienda en tiempo real
function applyContent(c) {
  const heroTag = document.querySelector('.hero-tag span');
  if (heroTag && c.heroTag) heroTag.textContent = c.heroTag;

  const heroH1 = document.querySelector('.hero-h1');
  if (heroH1 && c.heroH1) heroH1.innerHTML = c.heroH1;

  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc && c.heroDesc) heroDesc.textContent = c.heroDesc;

  if (c.tickerItems?.length) {
    const track = document.getElementById('tTrack');
    if (track) {
      track.innerHTML = [...c.tickerItems, ...c.tickerItems]
        .map(t => `<div class="t-item">${t}</div>`).join('');
    }
  }

  const fbKicker = document.querySelector('.fb-kicker');
  if (fbKicker && c.bannerKicker) fbKicker.textContent = c.bannerKicker;

  const fbTitle = document.querySelector('.fb-title');
  if (fbTitle && c.bannerTitle) fbTitle.innerHTML = c.bannerTitle;
}

// ── Init contenido al cargar ──────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('v_content');
  if (saved) applyContent(JSON.parse(saved));
});