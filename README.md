# Volt Energía — Evidencia de Aprendizaje 3

El repositorio está organizado en dos partes:
- `api/`: Backend en Node.js con Express.
- `front/`: Frontend en Next.js con React.

## Instalación y ejecución de la API - Angely Nikol Gaviria Barrera

Se abre una terminal en VS Code y se ejecutan los siguientes comandos:

- cd api (aquí entro a la carpeta del backend)
- npm install (Con este comando estoy instalando Express y cors, lo cual crea la carpeta node_modules).
- npm run crear-bd (Este comando crea la base de datos en api/datos/tienda.db, con las tablas y los productos de la tienda)
- npm run dev (Finalmente prendo la API en http://localhost:3001. Que se reinicia sola cada vez que se guarda un cambio)

Para comprobar que la API funciona, se abre la URL http://localhost:3001/api/productos en el navegador, que por ejemplo aquí debe aparecer la lista de productos en formato JSON.

La base de datos es el archivo api/datos/tienda.db. Ese archivo no se sube al repositorio (está en el .gitignore) y se crea en en cada computador con npm run crear-bd, que ejecuta el script api/datos/tienda.sql.

Tiene tres tablas:

- *productos* los equipos de la tienda. Columnas: id, nombre, categoria, precio, wattsAntes ( la potencia del equipo que reemplaza), wattsDespues ( la potencia del equipo nuevo) y horasDia (las horas de uso al día). Se cargan 10 productos de 4 categorías.
- *pedidos*: cada pedido confirmado desde el carrito. Columnas: id, cliente, fecha, total y ahorroMes.
- *detalle_pedido*: los productos de cada pedido. Columnas: id, pedidoId, productoId, nombre, precio y cantidad.

La API queda así organizada en capas

api/
├── datos/
│   └── tienda.sql
├── src/
│   ├── servidor.js
│   ├── crearBd.js
│   ├── rutas/
│   │   ├── productoRutas.js
│   │   └── pedidoRutas.js
│   ├── servicios/
│   │   ├── productoServicio.js
│   │   └── pedidoServicio.js
│   └── repositorios/
│       ├── conexion.js
│       ├── productoRepositorio.js
│       └── pedidoRepositorio.js
└── package.json

Qué hace cada parte:

- servidor.js crea la aplicación de Express, conecta las rutas y la deja escuchando en el puerto 3001.
- crearBd.j es el script de npm run crear-bd.
- *Capa de rutas* (src/rutas/): recibe las peticiones HTTP y devuelve las respuestas en JSON con el código de estado correcto: 200 (bien), 201 (creado), 400 (datos incorrectos) o 404 (no existe).
- *Capa de servicios* (src/servicios/): las reglas del negocio. Calcula el ahorro de cada equipo en kWh y en pesos al mes (con una tarifa de referencia de 950 pesos por kWh), valida los datos que llegan y calcula el total del pedido y en cuántos meses se paga sola la compra.
- *Capa de repositorio* (src/repositorios/): las consultas SQL a la base de datos. Ninguna otra capa escribe SQL.

Una petición recorre las capas en este orden: rutas, servicios, repositorio y base de datos. La respuesta vuelve por el mismo camino.

## Endpoints

- GET /api/productos: lista todos los productos. Responde 200, o 400 si la categoría no existe.
- GET /api/productos/:id: devuelve un producto. Responde 200, o 404 en caso de que si no exista.
- POST /api/productos: crea un producto, después de validar los datos. Responde 201, o 400 si los datos están mal.
- PUT /api/productos/:id: modifica un producto. Responde 200, 400 si los datos están mal o 404 si no existe.
- DELETE /api/productos/:id: borra un producto. Responde 200, o 404 si no existe.
- POST /api/pedidos: guarda un pedido con los productos del carrito. Responde 201, o 400 si los datos están mal.
- GET /api/pedidos: lista los pedidos con sus productos. Responde 200.

Cada producto se devuelve con dos datos que calcula la capa de servicios: ahorroKwhMes y ahorroPesosMes. Cada pedido incluye mesesRetorno: en cuántos meses el ahorro paga la compra.

## Instalación y ejecución del Frontend (`front/`) — María Isabel Santamaría

1. Entra a la carpeta del frontend desde la raíz del proyecto:
   `cd front`
2. Instala las dependencias:
   `npm install`
3. Ejecuta en modo desarrollo (con el backend activo en `http://localhost:3001`):
   `npm run dev`
   Abre `http://localhost:3000` en el navegador.
4. Genera la compilación estática (carpeta `front/out/`):
   `npm run build`

### Seguridad de dependencias en `front/` (`npm audit`)
Al ejecutar `npm audit` en `front/`, se detectó una vulnerabilidad en Next.js `16.4.3`. Se actualizó a la versión parcheada **`16.4.6`** fijada de forma exacta en `front/package.json` (`--save-exact`), logrando **0 vulnerabilidades** y compilando sin errores.