# Volt Energía — Evidencia de Aprendizaje 3

El repositorio está organizado en dos partes:
- `api/`: Backend en Node.js con Express.
- `front/`: Frontend en Next.js con React.

## Instalación y ejecución del Frontend (`front/`) — María Isabel Santamaría

1. Entra a la carpeta del frontend desde la raíz del proyecto:
   `cd front`
2. Instala las dependencias:
   `npm install`
3. Ejecuta en modo desarrollo (con el backend activo en `http://localhost:3001`):
   `npm run dev`
   Abre `http://localhost:3000` en el navegador.
4. Genera la compilación estática (carpeta `front/out/`):
   `npm run build`

### Seguridad de dependencias en `front/` (`npm audit`)
Al ejecutar `npm audit` en `front/`, se detectó una vulnerabilidad en Next.js `16.4.3`. Se actualizó a la versión parcheada **`16.4.6`** fijada de forma exacta en `front/package.json` (`--save-exact`), logrando **0 vulnerabilidades** y compilando sin errores.