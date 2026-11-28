import Link from 'next/link';

export default function Encabezado({
  titulo = 'Volt Energía',
  subtitulo = 'Optimización y ahorro para tu consumo en tiempos de El Niño.',
}) {
  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
      <nav className="menu">
        <Link href="/">Inicio</Link>
        <Link href="/catalogo">Catálogo</Link>
        <Link href="/admin">Administración</Link>
      </nav>
    </header>
  );
}