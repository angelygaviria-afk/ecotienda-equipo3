// =============================================================
// productoRutas.js: CAPA 1, rutas de /api/productos
// QUÉ hace: recibe cada petición HTTP, llama al servicio y responde
// en JSON con el código de estado correcto:
//   200 = bien   201 = creado   400 = datos malos   404 = no existe
// PARA QUÉ: aquí no hay SQL ni cálculos; solo "traducir" entre HTTP y el servicio.
// =============================================================

import { Router } from "express";
import * as servicio from "../servicios/productoServicio.js";

const rutas = Router();

// Convierte el :id de la URL (texto) en número entero; null si no sirve
function leerId(req) {
    const id = Number(req.params.id);
    return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /api/productos  o  GET /api/productos?categoria=solar
rutas.get("/", (req, res) => {
    const resultado = servicio.listarProductos(req.query.categoria);
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(200).json(resultado.productos);
});

// GET /api/productos/3
rutas.get("/:id", (req, res) => {
    const id = leerId(req);
    const producto = id && servicio.obtenerProducto(id);
    if (!producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json(producto);
});

// POST /api/productos  (los datos van en el cuerpo, en JSON)
rutas.post("/", (req, res) => {
    const resultado = servicio.crearProducto(req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    res.status(201).json(resultado.producto);
});

// PUT /api/productos/3
rutas.put("/:id", (req, res) => {
    const id = leerId(req);
    if (!id) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    const resultado = servicio.actualizarProducto(id, req.body ?? {});
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    if (!resultado.producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json(resultado.producto);
});

// DELETE /api/productos/3
rutas.delete("/:id", (req, res) => {
    const id = leerId(req);
    if (!id || !servicio.eliminarProducto(id)) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.status(200).json({ mensaje: `Producto ${id} eliminado` });
});

export default rutas;
