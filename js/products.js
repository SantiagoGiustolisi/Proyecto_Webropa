// ─── PRODUCTOS ────────────────────────────────────

/* SVG corazón */
function svgHeart(filled) {
  return `<svg viewBox="0 0 24 24" style="width:15px;height:15px;stroke:currentColor;fill:${filled ? 'currentColor' : 'none'};stroke-width:1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>`;
}

/* CARD */
function pCard(p) {
  const w    = S.wish.includes(p.id);
  const disc = p.og ? Math.round((1 - p.price / p.og) * 100) : 0;
  return `
  <div class="pcard reveal" onclick="openProd(${p.id})">
    <div class="pcard-img">
      <img src="${p.imgs[0]}" alt="${p.name}" loading="lazy">
      <div class="pcard-badges">
        ${p.badge === 'new'  ? '<span class="badge badge-new">Nuevo</span>'   : ''}
        ${p.badge === 'sale' ? '<span class="badge badge-sale">Sale</span>'   : ''}
        ${p.stock === 0      ? '<span class="badge badge-out">Agotado</span>' : ''}
      </div>
      <div class="pcard-quick" onclick="event.stopPropagation()">
        <div class="pcard-q-inner">
          <button class="btn pcard-wish-btn ${w ? 'on' : ''}"
            onclick="toggleWish(${p.id}, this)"
            style="color:${w ? 'var(--txt)' : 'var(--txt3)'}">
            ${svgHeart(w)}
          </button>
          <button class="btn btn-w" style="flex:1;justify-content:center;padding:11px 14px;font-size:9px"
            onclick="quickCart(${p.id})">
            Agregar
          </button>
        </div>
      </div>
    </div>
    <div class="pcard-body">
      <div class="pcard-brand">${p.brand}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-price">
        <span class="price-now">$${p.price.toLocaleString('es-AR')}</span>
        ${p.og ? `<span class="price-was">$${p.og.toLocaleString('es-AR')}</span>
                  <span class="price-pct">−${disc}%</span>` : ''}
      </div>
      <div class="pcard-dots">
        ${p.colors.slice(0,4).map(c => `<span class="cdot" style="background:${c}"></span>`).join('')}
      </div>
      <div class="pcard-stars">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}</span>
        <span class="rcount">(${p.reviews})</span>
      </div>
    </div>
  </div>`;
}

/* RENDER GRIDS */
function renderFeatured() {
  document.getElementById('featGrid').innerHTML =
    S.prods.filter(p => p.rating >= 4.6).slice(0, 8).map(pCard).join('');
  setupReveal();
}
function renderNew() {
  document.getElementById('newGrid').innerHTML =
    S.prods.filter(p => p.isNew || p.badge === 'new').slice(0, 4).map(pCard).join('');
  setupReveal();
}

/* CATEGORIES */
function renderCats() {
  document.getElementById('catsGrid').innerHTML = CATS.map(c => `
    <div class="cat reveal" onclick="fc('${c.key}')">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="cat-body">
        <div class="cat-name">${c.name}</div>
        <div class="cat-count">${c.cnt} prendas</div>
      </div>
    </div>`).join('');
}

