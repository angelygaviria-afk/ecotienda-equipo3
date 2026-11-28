// =============================================================
// pedidoRepositorio.js: CAPA 3, repositorio de pedidos
// QUÉ hace: las consultas SQL a las tablas pedidos y detalle_pedido.
// PARA QUÉ: guardar y leer los pedidos que se confirman desde el carrito.
// =============================================================

import bd from "./conexion.js";

// Guarda el pedido y sus productos. Se usa una TRANSACCIÓN:
// o se guarda todo (pedido + detalle) o no se guarda nada.
export function crear(pedido) {
    bd.exec("BEGIN");
    try {
        const resultado = bd.prepare(
            "INSERT INTO pedidos (cliente, fecha, total, ahorroMes) VALUES (?, ?, ?, ?)"
        ).run(pedido.cliente, pedido.fecha, pedido.total, pedido.ahorroMes);
        const pedidoId = Number(resultado.lastInsertRowid);

        const insertarDetalle = bd.prepare(
            "INSERT INTO detalle_pedido (pedidoId, productoId, nombre, precio, cantidad) VALUES (?, ?, ?, ?, ?)"
        );
        for (const item of pedido.productos) {
            insertarDetalle.run(pedidoId, item.productoId, item.nombre, item.precio, item.cantidad);
        }

        bd.exec("COMMIT");
        return pedidoId;
    } catch (error) {
        bd.exec("ROLLBACK");   // si algo falló, deshace lo que alcanzó a guardar
        throw error;
    }
}

// Todos los pedidos, del más reciente al más antiguo
export function listar() {
    return bd.prepare("SELECT id, cliente, fecha, total, ahorroMes FROM pedidos ORDER BY id DESC").all();
}

// Los productos de un pedido
export function listarDetalle(pedidoId) {
    return bd.prepare(
        "SELECT productoId, nombre, precio, cantidad FROM detalle_pedido WHERE pedidoId = ? ORDER BY id"
    ).all(pedidoId);
}
