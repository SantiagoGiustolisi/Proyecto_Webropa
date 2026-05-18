// ─── UI HELPERS ───────────────────────────────────

/* TOAST */
function toast(msg, type = 'inf') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-dot"></span>${msg}`;
  document.getElementById('toasts').appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3200);
}

/* MODALS */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function closeModalOuter(e, id) { if (e.target === document.getElementById(id)) closeModal(id); }
function swModal(a, b)  { closeModal(a); openModal(b); }

/* NAV SCROLL */
function setupNav() {
  window.addEventListener('scroll', () =>
    document.getElementById('nav').classList.toggle('scrolled', scrollY > 36)
  );
}

/* MOBILE MENU */
function toggleMob() {
  document.getElementById('burgerBtn').classList.toggle('open');
  document.getElementById('mobMenu').classList.toggle('open');
}
function closeMob() {
  document.getElementById('burgerBtn').classList.remove('open');
  document.getElementById('mobMenu').classList.remove('open');
}

/* THEME */
function toggleTheme() {
  document.body.classList.toggle('light');
  document.getElementById('themeBtn').classList.toggle('on');
  localStorage.setItem('v_theme', document.body.classList.contains('light') ? 'light' : 'dark');
}
function initTheme() {
  if (localStorage.getItem('v_theme') === 'light') {
    document.body.classList.add('light');
    document.getElementById('themeBtn').classList.add('on');
  }
}

/* SEARCH */
function doSearch(q) {
  const hits = document.getElementById('searchHits');
  if (!q || q.length < 2) { hits.innerHTML = ''; return; }
  const res = S.prods
    .filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.brand.toLowerCase().includes(q.toLowerCase()) ||
      p.cat.toLowerCase().includes(q.toLowerCase())
    )
    .slice(0, 6);
  hits.innerHTML = res.map(p => `
    <div class="shit" onclick="closeSearch2();openProd(${p.id})">
      <img src="${p.imgs[0]}" alt="${p.name}">
      <div>
        <div class="shn">${p.name}</div>
        <div class="shp">$${p.price.toLocaleString('es-AR')}</div>
      </div>
    </div>`).join('');
}
function closeSearch(e) {
  if (e.target === document.getElementById('searchVeil')) closeSearch2();
}
function closeSearch2() {
  document.getElementById('searchVeil').classList.remove('open');
  document.getElementById('searchField').value = '';
  document.getElementById('searchHits').innerHTML = '';
}

/* SCROLL REVEAL */
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('vis'); io.unobserve(x.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* FORM HELPERS */
function showFerr(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('on');
  setTimeout(() => el.classList.remove('on'), 3000);
}

/* MISC */
function doNL() {
  const em = document.getElementById('nlEmail').value.trim();
  if (!em.includes('@')) { toast('Email inválido', 'err'); return; }
  document.getElementById('nlEmail').value = '';
  toast('Suscripción exitosa! 10% OFF en tu próxima compra', 'ok');
}
function sendContact() {
  const n = document.getElementById('cName').value.trim();
  const e = document.getElementById('cEmail').value.trim();
  const m = document.getElementById('cMsg').value.trim();
  if (!n || !e || !m) { toast('Completá todos los campos', 'err'); return; }
  ['cName','cEmail','cMsg'].forEach(id => document.getElementById(id).value = '');
  toast('Mensaje enviado. Te contactamos pronto!', 'ok');
}

/* KEYBOARD */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-veil.open').forEach(m => m.classList.remove('open'));
    closeSearch2();
  }
});
