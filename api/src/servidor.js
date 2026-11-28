// =============================================================
// servidor.js: el PROGRAMA de la API de Volt Energía (monolito)
// QUÉ hace: crea la aplicación de Express, le conecta las rutas
// y la deja escuchando en http://localhost:3001
// Se prende con: npm run dev (se reinicia sola al guardar cambios)
// =============================================================

import express from "express";
import cors from "cors";
import productoRutas from "./rutas/productoRutas.js";
import pedidoRutas from "./rutas/pedidoRutas.js";

const PUERTO = 3001;
const app = express();

// cors: permite que el frontend (otra dirección, localhost:3000) llame a la API
app.use(cors());
// express.json: convierte el cuerpo JSON de las peticiones en un objeto (req.body)
app.use(express.json());

// Página de bienvenida: para comprobar que la API está viva
app.get("/", (req, res) => {
    res.json({
        mensaje: "API de Volt Energía funcionando",
        endpoints: ["/api/productos", "/api/productos/:id", "/api/pedidos"]
    });
});

// Las rutas de cada recurso
app.use("/api/productos", productoRutas);
app.use("/api/pedidos", pedidoRutas);

// Cualquier otra ruta: 404 en JSON
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// Errores inesperados (por ejemplo, un JSON mal escrito en el cuerpo)
app.use((err, req, res, next) => {
    console.error("Error:", err.message);
    const codigo = err.status || 500;
    res.status(codigo).json({ error: codigo === 400 ? "El JSON enviado no es válido" : "Error interno del servidor" });
});

app.listen(PUERTO, (error) => {
    if (error) {
        console.error(`No se pudo iniciar la API: el puerto ${PUERTO} está ocupado (${error.code}).`);
        console.error("Cierren la otra terminal donde la API ya está corriendo, u opriman Ctrl + C en ella.");
        return;
    }
    console.log(`API de Volt Energía en http://localhost:${PUERTO}`);
});
