// =============================================================
// pedidoServicio.js: CAPA 2, servicios de pedidos
// QUÉ hace: valida el pedido que llega del carrito, busca cada
// producto en la base, calcula el total, el ahorro al mes y en
// cuántos meses se paga sola la compra, y lo manda a guardar.
// PARA QUÉ: el precio y el ahorro se calculan con los datos de la
// base, no con lo que mande el navegador (que se podría alterar).
// =============================================================

import * as pedidoRepositorio from "../repositorios/pedidoRepositorio.js";
import * as productoRepositorio from "../repositorios/productoRepositorio.js";
import { ahorroPesosMes } from "./productoServicio.js";

// mesesRetorno: en cuántos meses el ahorro paga la compra (hacia arriba)
export function mesesRetorno(total, ahorroMes) {
    return ahorroMes > 0 ? Math.ceil(total / ahorroMes) : null;
}

// El pedido esperado: { "cliente": "Ana", "productos": [ { "id": 1, "cantidad": 2 } ] }
function validar(datos) {
    const errores = [];
    if (typeof datos.cliente !== "string" || datos.cliente.trim() === "") {
        errores.push("El nombre del cliente es obligatorio.");
    }
    if (!Array.isArray(datos.productos) || datos.productos.length === 0) {
        errores.push("El pedido debe traer al menos un producto en 'productos'.");
        return errores;
    }
    datos.productos.forEach((item, i) => {
        if (!Number.isInteger(item?.id) || item.id <= 0) {
            errores.push(`El producto ${i + 1} debe tener un id entero.`);
        }
        if (item?.cantidad !== undefined && (!Number.isInteger(item.cantidad) || item.cantidad <= 0)) {
            errores.push(`La cantidad del producto ${i + 1} debe ser un entero mayor que 0.`);
        }
    });
    return errores;
}

// Le agrega a un pedido sus productos y los meses de retorno
function completar(pedido) {
    return {
        ...pedido,
        mesesRetorno: mesesRetorno(pedido.total, pedido.ahorroMes),
        productos: pedidoRepositorio.listarDetalle(pedido.id)
    };
}

export function crearPedido(datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }

    const items = [];
    let total = 0;
    let ahorroMes = 0;
    for (const { id, cantidad = 1 } of datos.productos) {
        const producto = productoRepositorio.buscar(id);
        if (!producto) {
            errores.push(`No existe el producto con id ${id}.`);
            continue;
        }
        items.push({ productoId: id, nombre: producto.nombre, precio: producto.precio, cantidad });
        total += producto.precio * cantidad;
        ahorroMes += ahorroPesosMes(producto) * cantidad;
    }
    if (errores.length > 0) {
        return { errores };
    }

    const pedido = {
        cliente: datos.cliente.trim(),
        fecha: new Date().toISOString(),
        total,
        ahorroMes,
        productos: items
    };
    const id = pedidoRepositorio.crear(pedido);
    return { pedido: completar({ id, cliente: pedido.cliente, fecha: pedido.fecha, total, ahorroMes }) };
}

export function listarPedidos() {
    return pedidoRepositorio.listar().map(completar);
}