/* PRODUCT DETAIL MODAL */
function openProd(id) {
  const p = S.prods.find(x => x.id === id);
  if (!p) return;
  const w    = S.wish.includes(p.id);
  const disc = p.og ? Math.round((1 - p.price / p.og) * 100) : 0;
  const revs = [
    { au: "María G.",     rt: 5, dt: "15 Mar 2025", tx: "Excelente calidad, el talle es exacto."     },
    { au: "Lucas P.",     rt: 4, dt: "2 Abr 2025",  tx: "Muy buena prenda, material de primera."    },
    { au: "Valentina R.", rt: 5, dt: "22 Abr 2025", tx: "Hermosa! Exactamente como en las fotos."   },
  ];

  document.getElementById('prodModalBox').innerHTML = `
    <div class="modal-x" onclick="closeModal('prodModal')">✕</div>
    <div class="pdetail-grid">
      <div class="pdetail-gal">
        <div class="pdetail-main"><img src="${p.imgs[0]}" id="pmImg" alt="${p.name}"></div>
        <div class="pdetail-thumbs">
          ${p.imgs.map((img, i) => `
            <img src="${img}" class="${i === 0 ? 'on' : ''}" onclick="chgImg('${img}', this)">`
          ).join('')}
        </div>
      </div>
      <div class="pdetail-info">
        <div class="pi-brand">${p.brand}</div>
        <div class="pi-name">${p.name}</div>
        <div class="pi-prices">
          <span class="pi-price">$${p.price.toLocaleString('es-AR')}</span>
          ${p.og ? `<span class="pi-was">$${p.og.toLocaleString('es-AR')}</span>
                    <span class="pi-off">−${disc}%</span>` : ''}
        </div>
        <div class="pi-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
          <span style="font-size:12px;color:var(--txt3)">${p.rating} · ${p.reviews} reseñas</span>
          <span class="pi-stock" style="color:${p.stock > 0 ? '#4ade80' : '#f87171'}">
            ${p.stock > 0 ? `En stock (${p.stock})` : 'Agotado'}
          </span>
        </div>
        <p class="pi-desc">${p.desc}</p>

        <div class="pi-slabel"><span>Color</span></div>
        <div class="clr-opts">
          ${p.colors.map((c, i) => `
            <div class="clr-opt">
              <input type="radio" name="pc_${p.id}" id="pc${i}" value="${c}" ${i === 0 ? 'checked' : ''}>
              <label for="pc${i}"><span style="background:${c}"></span></label>
            </div>`).join('')}
        </div>

        <div class="pi-slabel"><span>Talle</span><a>Guía de talles</a></div>
        <div class="sz-opts">
          ${p.sizes.map((s, i) =>
            `<button class="sz-btn ${i === 0 ? 'on' : ''}" onclick="selSz(this)">${s}</button>`
          ).join('')}
        </div>

        <div class="qty-row">
          <div class="qty-ctrl">
            <button onclick="qtyChg(${p.id}, -1)">−</button>
            <input type="number" id="qty_${p.id}" value="1" min="1" max="${p.stock}" readonly>
            <button onclick="qtyChg(${p.id}, 1)">+</button>
          </div>
          <span class="qty-max">máx. ${p.stock}</span>
        </div>

        <div class="pi-actions">
          <button class="btn btn-w pi-cart" onclick="addFromDetail(${p.id})"
            ${p.stock === 0 ? 'disabled style="opacity:.35;cursor:not-allowed"' : ''}>
            Agregar al Carrito
          </button>
          <button class="pi-wish-btn btn ${w ? 'on' : ''}" id="pw_${p.id}"
            onclick="toggleWish(${p.id}, this)"
            style="color:${w ? 'var(--txt)' : 'var(--txt3)'}">
            ${svgHeart(w)}
          </button>
        </div>

        <div style="padding-top:22px">
          <div class="pi-tabs-nav">
            <button class="pi-tab on"  onclick="piTab(this,'ptb_det_${p.id}')">Detalles</button>
            <button class="pi-tab"     onclick="piTab(this,'ptb_rev_${p.id}')">Reseñas (${p.reviews})</button>
            <button class="pi-tab"     onclick="piTab(this,'ptb_shp_${p.id}')">Envío</button>
          </div>
          <div class="pi-tab-body on" id="ptb_det_${p.id}">
            <ul style="padding-left:16px;line-height:2.1">
              <li>Material: Algodón 100% premium</li>
              <li>Corte: Oversized / Regular fit</li>
              <li>Lavado: Máquina 30°C</li>
              <li>Origen: Diseño y confección Argentina</li>
            </ul>
          </div>
          <div class="pi-tab-body" id="ptb_rev_${p.id}">
            ${revs.map(r => `
              <div class="review">
                <div class="rv-head">
                  <span class="rv-author">${r.au}</span>
                  <span class="rv-date">${r.dt}</span>
                </div>
                <div class="stars">${'★'.repeat(r.rt)}${'☆'.repeat(5 - r.rt)}</div>
                <p style="font-size:12px;color:var(--txt3);margin-top:5px">${r.tx}</p>
              </div>`).join('')}
          </div>
          <div class="pi-tab-body" id="ptb_shp_${p.id}">
            <p>Estándar: 3–7 días hábiles (Gratis +$50.000)<br><br>
               Express: 24–48hs ($1.500)<br><br>
               Retiro en tienda: 2hs (Gratis)</p>
          </div>
        </div>
      </div>
    </div>`;
  openModal('prodModal');
}

/* HELPERS */
function chgImg(src, el) {
  document.getElementById('pmImg').src = src;
  document.querySelectorAll('.pdetail-thumbs img').forEach(i => i.classList.remove('on'));
  el.classList.add('on');
}
function selSz(btn) {
  btn.closest('.sz-opts').querySelectorAll('.sz-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}
function qtyChg(id, d) {
  const inp = document.getElementById('qty_' + id);
  if (!inp) return;
  const p = S.prods.find(x => x.id === id);
  inp.value = Math.max(1, Math.min(parseInt(inp.value) + d, p.stock));
}
function piTab(btn, tid) {
  btn.closest('.pdetail-info').querySelectorAll('.pi-tab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  btn.closest('.pdetail-info').querySelectorAll('.pi-tab-body').forEach(b => b.classList.remove('on'));
  document.getElementById(tid)?.classList.add('on');
}
function addFromDetail(id) {
  const p = S.prods.find(x => x.id === id);
  if (!p || !p.stock) return;
  const sz = document.querySelector('#prodModalBox .sz-btn.on');
  const cl = document.querySelector(`input[name="pc_${id}"]:checked`);
  addToCart(
    id,
    sz ? sz.textContent : p.sizes[0],
    cl ? cl.value : p.colors[0],
    parseInt(document.getElementById('qty_' + id)?.value || 1)
  );
  closeModal('prodModal');
}
