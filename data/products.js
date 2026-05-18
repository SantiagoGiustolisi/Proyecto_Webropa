// ─── PRODUCTOS — editá las URLs de imagen acá ───
const PRODS = [
  {
    id: 1,
    name: "Campera Oversize Vintage",
    brand: "VORTE",
    cat: "mujer",
    price: 45000,
    og: 65000,
    colors: ["#2c2c2c", "#8b5e3c", "#c4a882"],
    sizes: ["XS", "S", "M", "L", "XL"],
    imgs: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=85",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=85",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=85"
    ],
    rating: 4.8, reviews: 124, badge: "sale", stock: 15,
    desc: "Campera oversize con estética vintage. Confeccionada en tela de alta calidad con detalles únicos.",
    isNew: false
  },
  {
    id: 2,
    name: "Pantalón Cargo Premium",
    brand: "VORTE",
    cat: "hombre",
    price: 32000,
    og: null,
    colors: ["#1a1a1a", "#4a4a3a", "#7a6a5a"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    imgs: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=700&q=85",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&q=85"
    ],
    rating: 4.6, reviews: 89, badge: "new", stock: 28,
    desc: "Pantalón cargo con múltiples bolsillos y corte relajado.",
    isNew: true
  },
  {
    id: 3,
    name: "Remera Tie-Dye Art",
    brand: "VORTE",
    cat: "mujer",
    price: 18000,
    og: null,
    colors: ["#c4845c", "#9a7bb5", "#5a8a9a"],
    sizes: ["XS", "S", "M", "L"],
    imgs: [
      "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=85"
    ],
    rating: 4.5, reviews: 67, badge: "new", stock: 40,
    desc: "Remera tie-dye artesanal. Algodón 100% premium.",
    isNew: true
  },
  {
    id: 4,
    name: "Buzo Hoodie Essential",
    brand: "VORTE",
    cat: "hombre",
    price: 28000,
    og: 35000,
    colors: ["#2a2a2a", "#e8e0d0", "#5a5a7a"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    imgs: [
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=85",
      "https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=700&q=85"
    ],
    rating: 4.9, reviews: 203, badge: "sale", stock: 22,
    desc: "Buzo hoodie con capucha ajustable y tela interior suave.",
    isNew: false
  },
  {
    id: 5,
    name: "Minifalda Plisada Urban",
    brand: "VORTE",
    cat: "mujer",
    price: 22000,
    og: null,
    colors: ["#1a1a1a", "#8b1a1a", "#1a3a6a"],
    sizes: ["XS", "S", "M", "L"],
    imgs: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700&q=85",
      "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=700&q=85"
    ],
    rating: 4.7, reviews: 55, badge: "new", stock: 18,
    desc: "Minifalda plisada con tela fluida de alta calidad.",
    isNew: true
  },
  {
    id: 6,
    name: "Zapatillas Chunky Runner",
    brand: "VORTE",
    cat: "calzado",
    price: 58000,
    og: 75000,
    colors: ["#f5f0e8", "#1a1a1a", "#8b3a3a"],
    sizes: ["36","37","38","39","40","41","42","43","44"],
    imgs: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=700&q=85"
    ],
    rating: 4.8, reviews: 178, badge: "sale", stock: 12,
    desc: "Zapatillas chunky con suela gruesa. Máximo confort con estética streetwear.",
    isNew: false
  },
  {
    id: 7,
    name: "Blazer Oversized Clásico",
    brand: "VORTE",
    cat: "mujer",
    price: 52000,
    og: null,
    colors: ["#1a1a1a", "#f5f0e8", "#5a5a7a"],
    sizes: ["XS", "S", "M", "L", "XL"],
    imgs: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4939?w=700&q=85",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=700&q=85"
    ],
    rating: 4.9, reviews: 92, badge: null, stock: 8,
    desc: "Blazer oversized de corte italiano. Tejido premium con caída perfecta.",
    isNew: false
  },
  {
    id: 8,
    name: "Gorra 6-Panel Logo",
    brand: "VORTE",
    cat: "accesorios",
    price: 9500,
    og: null,
    colors: ["#1a1a1a", "#e8e0d0", "#3a5a3a"],
    sizes: ["ÚNICO"],
    imgs: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700&q=85",
      "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=700&q=85"
    ],
    rating: 4.5, reviews: 44, badge: null, stock: 60,
    desc: "Gorra 6-panel con logo bordado VORTE.",
    isNew: false
  },
  {
    id: 9,
    name: "Jean Straight Leg Vintage",
    brand: "VORTE",
    cat: "hombre",
    price: 38000,
    og: null,
    colors: ["#2a4070", "#1a1a1a", "#7a6a5a"],
    sizes: ["28","30","32","34","36","38"],
    imgs: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&q=85",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=700&q=85"
    ],
    rating: 4.7, reviews: 136, badge: null, stock: 35,
    desc: "Jean recto con lavado vintage artesanal.",
    isNew: false
  },
  {
    id: 10,
    name: "Bolso Tote Minimalista",
    brand: "VORTE",
    cat: "accesorios",
    price: 15000,
    og: null,
    colors: ["#e8e0d0", "#1a1a1a", "#8b5e3c"],
    sizes: ["ÚNICO"],
    imgs: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=85"
    ],
    rating: 4.6, reviews: 71, badge: "new", stock: 25,
    desc: "Bolso tote de lona premium con logo sutil.",
    isNew: true
  },
  {
    id: 11,
    name: "Crop Top Deportivo",
    brand: "VORTE",
    cat: "mujer",
    price: 14500,
    og: null,
    colors: ["#1a1a1a", "#d4b97a", "#c4845c"],
    sizes: ["XS", "S", "M", "L"],
    imgs: [
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=85"
    ],
    rating: 4.4, reviews: 38, badge: null, stock: 50,
    desc: "Crop top deportivo con tela técnica de secado rápido.",
    isNew: false
  },
  {
    id: 12,
    name: "Buzo Crewneck Básico",
    brand: "VORTE",
    cat: "hombre",
    price: 24000,
    og: null,
    colors: ["#5a5a7a", "#e8e0d0", "#3a5a3a", "#2a2a2a"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    imgs: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=700&q=85",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=85"
    ],
    rating: 4.8, reviews: 215, badge: null, stock: 45,
    desc: "Buzo crewneck sin capucha, corte regular. Algodón fleece 380gsm.",
    isNew: false
  }
];

