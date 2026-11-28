'use client';

import { useState, useEffect } from 'react';
import {
  obtenerProductos,
  crearProducto,
  eliminarProducto,
} from '../../lib/api';

export default function AdminPage() {
  const [productos, setProductos] = useState([]);
  const [errorApi, setErrorApi] = useState('');
  const [mensaje, setMensaje] = useState('');

  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('iluminacion');
  const [precio, setPrecio] = useState('');
  const [wattsAntes, setWattsAntes] = useState('');
  const [wattsDespues, setWattsDespues] = useState('');
  const [horasDia, setHorasDia] = useState('');

  async function cargarProductos() {
    try {
      setErrorApi('');
      const datos = await obtenerProductos();
      setProductos(datos);
    } catch (err) {
      setErrorApi(
        'No se pudo conectar con la API. Enciende el backend para administrar productos.'
      );
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  async function manejarCrear(e) {
    e.preventDefault();
    try {
      setMensaje('');
      setErrorApi('');
      await crearProducto({
        nombre,
        categoria,
        precio: Number(precio),
        wattsAntes: Number(wattsAntes),
        wattsDespues: Number(wattsDespues),
        horasDia: Number(horasDia),
      });
      setNombre('');
      setPrecio('');
      setWattsAntes('');
      setWattsDespues('');
      setHorasDia('');
      setMensaje('Producto creado correctamente.');
      await cargarProductos();
    } catch (err) {
      setErrorApi(`Error al crear producto: ${err.message}`);
    }
  }

  async function manejarEliminar(id) {
    try {
      setMensaje('');
      setErrorApi('');
      await eliminarProducto(id);
      setMensaje('Producto eliminado.');
      await cargarProductos();
    } catch (err) {
      setErrorApi(`Error al eliminar: ${err.message}`);
    }
  }

  return (
    <main>
      <h2>Administración de inventario</h2>

      {errorApi && (
        <div className="alert alert-warning" role="alert">
          {errorApi}
        </div>
      )}

      {mensaje && (
        <div className="alert alert-warning" role="alert">
          {mensaje}
        </div>
      )}

      <section className="tarjeta mb-4">
        <h3>Agregar nuevo equipo eficiente</h3>
        <form onSubmit={manejarCrear} className="row g-3">
          <div className="col-md-5">
            <label className="form-label">Nombre del producto</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Bombillo LED 12 W"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Categoría</label>
            <select
              className="form-select"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="iluminacion">iluminacion</option>
              <option value="climatizacion">climatizacion</option>
              <option value="cocina">cocina</option>
              <option value="solar">solar</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">Precio (COP)</label>
            <input
              type="number"
              className="form-control"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              min="1"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Watts equipo viejo (wattsAntes)</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={wattsAntes}
              onChange={(e) => setWattsAntes(e.target.value)}
              min="0"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Watts equipo nuevo (wattsDespues)</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={wattsDespues}
              onChange={(e) => setWattsDespues(e.target.value)}
              min="0"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Horas de uso al día (horasDia)</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={horasDia}
              onChange={(e) => setHorasDia(e.target.value)}
              min="0.1"
              max="24"
              required
            />
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary">
              Guardar producto
            </button>
          </div>
        </form>
      </section>

      <section className="tarjeta">
        <h3>Productos registrados</h3>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Potencia (Antes / Nuevo)</th>
                <th>Horas/día</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.id}</td>
                  <td>{prod.nombre}</td>
                  <td>{prod.categoria}</td>
                  <td>${Number(prod.precio).toLocaleString('es-CO')}</td>
                  <td>{prod.wattsAntes} W → {prod.wattsDespues} W</td>
                  <td>{prod.horasDia} h</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => manejarEliminar(prod.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}