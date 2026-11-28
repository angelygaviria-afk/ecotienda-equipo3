export default function Filtros({ categorias, filtroActivo, alCambiarFiltro }) {
  return (
    <div className="filtros">
      {categorias.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`filtro ${filtroActivo === cat ? 'activo' : ''}`}
          onClick={() => alCambiarFiltro(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}