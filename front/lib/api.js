const API_URL = 'http://localhost:3001/api';

export async function obtenerProductos() {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) {
    throw new Error('No se pudieron cargar los productos desde el servidor.');
  }
  return res.json();
}

export async function crearProducto(producto) {
  const res = await fetch(`${API_URL}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const mensaje = Array.isArray(data.errores)
      ? data.errores.join(', ')
      : data.error || data.mensaje || 'No se pudo crear el producto.';
    throw new Error(mensaje);
  }
  return res.json();
}

export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'No se pudo eliminar el producto.');
  }
  return res.json();
}

export async function crearPedido(pedido) {
  const res = await fetch(`${API_URL}/pedidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const mensaje = Array.isArray(data.errores)
      ? data.errores.join(', ')
      : data.error || data.mensaje || 'Error al confirmar el pedido.';
    throw new Error(mensaje);
  }
  return res.json();
}