// =============================================================
// pedidoRutas.js: CAPA 1, rutas de /api/pedidos
// QUÉ hace: guarda un pedido del carrito (POST) y lista los pedidos (GET).
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/pedidoServicio.js";

const rutas = Router();

// GET /api/pedidos
rutas.get("/", (req, res) => {
    res.status(200).json(servicio.listarPedidos());
});

// POST /api/pedidos
// Cuerpo: { "cliente": "Ana Gómez", "productos": [ { "id": 1, "cantidad": 2 }, { "id": 6 } ] }
rutas.post("/", (req, res) => {
    const resultado = servicio.crearPedido(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.pedido);
});

export default rutas;
