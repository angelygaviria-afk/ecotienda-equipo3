// =============================================================
// crearBd.js: crea la base de datos api/datos/tienda.db
// QUÉ hace: lee datos/tienda.sql y lo ejecuta con SQLite (node:sqlite).
// PARA QUÉ: el archivo .db no se sube al repositorio; cada integrante
// lo crea en su computador con: npm run crear-bd
// =============================================================

import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

// new URL(..., import.meta.url): la ruta se calcula desde ESTE archivo,
// así funciona sin importar desde qué carpeta se ejecute
const archivoSql = new URL("../datos/tienda.sql", import.meta.url);
const archivoBd = new URL("../datos/tienda.db", import.meta.url);

const sql = readFileSync(archivoSql, "utf8");

// DatabaseSync abre el archivo .db (si no existe, lo crea vacío)
const bd = new DatabaseSync(archivoBd);
bd.exec(sql);   // ejecuta todo el script: borra, crea las tablas e inserta

// Comprobación: cuántos productos y categorías quedaron
const { productos, categorias } = bd
    .prepare("SELECT COUNT(*) AS productos, COUNT(DISTINCT categoria) AS categorias FROM productos")
    .get();
console.log(`Base de datos creada en api/datos/tienda.db: ${productos} productos de ${categorias} categorías.`);

bd.close();
