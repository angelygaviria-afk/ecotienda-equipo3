import { calcularAhorroMes } from './TarjetaProducto';

export default function Carrito({
  items,
  cliente,
  alCambiarCliente,
  alQuitar,
  alConfirmar,
  enviando,
  mensajePedido,
}) {
  const total = items.reduce(
    (suma, item) => suma + Number(item.precio ?? 0) * item.cantidad,
    0
  );

  const ahorroMes = items.reduce(
    (suma, item) => suma + calcularAhorroMes(item) * item.cantidad,
    0
  );

  return (
    <aside id="carrito">
      <h3>Carrito de compras</h3>
      {items.length === 0 ? (
        <p>Tu carrito está vacío. Agrega un equipo eficiente.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{item.nombre}</strong>
                  <div className="small text-muted">
                    {item.cantidad} x ${Number(item.precio).toLocaleString('es-CO')}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => alQuitar(item.id)}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>

          <p className="ahorro mb-1">Ahorro total: ${ahorroMes.toLocaleString('es-CO')} / mes</p>
          <p className="precio">Total: ${total.toLocaleString('es-CO')}</p>

          <div className="mb-3">
            <label className="form-label">Nombre del cliente</label>
            <input
              type="text"
              className="form-control"
              value={cliente}
              onChange={(e) => alCambiarCliente(e.target.value)}
              placeholder="Ej: Ana Gómez"
              required
            />
          </div>

          <button
            type="button"
            className="btn btn-primary w-100"
            disabled={enviando || !cliente.trim()}
            onClick={alConfirmar}
          >
            {enviando ? 'Enviando pedido...' : 'Confirmar pedido'}
          </button>
        </>
      )}

      {mensajePedido && (
        <div className="alert alert-warning mt-3 mb-0" role="alert">
          {mensajePedido}
        </div>
      )}
    </aside>
  );
} 