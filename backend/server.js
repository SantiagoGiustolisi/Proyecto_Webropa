const express = require("express");
const cors    = require("cors");
const multer  = require("multer");
const path    = require("path");
const fs      = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// ── Servir archivos estáticos del proyecto ──────────────────
// Esto permite que index.html y admin.html accedan a /img/productos/
app.use(express.static(path.join(__dirname, "..")));

// ── Carpeta de imágenes ─────────────────────────────────────
const IMG_DIR = path.join(__dirname, "..", "img", "productos");
if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });

// ── Multer: guarda la imagen con nombre único ───────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, IMG_DIR),
  filename:    (req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const name = "prod_" + Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB máx
  fileFilter: (req, file, cb) => {
    const ok = /jpeg|jpg|png|webp|gif/.test(file.mimetype);
    cb(ok ? null : new Error("Solo imágenes"), ok);
  }
});

// ── POST /upload_image ──────────────────────────────────────
app.post("/upload_image", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No se recibió imagen" });
  // Devuelve la URL relativa lista para usar en el <img>
  const url = "/img/productos/" + req.file.filename;
  res.json({ url });
});

// ── DELETE /delete_image ────────────────────────────────────
app.delete("/delete_image", (req, res) => {
  const { filename } = req.body;
  if (!filename) return res.status(400).json({ error: "Falta filename" });
  const filepath = path.join(IMG_DIR, path.basename(filename));
  try {
    if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    res.json({ ok: true });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// ── MERCADO PAGO ────────────────────────────────────────────
const ACCESS_TOKEN = "TEST-1834231526376846-051416-2fb90dc3ee9385e437b958522e976003-1218899344";

app.post("/create_preference", async (req, res) => {
  try {
    const { items, payer, back_urls } = req.body;

    console.log("Items recibidos:", JSON.stringify(items, null, 2));

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No hay items en el carrito" });
    }

    const mappedItems = items.map(item => {
      const price = Math.round(Number(item.price));
      if (!price || price <= 0) throw new Error(`Precio inválido en item: ${item.name}`);
      return {
        id:          String(item.id || "prod"),
        title:       String(item.name || item.title || "Producto VORTE").slice(0, 256),
        category_id: "fashion",
        quantity:    Number(item.quantity) || 1,
        currency_id: "ARS",
        unit_price:  price,
      };
    });

    const body = {
      items: mappedItems,
      payer: {
        name:  payer?.name  || "Cliente",
        email: payer?.email || "cliente@vorte.com",
      },
      back_urls: {
        success: "http://127.0.0.1:5500/index.html?pago=aprobado",
        failure: "http://127.0.0.1:5500/index.html?pago=rechazado",
        pending: "http://127.0.0.1:5500/index.html?pago=pendiente",
      },
      statement_descriptor: "VORTE",
      external_reference:   "orden_" + Date.now(),
    };

    console.log("Enviando a MP:", JSON.stringify(body, null, 2));

    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method:  "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    console.log("Respuesta MP:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      return res.status(500).json({ error: data.message || "Error de Mercado Pago", detail: data });
    }

    res.json({
      id:                 data.id,
      init_point:         data.init_point,
      sandbox_init_point: data.sandbox_init_point,
    });

  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("✅ Servidor VORTE corriendo en http://localhost:3000");
  console.log("📁 Imágenes en: " + IMG_DIR);
});