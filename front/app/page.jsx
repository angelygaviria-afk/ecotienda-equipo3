export default function InicioPage() {
  return (
    <main>
      <div className="alert alert-warning" role="alert">
        <strong>Condición de escasez:</strong> en septiembre de 2026 hubo 17 horas críticas
        donde la energía en bolsa superó los 1.172,41 COP/kWh.
      </div>

      <section id="intro">
        <h2>¿Por qué ahorrar energía?</h2>
        <p>
          En 2026 llegó un <strong>El Niño fuerte</strong>: llueve menos, bajan los embalses
          y la energía se encarece. El precio de bolsa pasó de <strong>305,9 COP/kWh</strong>{' '}
          en septiembre del año anterior a <strong>691,5 COP/kWh</strong> en septiembre de 2026.
        </p>
        <p>
          Cambiar un equipo viejo por uno eficiente baja la factura todos los meses.
          En el catálogo, cada producto dice cuánto ahorra.
        </p>
      </section>

      <section>
        <h2>Lo que gana con un equipo eficiente</h2>
        <div className="tarjetas">
          <article className="tarjeta">
            <h3>Paga menos</h3>
            <p>Un bombillo LED de 9 W alumbra igual que uno de 60 W y gasta 85 % menos.</p>
          </article>
          <article className="tarjeta">
            <h3>Recupera la inversión</h3>
            <p>Con lo que ahorra cada mes, el equipo se paga solo en pocos meses.</p>
          </article>
          <article className="tarjeta">
            <h3>Cuida los embalses</h3>
            <p>Menos demanda en la hora pico significa menos plantas térmicas encendidas.</p>
          </article>
        </div>
      </section>
    </main>
  );
}