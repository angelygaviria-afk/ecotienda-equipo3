'use client';

import { useState, useEffect } from 'react';
import { obtenerProductos, crearPedido } from '../../lib/api';
import Filtros from '../../components/Filtros';
import TarjetaProducto from '../../components/TarjetaProducto';
import Carrito from '../../components/Carrito';

export default function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('Todos');
  const [carrito, setCarrito] = useState([]);
  const [cliente, setCliente] = useState('');
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mensajePedido, setMensajePedido] = useState('');

  async function cargar() {
    try {
      setCargando(true);
      setErrorApi('');
      const datos = await obtenerProductos();
      setProductos(datos);
    } catch (err) {
      setErrorApi(
        'No se pudo conectar con la API de Volt Energía. Verifica que el servidor backend esté encendido.'
      );
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  const categorias = [
    'Todos',
    ...new Set(productos.map((p) => p.categoria).filter(Boolean)),
  ];

  const productosFiltrados =
    filtro === 'Todos'
      ? productos
      : productos.filter((p) => p.categoria === filtro);

  function agregarAlCarrito(producto) {
    setMensajePedido('');
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  }

  function quitarDelCarrito(id) {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  }

  async function confirmarPedido() {
    if (carrito.length === 0 || !cliente.trim()) return;
    try {
      setEnviando(true);
      setMensajePedido('');
      await crearPedido({
        cliente: cliente.trim(),
        productos: carrito.map((i) => ({
          id: i.id,
          cantidad: i.cantidad,
        })),
      });
      setCarrito([]);
      setCliente('');
      setMensajePedido('¡Pedido confirmado y guardado en la base de datos!');
    } catch (err) {
      setMensajePedido(`No se pudo confirmar el pedido: ${err.message}`);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main>
      <h2>Catálogo de equipos eficientes</h2>

      {errorApi && (
        <div className="alert alert-warning" role="alert">
          <strong>Error de conexión:</strong> {errorApi}
        </div>
      )}

      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <>
          {categorias.length > 1 && (
            <Filtros
              categorias={categorias}
              filtroActivo={filtro}
              alCambiarFiltro={setFiltro}
            />
          )}

          <div className="catalogo">
            <section className="tarjetas">
              {productosFiltrados.length === 0 ? (
                <p>No hay productos disponibles en esta categoría.</p>
              ) : (
                productosFiltrados.map((prod) => (
                  <TarjetaProducto
                    key={prod.id}
                    producto={prod}
                    alAgregar={agregarAlCarrito}
                  />
                ))
              )}
            </section>

            <Carrito
              items={carrito}
              cliente={cliente}
              alCambiarCliente={setCliente}
              alQuitar={quitarDelCarrito}
              alConfirmar={confirmarPedido}
              enviando={enviando}
              mensajePedido={mensajePedido}
            />
          </div>
        </>
      )}
    </main>
  );
}