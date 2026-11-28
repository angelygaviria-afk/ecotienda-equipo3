// =============================================================
// productoRepositorio.js: CAPA 3, repositorio de productos
// QUÉ hace: las consultas SQL a la tabla productos.
// PARA QUÉ: el SQL vive SOLO aquí; los servicios y las rutas
// piden los datos llamando estas funciones, sin escribir SQL.
// Los ? son parámetros: SQLite pone los valores de forma segura
// (así se evita la inyección de SQL).
// =============================================================

import bd from "./conexion.js";

const COLUMNAS = "id, nombre, categoria, precio, wattsAntes, wattsDespues, horasDia";

// Todos los productos, o solo los de una categoría
export function listar(categoria) {
    if (categoria) {
        return bd.prepare(`SELECT ${COLUMNAS} FROM productos WHERE categoria = ? ORDER BY id`).all(categoria);
    }
    return bd.prepare(`SELECT ${COLUMNAS} FROM productos ORDER BY id`).all();
}

// Un producto por su id (undefined si no existe)
export function buscar(id) {
    return bd.prepare(`SELECT ${COLUMNAS} FROM productos WHERE id = ?`).get(id);
}

// Inserta un producto y devuelve el id que le dio SQLite
export function crear(producto) {
    const resultado = bd.prepare(
        "INSERT INTO productos (nombre, categoria, precio, wattsAntes, wattsDespues, horasDia) VALUES (?, ?, ?, ?, ?, ?)"
    ).run(producto.nombre, producto.categoria, producto.precio,
          producto.wattsAntes, producto.wattsDespues, producto.horasDia);
    return Number(resultado.lastInsertRowid);
}

// Modifica un producto; devuelve true si existía
export function actualizar(id, producto) {
    const resultado = bd.prepare(
        "UPDATE productos SET nombre = ?, categoria = ?, precio = ?, wattsAntes = ?, wattsDespues = ?, horasDia = ? WHERE id = ?"
    ).run(producto.nombre, producto.categoria, producto.precio,
          producto.wattsAntes, producto.wattsDespues, producto.horasDia, id);
    return resultado.changes > 0;
}

// Borra un producto; devuelve true si existía
export function eliminar(id) {
    const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
    return resultado.changes > 0;
}