// ─── CATEGORÍAS ───
const CATS = [
  { name: "Mujer",      key: "mujer",      cnt: 24, img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=85" },
  { name: "Hombre",     key: "hombre",     cnt: 18, img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=500&q=85" },
  { name: "Accesorios", key: "accesorios", cnt: 32, img: "https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=500&q=85" },
  { name: "Calzado",    key: "calzado",    cnt: 15, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=85" },
  { name: "Ofertas",    key: "sale",       cnt: 11, img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=85" }
];

// ─── MÉTODOS DE ENVÍO ───
const SHIPS = [
  { id: "std",  name: "Envío Estándar",  desc: "3–7 días hábiles", price: 0    },
  { id: "exp",  name: "Envío Express",   desc: "24–48 horas",      price: 1500 },
  { id: "pick", name: "Retiro en Tienda",desc: "Disponible en 2hs",price: 0    }
];

// ─── MÉTODOS DE PAGO ───
const PAYS = [
  { id: "card", name: "Tarjeta"       },
  { id: "mp",   name: "Mercado Pago"  },
  { id: "bank", name: "Transferencia" }
];

// ─── PREGUNTAS FRECUENTES ───
const FAQS_DATA = [
  { q: "¿Cuánto tarda el envío?",                  a: "El envío estándar demora entre 3 y 7 días hábiles. Para CABA y GBA el envío express demora 24–48hs." },
  { q: "¿Cómo son los talles?",                    a: "Nuestros talles siguen la tabla estándar argentina. En caso de duda, recomendamos pedir un talle más grande." },
  { q: "¿Puedo devolver o cambiar un producto?",   a: "Aceptamos devoluciones y cambios dentro de los 30 días, siempre que el producto esté en perfectas condiciones. El primer cambio es gratis." },
  { q: "¿Cuáles son los métodos de pago?",         a: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard, Amex), Mercado Pago, transferencia bancaria y efectivo." },
  { q: "¿Tienen local físico?",                    a: "Sí, contamos con showroom en Palermo, Buenos Aires. Podés visitarnos de Lunes a Sábado de 11hs a 20hs." },
  { q: "¿Las prendas encogen en el lavado?",        a: "Todas nuestras prendas están pre-lavadas. Recomendamos lavar a 30°C con colores similares." },
  { q: "¿Hacen envíos al interior del país?",      a: "Sí, enviamos a todo el territorio argentino vía Correo Argentino y Andreani." }
];
