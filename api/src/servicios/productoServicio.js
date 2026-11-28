// =============================================================
// productoServicio.js: CAPA 2, servicios de productos
// QUÉ hace: las reglas del negocio de Volt Energía:
//   - calcula el ahorro de cada equipo (kWh y pesos al mes)
//   - valida los datos antes de guardarlos
// PARA QUÉ: las rutas no calculan ni validan, y el repositorio solo
// guarda; si cambia una regla (por ejemplo la tarifa), se cambia aquí.
// =============================================================

import * as repositorio from "../repositorios/productoRepositorio.js";

export const TARIFA = 950;     // pesos por kWh: tarifa de referencia
const DIAS_MES = 30;
export const CATEGORIAS = ["iluminacion", "climatizacion", "cocina", "solar"];

// ahorroKwhMes: kWh que ahorra un equipo en un mes
// Bombillo: (75 - 10) x 6 x 30 / 1000 = 11,7 kWh
export function ahorroKwhMes(producto) {
    return (producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES / 1000;
}

// ahorroPesosMes: pesos que ahorra al mes (kWh x tarifa)
export function ahorroPesosMes(producto) {
    return Math.round(ahorroKwhMes(producto) * TARIFA);
}

// Le agrega al producto los dos datos calculados, sin guardarlos en la base
function conAhorro(producto) {
    return {
        ...producto,
        ahorroKwhMes: Math.round(ahorroKwhMes(producto) * 10) / 10,
        ahorroPesosMes: ahorroPesosMes(producto)
    };
}

// Devuelve la lista de errores de los datos (vacía si todo está bien)
function validar(datos) {
    const errores = [];
    if (typeof datos.nombre !== "string" || datos.nombre.trim() === "") {
        errores.push("El nombre es obligatorio.");
    }
    if (!CATEGORIAS.includes(datos.categoria)) {
        errores.push(`La categoría debe ser una de: ${CATEGORIAS.join(", ")}.`);
    }
    if (!Number.isInteger(datos.precio) || datos.precio <= 0) {
        errores.push("El precio debe ser un número entero mayor que 0.");
    }
    if (typeof datos.wattsAntes !== "number" || datos.wattsAntes <= 0) {
        errores.push("wattsAntes (potencia del equipo que reemplaza) debe ser un número mayor que 0.");
    }
    if (typeof datos.wattsDespues !== "number" || datos.wattsDespues < 0) {
        errores.push("wattsDespues (potencia del equipo nuevo) debe ser un número mayor o igual que 0.");
    } else if (typeof datos.wattsAntes === "number" && datos.wattsDespues >= datos.wattsAntes) {
        errores.push("wattsDespues debe ser menor que wattsAntes: el equipo nuevo debe gastar menos.");
    }
    if (typeof datos.horasDia !== "number" || datos.horasDia <= 0 || datos.horasDia > 24) {
        errores.push("horasDia debe ser un número mayor que 0 y máximo 24.");
    }
    return errores;
}

// Deja solo los campos que se guardan, con el nombre sin espacios sobrantes
function limpiar(datos) {
    return {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria,
        precio: datos.precio,
        wattsAntes: datos.wattsAntes,
        wattsDespues: datos.wattsDespues,
        horasDia: datos.horasDia
    };
}

// Lista los productos; si llega una categoría, la valida primero
export function listarProductos(categoria) {
    if (categoria !== undefined && !CATEGORIAS.includes(categoria)) {
        return { errores: [`La categoría debe ser una de: ${CATEGORIAS.join(", ")}.`] };
    }
    return { productos: repositorio.listar(categoria).map(conAhorro) };
}

export function obtenerProducto(id) {
    const producto = repositorio.buscar(id);
    return producto ? conAhorro(producto) : undefined;
}

export function crearProducto(datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }
    const producto = limpiar(datos);
    const id = repositorio.crear(producto);
    return { producto: conAhorro({ id, ...producto }) };
}

export function actualizarProducto(id, datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }
    const producto = limpiar(datos);
    const existia = repositorio.actualizar(id, producto);
    return existia ? { producto: conAhorro({ id, ...producto }) } : {};
}

export function eliminarProducto(id) {
    return repositorio.eliminar(id);
}
