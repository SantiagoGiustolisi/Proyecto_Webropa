const express = require("express");
const cors    = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const ACCESS_TOKEN = "TEST-1834231526376846-051416-2fb90dc3ee9385e437b958522e976003-1218899344";

app.post("/create_preference", async (req, res) => {
  try {
    const { items, payer, back_urls } = req.body;

    console.log("Items recibidos:", JSON.stringify(items, null, 2));

    // Validar que haya items con precio válido
    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No hay items en el carrito" });
    }

    const mappedItems = items.map(item => {
      const price = Math.round(Number(item.price)); // entero obligatorio para ARS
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
});