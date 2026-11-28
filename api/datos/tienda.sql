-- =============================================================
-- tienda.sql: la BASE DE DATOS de Volt Energía
-- QUÉ hace: crea las tablas y carga los productos de la tienda.
-- PARA QUÉ: que los datos vivan aparte; solo la API los lee y escribe.
-- Se ejecuta con: npm run crear-bd (desde la carpeta api)
-- =============================================================

-- Si las tablas ya existen, se borran: así el script se puede correr
-- muchas veces y siempre deja la base como nueva.
-- Se borra primero detalle_pedido porque depende de las otras dos.
DROP TABLE IF EXISTS detalle_pedido;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS productos;

-- productos: un equipo eficiente por fila
CREATE TABLE productos (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,  -- número único, lo pone SQLite
    nombre       TEXT    NOT NULL,                   -- "Bombillo LED 10 W"
    categoria    TEXT    NOT NULL,                   -- iluminacion, climatizacion, cocina o solar
    precio       INTEGER NOT NULL,                   -- en pesos
    wattsAntes   REAL    NOT NULL,                   -- potencia del equipo viejo que reemplaza (W)
    wattsDespues REAL    NOT NULL,                   -- potencia del equipo nuevo (W); 0 si no usa la red
    horasDia     REAL    NOT NULL                    -- horas de uso al día
);

-- pedidos: un pedido confirmado desde el carrito
CREATE TABLE pedidos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente   TEXT    NOT NULL,                      -- nombre del cliente
    fecha     TEXT    NOT NULL,                      -- fecha y hora en formato ISO: 2026-11-27T15:30:00.000Z
    total     INTEGER NOT NULL,                      -- total en pesos
    ahorroMes INTEGER NOT NULL                       -- ahorro de todos los productos al mes, en pesos
);

-- detalle_pedido: qué productos lleva cada pedido (los del carrito)
CREATE TABLE detalle_pedido (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    pedidoId    INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    productoId  INTEGER NOT NULL,                    -- sin REFERENCES: si luego se borra el producto, el pedido se conserva
    nombre      TEXT    NOT NULL,                    -- se guarda el nombre y el precio del momento de la compra
    precio      INTEGER NOT NULL,
    cantidad    INTEGER NOT NULL
);

-- Los productos de Volt Energía (los mismos de la Evidencia 2): 10 productos, 4 categorías
INSERT INTO productos (nombre, categoria, precio, wattsAntes, wattsDespues, horasDia) VALUES
('Bombillo LED 10 W',                      'iluminacion',     9500,   75,   10, 6),
('Tubo LED T8 18 W',                       'iluminacion',    22000,   40,   18, 10),
('Reflector LED 30 W con sensor',          'iluminacion',    79000,  150,   30, 8),
('Ventilador de techo DC',                 'climatizacion', 459000,   75,   30, 8),
('Aire acondicionado inverter 12.000 BTU', 'climatizacion', 2290000, 1400, 850, 6),
('Nevera inverter 300 L',                  'cocina',        2150000,  90,   38, 24),
('Olla eléctrica multifunción',            'cocina',         329000, 1500, 900, 1),
('Regleta con apagado automático',         'cocina',          65000,  15,    0, 20),
('Kit de panel solar 550 W',               'solar',         2490000,  550,   0, 4.5),
('Calentador solar de agua 150 L',         'solar',         1390000, 3000,   0, 0.7);
