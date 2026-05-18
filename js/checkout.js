// ─── CHECKOUT ─────────────────────────────────────

let _ck = 1;

function renderCheckout() {
  if (!S.cart.length) { toast('Carrito vacío', 'err'); sp('home'); return; }
  _ck = 1;
  S.selShip = S.selShip || '';
  updChkSteps();

  const t = cartTotal();
  document.getElementById('ocItems').innerHTML = S.cart.map(it => {
    const p = S.prods.find(x => x.id === it.id);
    if (!p) return '';
    return `
      <div class="ocs-item">
        <img src="${p.imgs[0]}" alt="${p.name}">
        <div class="ocs-info">
          <div class="nm">${p.name} ×${it.qty}</div>
          <div class="mt">Talle: ${it.size}</div>
        </div>
        <div class="ocs-pr">$${(p.price * it.qty).toLocaleString('es-AR')}</div>
      </div>`;
  }).join('');

  document.getElementById('ocSub').textContent   = '$' + t.toLocaleString('es-AR');
  document.getElementById('ocTotal').textContent = '$' + t.toLocaleString('es-AR');

  // Métodos de envío
  document.getElementById('shipMethods').innerHTML = SHIPS.map(m => `
    <div class="ship-opt ${S.selShip === m.id ? 'on' : ''}" onclick="selShip('${m.id}',this)">
      <div class="ship-ico-box">
        <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:var(--txt3);fill:none;stroke-width:1.5">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        </svg>
      </div>
      <div class="ship-info">
        <div class="ship-name">${m.name}</div>
        <div class="ship-desc">${m.desc}</div>
      </div>
      <span class="ship-price">${m.price === 0 ? 'Gratis' : '$' + m.price.toLocaleString('es-AR')}</span>
    </div>`).join('');

  if (S.user) {
    document.getElementById('chkEM').value = S.user.email     || '';
    document.getElementById('chkFN').value = S.user.firstName || '';
    document.getElementById('chkLN').value = S.user.lastName  || '';
  }
}

function selShip(id, el) {
  S.selShip = id;
  document.querySelectorAll('.ship-opt').forEach(d => d.classList.remove('on'));
  el.classList.add('on');
  const m = SHIPS.find(x => x.id === id);
  document.getElementById('ocShip').textContent =
    m.price === 0 ? 'Gratis' : '$' + m.price.toLocaleString('es-AR');
  recalcOC();
}

function recalcOC() {
  const ship  = SHIPS.find(m => m.id === S.selShip);
  const total = cartTotal() - S.discount + (ship?.price || 0);
  document.getElementById('ocTotal').textContent = '$' + Math.max(0, total).toLocaleString('es-AR');
}

function applyCoupon() {
  const code = document.getElementById('couponIn').value.toUpperCase();
  const coupons = { VORTE10: 0.10, VORTE20: 0.20, BIENVENIDO: 0.15 };
  if (coupons[code]) {
    S.discount = Math.round(cartTotal() * coupons[code]);
    document.getElementById('ocDiscRow').style.display = 'flex';
    document.getElementById('ocDisc').textContent = '-$' + S.discount.toLocaleString('es-AR');
    recalcOC();
    toast('Cupón aplicado: ' + Math.round(coupons[code] * 100) + '% descuento', 'ok');
  } else {
    toast('Cupón inválido', 'err');
  }
}

function fmtCard(inp) {
  inp.value = inp.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim();
}

function nxtChk() {
  if (_ck === 1) {
    if (!document.getElementById('chkFN').value || !document.getElementById('chkEM').value) {
      toast('Completá los campos requeridos', 'err');
      return;
    }
  }
  if (_ck === 2) {
    if (!S.selShip) {
      toast('Seleccioná un método de envío', 'err');
      return;
    }
    // Si es envío (no retiro), ir directo a Mercado Pago
    if (S.selShip !== 'pick') {
      pagarConMP();
      return;
    }
  }
  _ck++;
  updChkSteps();

  // Si llegamos al paso 3, renderizar las opciones de pago para retiro
  if (_ck === 3) {
    renderPayStep();
  }
}

