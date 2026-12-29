# Portfolio Home

Portfolio estático con cinco secciones: Inicio (nombre y Sobre mí juntos), Tecnologías y herramientas, Proyectos, Experiencia y Contacto. La portada ocupa al menos toda la altura visible; los demás apartados ajustan su altura al contenido para evitar espacios vacíos. Las flechas y el menú llevan a cada sección. La experiencia y las herramientas se pueden desplegar sin JavaScript.

## Estructura

- `frontend/home/index.html`: vista principal.
- `frontend/home/home.css` y `frontend/home/styles/`: estilos organizados por responsabilidad.
- `frontend/home/home.js` y `frontend/home/scripts/`: navegacion, animaciones y fondo.
- `docs/home/arquitectura.md`: organizacion y carga de la vista Home.
- `frontend/home/assets/`: imágenes de proyectos y elementos gráficos de la portada.
- `funcionalidades.md`: mapa de funcionalidades y regiones de codigo.

## Uso

Abre `frontend/home/index.html` en el navegador.

## Despliegue en Cloudflare Pages (gratuito, vía GitHub)

El proyecto está conectado a GitHub: cada push a `main` despliega solo
en Cloudflare Pages (plan gratuito).

- Build command: `node scripts/build.mjs`
- Output directory: `dist`
- `scripts/build.mjs` copia `frontend/home` a la raíz de `dist/` y
  `frontend/shared` a `dist/shared/` (sin tests), ajustando las rutas.
- Despliegue manual alternativo: `node scripts/build.mjs` y
  `npx wrangler pages deploy dist --project-name=ismael-moraleda-lopez`.
# Portfolio

En Windows, haz doble clic en `abrir-web.bat` para abrir la web en el navegador predeterminado.
