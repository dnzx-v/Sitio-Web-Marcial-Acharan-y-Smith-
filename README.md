# I.E. Marcial Acharán y Smith

Sitio web estático construido con HTML, CSS y JavaScript nativo. No usa framework, proceso de compilación ni dependencias locales.

## Ejecución

Sirve la carpeta raíz mediante HTTP con la extensión Live Server de VS Code u otro servidor estático, y abre `html/index.html`. No abras la página con `file://`: el selector carga los catálogos JSON mediante `fetch()`.

## Estructura

- `html/`: páginas del sitio.
- `css/`: estilos de páginas, navegación y accesibilidad.
- `js/`: contenido, navegación, controles de accesibilidad e idiomas.
- `locales/`: catálogos `en`, `qe` y `ai`; el español es el idioma fuente.
- `media/`: imágenes y recursos multimedia.
- `robots.txt`: permite el rastreo público del sitio.
- `docs/`: auditoría, evidencias pendientes y guion de sustentación.

## Auditoría y pruebas

Consulta `docs/auditoria-integral.md`, `docs/evidencias/matriz-remediacion.md` y `docs/evidencias/checklist-manual.md`. Las pruebas de navegador descritas son las ejecutadas durante la auditoría; las casillas pendientes requieren evidencia externa o revisión manual. No se declara conformidad WCAG 2.1 AA hasta completar esas comprobaciones.
