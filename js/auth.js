// ─── AUTENTICACIÓN ────────────────────────────────

function doLogin() {
  const em = document.getElementById('lEM').value.trim();
  const pw = document.getElementById('lPW').value;
  if (!em.includes('@')) { showFerr('lEMerr', 'Email inválido'); return; }

  // Admin por defecto
  if (em === 'admin@vorte.com' && pw === 'admin123') {
    const u = { id: 'admin', firstName: 'Admin', lastName: 'VORTE', email: em, role: 'admin' };
    S.user = u;
    localStorage.setItem('v_user', JSON.stringify(u));
    closeModal('loginModal');
    toast('Bienvenido, Admin!', 'ok');
    setTimeout(() => sp('admin'), 300);
    return;
  }

  const u = S.users.find(u => u.email === em && u.pw === btoa(pw));
  if (!u) { showFerr('lPWerr', 'Email o contraseña incorrectos'); return; }

  S.user = u;
  localStorage.setItem('v_user', JSON.stringify(u));
  closeModal('loginModal');
  toast(`Bienvenido, ${u.firstName}!`, 'ok');
  renderProfile();
}

function doRegister() {
  const fn = document.getElementById('rFN').value.trim();
  const ln = document.getElementById('rLN').value.trim();
  const em = document.getElementById('rEM').value.trim();
  const pw = document.getElementById('rPW').value;
  const cp = document.getElementById('rCP').value;

  if (!fn || !ln)                        { toast('Completá nombre y apellido', 'err'); return; }
  if (!em.includes('@'))                 { showFerr('rEMerr', 'Email inválido');       return; }
  if (S.users.find(u => u.email === em)) { showFerr('rEMerr', 'Email ya en uso');      return; }
  if (pw.length < 8)                     { showFerr('rPWerr', 'Mínimo 8 caracteres');  return; }
  if (pw !== cp)                         { showFerr('rCPerr', 'No coinciden');          return; }
  if (!document.getElementById('terms').checked) { toast('Aceptá los términos', 'err'); return; }

  const u = {
    id: Date.now(), firstName: fn, lastName: ln,
    email: em, pw: btoa(pw), role: 'user',
    dt: new Date().toLocaleDateString('es-AR')
  };
  S.users.push(u);
  localStorage.setItem('v_users', JSON.stringify(S.users));
  S.user = u;
  localStorage.setItem('v_user', JSON.stringify(u));
  closeModal('registerModal');
  toast(`Bienvenido, ${fn}!`, 'ok');
  renderProfile();
}

function doForgot() {
  const em = document.getElementById('frEM').value.trim();
  if (!em.includes('@')) { toast('Email inválido', 'err'); return; }
  closeModal('forgotModal');
  toast('Link enviado a tu email', 'ok');
}

function doLogout() {
  S.user = null;
  localStorage.removeItem('v_user');
  toast('Sesión cerrada', 'inf');
  sp('home');
}
