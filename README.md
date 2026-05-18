# VORTE — E-Commerce de Ropa Premium

## Estructura del Proyecto

```
vorte/
├── index.html          ← Abrir este archivo en el navegador
├── css/
│   └── styles.css      ← Todos los estilos
├── js/
│   ├── state.js        ← Estado global de la app
│   ├── ui.js           ← UI helpers, toasts, modales, búsqueda
│   ├── products.js     ← Cards de productos y modal de detalle
│   ├── cart.js         ← Carrito de compras y wishlist
│   ├── auth.js         ← Login, registro y logout
│   ├── store.js        ← Tienda, filtros y ordenamiento
│   ├── checkout.js     ← Flujo de compra paso a paso
│   ├── profile.js      ← Perfil de usuario y pedidos
│   ├── admin.js        ← Panel de administración
│   └── router.js       ← Navegación entre páginas e inicialización
└── data/
    └── products.js     ← Datos de productos, categorías y constantes
```

---

## Cómo abrir en VS Code

1. Abrí VS Code
2. **File → Open Folder** → seleccioná la carpeta `vorte`
3. Instalá la extensión **Live Server** (si no la tenés)
4. Click derecho sobre `index.html` → **Open with Live Server**
5. Se abre automáticamente en el navegador

---

## Credenciales de Acceso

| Rol   | Email               | Contraseña |
|-------|---------------------|------------|
| Admin | admin@vorte.com     | admin123   |
| Usuario | Crear una cuenta nueva desde el formulario de registro |

---

## Páginas Disponibles

- **Inicio** — Hero, categorías, productos destacados
- **Tienda** — Grilla completa con filtros
- **Carrito** — Drawer lateral
- **Checkout** — 3 pasos (información, envío, pago)
- **Login / Registro** — Modales
- **Perfil** — Datos, pedidos, seguridad
- **Favoritos** — Wishlist guardada
- **Nosotros** — Historia de la marca
- **Contacto** — Formulario
- **FAQ** — Preguntas frecuentes
- **Admin** — Dashboard, productos, pedidos, usuarios

---

## Cupones de Descuento (para probar en checkout)

| Código      | Descuento |
|-------------|-----------|
| VORTE10     | 10%       |
| VORTE20     | 20%       |
| BIENVENIDO  | 15%       |

---

## Cómo agregar productos

**Opción 1 — Editar directamente:**  
Abrí `data/products.js` y agregá un objeto al array `PRODS` siguiendo el mismo formato.

**Opción 2 — Panel Admin:**  
Iniciá sesión como admin → Panel Admin → Productos → Agregar.  
Los productos nuevos se guardan en `localStorage`.

---

## Tecnologías

- HTML5 + CSS3 + JavaScript vanilla (sin frameworks)
- Google Fonts (Cormorant Garamond + Manrope)
- Imágenes de Unsplash (gratuitas)
- localStorage para persistencia de datos

---

© 2025 VORTE. Todos los derechos reservados.
