// ─── PERFIL Y PEDIDOS ─────────────────────────────

function renderProfile() {
  if (!S.user) return;
  const ini = (S.user.firstName?.charAt(0) || 'V') + (S.user.lastName?.charAt(0) || '');
  document.getElementById('pAva').textContent  = ini.toUpperCase();
  document.getElementById('pName').textContent = `${S.user.firstName} ${S.user.lastName}`;
  document.getElementById('pMail').textContent = S.user.email;
  document.getElementById('pFN').value  = S.user.firstName || '';
  document.getElementById('pLN').value  = S.user.lastName  || '';
  document.getElementById('pEM').value  = S.user.email     || '';
  document.getElementById('pTEL').value = S.user.phone     || '';
  renderPOrders();
}

function showPS(sec) {
  document.querySelectorAll('.psec').forEach(s => s.classList.remove('on'));
  document.getElementById('psec-' + sec)?.classList.add('on');
  document.querySelectorAll('.profile-nav').forEach(n => n.classList.remove('on'));
  event.currentTarget.classList.add('on');
}

function renderPOrders() {
  const uo = S.orders.filter(o => o.uid === S.user.id);
  document.getElementById('pOrders').innerHTML = uo.length
    ? uo.map(renderOrdCard).join('')
    : `<div style="text-align:center;padding:48px;color:var(--txt3)">
         <div style="font-size:13px;margin-bottom:16px">Sin pedidos todavía</div>
         <button class="btn btn-w btn-sm" onclick="sp('store')">Ir a la Tienda</button>
       </div>`;
}

function renderOrders() {
  const uo = S.user ? S.orders.filter(o => o.uid === S.user.id) : [];
  document.getElementById('ordersContent').innerHTML = uo.length
    ? uo.map(renderOrdCard).join('')
    : `<div style="text-align:center;padding:80px;color:var(--txt3)">Sin pedidos todavía</div>`;
}

function renderOrdCard(o) {
  const sc = { processing:'st-pro', delivered:'st-del', shipped:'st-shi', cancelled:'st-can' };
  const sl = { processing:'Procesando', delivered:'Entregado', shipped:'En camino', cancelled:'Cancelado' };
  const imgs = o.items.slice(0, 4).map(it => {
    const p = S.prods.find(x => x.id === it.id);
    return p ? `<img src="${p.imgs[0]}" class="ord-img" alt="${p.name}">` : '';
  }).join('');

  return `
    <div class="order-row">
      <div class="order-row-head">
        <div>
          <div class="ord-id">${o.id}</div>
          <div class="ord-date">${o.date}</div>
        </div>
        <span class="ord-status ${sc[o.status] || 'st-pro'}">${sl[o.status] || 'Procesando'}</span>
      </div>
      <div class="ord-imgs">${imgs}</div>
      <div class="ord-foot">
        <span class="ord-total">$${o.total.toLocaleString('es-AR')}</span>
        <button class="btn btn-o btn-sm">Ver Detalle</button>
      </div>
    </div>`;
}

function saveProfile() {
  S.user.firstName = document.getElementById('pFN').value;
  S.user.lastName  = document.getElementById('pLN').value;
  S.user.phone     = document.getElementById('pTEL').value;
  localStorage.setItem('v_user', JSON.stringify(S.user));
  const idx = S.users.findIndex(u => u.id === S.user.id);
  if (idx >= 0) {
    S.users[idx] = { ...S.users[idx], ...S.user };
    localStorage.setItem('v_users', JSON.stringify(S.users));
  }
  renderProfile();
  toast('Perfil actualizado', 'ok');
}

function changePass() {
  const cp  = document.getElementById('pCP').value;
  const np  = document.getElementById('pNP').value;
  const cnp = document.getElementById('pCNP').value;
  if (!cp)         { toast('Ingresá la contraseña actual', 'err'); return; }
  if (np.length<8) { toast('Mínimo 8 caracteres', 'err');          return; }
  if (np !== cnp)  { toast('No coinciden', 'err');                  return; }
  toast('Contraseña actualizada', 'ok');
  ['pCP','pNP','pCNP'].forEach(id => document.getElementById(id).value = '');
}
