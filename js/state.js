// ─── ESTADO GLOBAL ───────────────────────────────

// Versión del sistema de datos.
// Si cambiás este número, todos los navegadores resetean
// los productos a los originales del archivo la próxima vez que carguen.
const DATA_VERSION = '2';

if (localStorage.getItem('v_data_version') !== DATA_VERSION) {
  localStorage.removeItem('v_prods_all');
  localStorage.removeItem('v_extra');
  localStorage.removeItem('v_prods_edits');
  localStorage.setItem('v_data_version', DATA_VERSION);
}

function loadProds() {
  const saved = localStorage.getItem('v_prods_all');
  if (saved) {
    return JSON.parse(saved);
  }
  // Primera vez: copiar productos del archivo a localStorage
  const initial = JSON.parse(JSON.stringify(PRODS));
  localStorage.setItem('v_prods_all', JSON.stringify(initial));
  return initial;
}

const S = {
  cart:    JSON.parse(localStorage.getItem('v_cart')   || '[]'),
  wish:    JSON.parse(localStorage.getItem('v_wish')   || '[]'),
  user:    JSON.parse(localStorage.getItem('v_user')   || 'null'),
  users:   JSON.parse(localStorage.getItem('v_users')  || '[]'),
  orders:  JSON.parse(localStorage.getItem('v_orders') || '[]'),
  prods:   loadProds(),
  filters: { cats: [], sizes: [], maxP: 200000, brands: [] },
  selShip: 'std',
  selPay:  'card',
  discount: 0,
};