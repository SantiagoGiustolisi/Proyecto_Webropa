// ─── TIENDA Y FILTROS ─────────────────────────────

function buildFilters() {
  // Categorías
  const cats = [...new Set(S.prods.map(p => p.cat))];
  document.getElementById('fCats').innerHTML = cats.map(c => `
    <div class="fcheck">
      <input type="checkbox" id="fc_${c}" value="${c}" onchange="updCatF()">
      <span>${CATS.find(x => x.key === c)?.name || c}</span>
      <span class="cnt">${S.prods.filter(p => p.cat === c).length}</span>
    </div>`).join('');

  // Talles
  document.getElementById('fSizes').innerHTML =
    ['XS','S','M','L','XL','XXL','36','37','38','39','40','41']
      .map(s => `<div class="fsz" onclick="togSzF('${s}',this)">${s}</div>`)
      .join('');

  // Marcas
  const brands = [...new Set(S.prods.map(p => p.brand))];
  document.getElementById('fBrands').innerHTML = brands.map(b => `
    <div class="fcheck">
      <input type="checkbox" id="fb_${b}" value="${b}" onchange="updBrandF()">
      <span>${b}</span>
    </div>`).join('');
}

function updCatF() {
  S.filters.cats = [...document.querySelectorAll('#fCats input:checked')].map(i => i.value);
  renderStore();
}
function updBrandF() {
  S.filters.brands = [...document.querySelectorAll('#fBrands input:checked')].map(i => i.value);
  renderStore();
}
function togSzF(s, el) {
  el.classList.toggle('on');
  if (!S.filters.sizes) S.filters.sizes = [];
  const idx = S.filters.sizes.indexOf(s);
  idx >= 0 ? S.filters.sizes.splice(idx, 1) : S.filters.sizes.push(s);
  renderStore();
}
function updatePF(v) {
  S.filters.maxP = parseInt(v);
  document.getElementById('fPriceVal').textContent = '$' + parseInt(v).toLocaleString('es-AR');
  renderStore();
}
function clearF() {
  S.filters = { cats: [], sizes: [], maxP: 200000, brands: [] };
  document.getElementById('fPrice').value = 200000;
  document.getElementById('fPriceVal').textContent = '$200.000';
  document.querySelectorAll('#fCats input, #fBrands input').forEach(i => i.checked = false);
  document.querySelectorAll('.fsz').forEach(b => b.classList.remove('on'));
  renderStore();
}

function filteredProds() {
  let ps = [...S.prods];
  if (S.filters.cats?.length)   ps = ps.filter(p => S.filters.cats.includes(p.cat));
  if (S.filters.sizes?.length)  ps = ps.filter(p => p.sizes.some(s => S.filters.sizes.includes(s)));
  ps = ps.filter(p => p.price <= S.filters.maxP);
  if (S.filters.brands?.length) ps = ps.filter(p => S.filters.brands.includes(p.brand));

  const sort = document.getElementById('storeSort')?.value || 'feat';
  if      (sort === 'asc')  ps.sort((a, b) => a.price   - b.price);
  else if (sort === 'desc') ps.sort((a, b) => b.price   - a.price);
  else if (sort === 'new')  ps.sort((a, b) => b.isNew   - a.isNew);
  else if (sort === 'rate') ps.sort((a, b) => b.rating  - a.rating);
  return ps;
}

function renderStore() {
  const ps = filteredProds();
  document.getElementById('storeCount').textContent =
    `${ps.length} producto${ps.length !== 1 ? 's' : ''}`;
  document.getElementById('storeGrid').innerHTML = ps.length
    ? ps.map(pCard).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:80px 20px">
         <div style="font-size:14px;color:var(--txt3);margin-bottom:20px">
           No se encontraron productos con estos filtros
         </div>
         <button class="btn btn-o btn-sm" onclick="clearF()">Limpiar Filtros</button>
       </div>`;
  setupReveal();
}

function fc(cat) {
  S.filters.cats = [cat];
  document.getElementById('storeH').textContent = CATS.find(c => c.key === cat)?.name || 'Tienda';
  sp('store');
}