function prvChk() { _ck = Math.max(1, _ck - 1); updChkSteps(); }

function updChkSteps() {
  ['chkP1','chkP2','chkP3','chkOK'].forEach((id, i) => {
    document.getElementById(id).style.display = (i + 1 === _ck) ? 'block' : 'none';
  });
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById('chkS' + i);
    el.className = 'step-item' + (i === _ck ? ' on' : i < _ck ? ' done' : '');
  }
}

/* ── PASO 3 — Renderiza opciones de pago según envío ── */
function renderPayStep() {
  const container = document.getElementById('payStepContent');
  if (!container) return;

  // Solo llega acá si es retiro en tienda → mostrar MP o Efectivo
  container.innerHTML = `
    <h3>Método de Pago</h3>
    <p style="font-size:12px;color:var(--txt3);margin-bottom:16px">Retiro en tienda — elegí cómo pagar:</p>

    <div class="pay-options">
      <div class="ship-opt" onclick="selectPayMethod('mp', this)">
        <div class="ship-ico-box">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:var(--txt3);fill:none;stroke-width:1.5">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
          </svg>
        </div>
        <div class="ship-info">
          <div class="ship-name">Mercado Pago</div>
          <div class="ship-desc">Pagá online con tarjeta, débito o saldo MP</div>
        </div>
      </div>

      <div class="ship-opt" onclick="selectPayMethod('cash', this)">
        <div class="ship-ico-box">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke:var(--txt3);fill:none;stroke-width:1.5">
            <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        </div>
        <div class="ship-info">
          <div class="ship-name">Efectivo</div>
          <div class="ship-desc">Pagás al retirar en el local</div>
        </div>
      </div>
    </div>

    <!-- Sección efectivo (oculta por defecto) -->
    <div id="cashSection" style="display:none;margin-top:20px;">
      <div class="fg">
        <label>Dinero recibido</label>
        <input type="number" id="cashReceived" placeholder="Ej: 50000" oninput="calcChange()">
      </div>
      <p id="changeResult" style="margin-top:10px;font-size:13px;"></p>
    </div>

    <!-- Info MP (oculta por defecto) -->
    <div id="mpSection" style="display:none;margin-top:20px;">
      <p style="font-size:13px;color:var(--txt3);text-align:center;">
        Serás redirigido a Mercado Pago al confirmar el pedido.
      </p>
    </div>
  `;

  S.selPay = '';
}

let _selectedPayMethod = '';

function selectPayMethod(method, el) {
  _selectedPayMethod = method;
  // Visual toggle
  document.querySelectorAll('#payStepContent .ship-opt').forEach(d => d.classList.remove('on'));
  el.classList.add('on');

  const cashSec = document.getElementById('cashSection');
  const mpSec   = document.getElementById('mpSection');

  if (method === 'cash') {
    cashSec.style.display = 'block';
    mpSec.style.display   = 'none';
  } else {
    cashSec.style.display = 'none';
    mpSec.style.display   = 'block';
  }
}

function calcChange() {
  const totalText = document.getElementById('ocTotal').innerText;
  const total = Number(totalText.replace('$','').replace(/\./g,'').replace(',',''));
  const received = Number(document.getElementById('cashReceived').value);
  const result = document.getElementById('changeResult');
  if (!received) { result.innerHTML = ''; return; }
  if (received < total) {
    result.innerHTML = `<span style="color:#f87171">Faltan $${(total - received).toLocaleString('es-AR')}</span>`;
    return;
  }
  const change = received - total;
  result.innerHTML = change === 0
    ? '<span style="color:#4ade80">Pago exacto.</span>'
    : `<span style="color:#4ade80">Vuelto: $${change.toLocaleString('es-AR')}</span>`;
}

