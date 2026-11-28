// =============================================================
// conexion.js: abre la base de datos UNA vez para toda la API
// QUÉ hace: conecta con api/datos/tienda.db y la comparte.
// PARA QUÉ: los dos repositorios (productos y pedidos) usan la misma conexión.
// =============================================================

import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const archivoBd = new URL("../../datos/tienda.db", import.meta.url);

// Si la base no existe, SQLite crearía un archivo vacío y todas las
// consultas fallarían. Mejor avisar claro y detener la API.
if (!existsSync(archivoBd)) {
    console.error("No existe api/datos/tienda.db. Primero ejecuten: npm run crear-bd");
    process.exit(1);
}

const bd = new DatabaseSync(archivoBd);

export default bd;
