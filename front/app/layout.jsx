import './globals.css';
import Encabezado from '../components/Encabezado';

export const metadata = {
  title: 'Volt Energía: equipos que ahorran energía',
  description: 'Optimización y ahorro para tu consumo en tiempos de El Niño.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
        />
      </head>
      <body className="container py-3">
        <Encabezado />
        {children}
        <footer className="pie">
          <p>
            Fuente de los precios:{' '}
            <a
              href="https://www.xm.com.co/noticias/9688-informe-de-xm-sobre-las-variables-del-mercado-de-energia-mayorista-en-septiembre-de"
              target="_blank"
              rel="noreferrer"
            >
              XM
            </a>
            . Los productos y sus precios son de ejemplo.
          </p>
          <p>Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
        </footer>
      </body>
    </html>
  );
}

