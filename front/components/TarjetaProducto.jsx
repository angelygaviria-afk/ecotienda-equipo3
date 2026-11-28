const TARIFA_KWH = 1172.41;

export function calcularAhorroMes(producto) {
  const wattsAhorrados = Number(producto.wattsAntes) - Number(producto.wattsDespues);
  const kwhMes = (wattsAhorrados * Number(producto.horasDia) * 30) / 1000;
  return Math.max(0, Math.round(kwhMes * TARIFA_KWH));
}

export default function TarjetaProducto({ producto, alAgregar }) {
  const precio = Number(producto.precio ?? 0);
  const ahorroMes = calcularAhorroMes(producto);

  return (
    <article className="tarjeta">
      <span className="categoria">{producto.categoria}</span>
      <h3>{producto.nombre}</h3>
      <p>
        Reemplaza equipo de {producto.wattsAntes} W por {producto.wattsDespues} W ({producto.horasDia} h/día).
      </p>
      <p className="precio">${precio.toLocaleString('es-CO')}</p>
      <p className="ahorro">Ahorro estimado: ${ahorroMes.toLocaleString('es-CO')} / mes</p>
      <button
        type="button"
        className="btn btn-primary w-100"
        onClick={() => alAgregar(producto)}
      >
        Agregar al carrito
      </button>
    </article>
  );
}