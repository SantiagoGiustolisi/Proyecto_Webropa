  // ─── ROUTER Y NAVEGACIÓN ──────────────────────────

  function sp(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + page) || document.getElementById('page-404');
    el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Hooks por página
    if (page === 'profile') {
      if (!S.user) { openModal('loginModal'); return; }
      renderProfile();
    }
    if (page === 'orders') {
      if (!S.user) { openModal('loginModal'); return; }
      renderOrders();
    }
    if (page === 'admin') {
      if (!S.user || S.user.role !== 'admin') { toast('Acceso denegado', 'err'); return; }
      renderAdminAll();
    }
    if (page === 'wishlist')  renderWish();
    if (page === 'checkout')  renderCheckout();
    if (page === 'store')     renderStore();

    closeMob();
  }

  function authOrGo(page) {
    if (!S.user) openModal('loginModal');
    else sp(page);
  }

  // ─── INIT ─────────────────────────────────────────
  window.onload = () => {
    // Loader
    setTimeout(() => {
      document.getElementById('loader').classList.add('out');
      setTimeout(() => document.getElementById('loader').style.display = 'none', 600);
    }, 2300);

    // Render inicial
    renderCats();
    renderFeatured();
    renderNew();
    buildFilters();
    renderStore();
    renderFAQ();
    renderAdminAll();
    setupReveal();
    setupNav();
    initTheme();

    if (S.user) renderProfile();

    // Datos de demo
    if (!S.orders.length) {
      S.orders = [
        {
          id: 'VRT-001234', date: '12/04/2025', total: 73000, status: 'delivered',
          items: [{ id: 1, size: 'M', color: '#2c2c2c', qty: 1 }],
          uid: null, customer: 'Demo User'
        },
        {
          id: 'VRT-002345', date: '28/04/2025', total: 58000, status: 'shipped',
          items: [{ id: 6, size: '40', color: '#f5f0e8', qty: 1 }],
          uid: null, customer: 'Demo User'
        }
      ];
      localStorage.setItem('v_orders', JSON.stringify(S.orders));
    }

    // Badges iniciales
    const wp = document.getElementById('wPip');
    wp.textContent   = S.wish.length;
    wp.style.display = S.wish.length ? 'flex' : 'none';
    updCartUI();
  };

  // FAQ
  function renderFAQ() {
    document.getElementById('faqList').innerHTML = FAQS_DATA.map(f => `
      <div class="faq" onclick="this.classList.toggle('on')">
        <div class="faq-q">${f.q}<span class="faq-icon">+</span></div>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>`).join('');
  }