/* ── CONFIRMAR PEDIDO ── */
function placeOrder() {
  // Si es retiro, necesita método de pago seleccionado
  if (S.selShip === 'pick') {
    if (!_selectedPayMethod) {
      toast('Seleccioná un método de pago', 'err');
      return;
    }
    // MP → redirigir
    if (_selectedPayMethod === 'mp') {
      pagarConMP();
      return;
    }
    // Efectivo → validar
    if (_selectedPayMethod === 'cash') {
      const totalText = document.getElementById('ocTotal').innerText;
      const total = Number(totalText.replace('$','').replace(/\./g,'').replace(',',''));
      const received = Number(document.getElementById('cashReceived').value);
      if (!received)        { toast('Ingresá el dinero recibido', 'err'); return; }
      if (received < total) { toast('El dinero recibido es insuficiente', 'err'); return; }
    }
  }

  // Crear pedido
  const n = 'VRT-' + Date.now().toString().slice(-6);
  document.getElementById('ordNum').textContent = n;

  const ship = SHIPS.find(m => m.id === S.selShip);
  const finalTotal = Math.max(0, cartTotal() - S.discount + (ship?.price || 0));

  const order = {
    id: n,
    date: new Date().toLocaleDateString('es-AR'),
    total: finalTotal,
    status: 'processing',
    payment: _selectedPayMethod || 'mercadopago',
    shipping: S.selShip,
    items: [...S.cart],
    uid: S.user?.id,
    customer: `${document.getElementById('chkFN')?.value || ''} ${document.getElementById('chkLN')?.value || ''}`.trim()
  };

  S.orders.unshift(order);
  localStorage.setItem('v_orders', JSON.stringify(S.orders));
  S.cart = [];
  S.discount = 0;
  _selectedPayMethod = '';
  saveC();
  updCartUI();
  _ck = 4;
  updChkSteps();
  toast('Pedido confirmado!', 'ok');
}

// ── MERCADO PAGO ───────────────────────────────────────────
async function pagarConMP() {
  const ship  = SHIPS.find(m => m.id === S.selShip);
  const items = S.cart.map(it => {
    const p = S.prods.find(x => x.id === it.id);
    return {
      id:       String(it.id),
      name:     p ? p.name : 'Producto VORTE',
      price:    p ? p.price : cartTotal(),
      quantity: it.qty || 1,
    };
  });

  // Agregar envío como item si tiene costo
  if (ship && ship.price > 0) {
    items.push({
      id:       'shipping',
      name:     ship.name,
      price:    ship.price,
      quantity: 1,
    });
  }

  const name  = (document.getElementById('chkFN').value + ' ' + document.getElementById('chkLN').value).trim();
  const email = document.getElementById('chkEM').value;

  try {
    toast('Conectando con Mercado Pago...', 'ok');

    const res = await fetch('http://localhost:3000/create_preference', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items,
        payer: { name, email },
        back_urls: {
          success: window.location.origin + '/index.html?pago=aprobado',
          failure: window.location.origin + '/index.html?pago=rechazado',
          pending: window.location.origin + '/index.html?pago=pendiente',
        }
      })
    });

    if (!res.ok) throw new Error('Error del servidor: ' + res.status);
    const data = await res.json();
    if (!data.sandbox_init_point) throw new Error('No se recibió URL de pago');
    window.location.href = data.sandbox_init_point;

  } catch (err) {
    toast('Error al conectar con Mercado Pago: ' + err.message, 'err');
    console.error('MP Error:', err);
  }
}

// ── Detecta resultado cuando MP redirige de vuelta ─────────
(function checkMPResult() {
  const pago = new URLSearchParams(window.location.search).get('pago');
  if (!pago) return;
  window.history.replaceState({}, document.title, window.location.pathname);
  if (pago === 'aprobado') {
    setTimeout(() => {
      if (typeof S !== 'undefined') {
        S.cart = []; S.discount = 0;
        if (typeof saveC === 'function') saveC();
        if (typeof updCartUI === 'function') updCartUI();
      }
      toast('✅ ¡Pago aprobado! Gracias por tu compra.', 'ok');
      if (typeof sp === 'function') sp('home');
    }, 300);
  } else if (pago === 'rechazado') {
    setTimeout(() => toast('❌ Pago rechazado. Intentá con otro método.', 'err'), 300);
  } else if (pago === 'pendiente') {
    setTimeout(() => toast('⏳ Pago pendiente. Te avisaremos cuando se confirme.', 'ok'), 300);
  }
})();