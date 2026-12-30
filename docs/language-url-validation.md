# Validación de idioma y URLs — 2 diciembre 2026

> **Actualización del 30 de diciembre de 2026:** el inglés se movió de `?lang=en` a `/en/`. La regla vigente está en `src/lib/lang-url.ts` y en `AGENTS.md`; las URLs `?lang=en` responden 301 a su equivalente en `/en/`. Lo que sigue es el registro de la validación anterior.

## Alcance

- ES conserva las URLs limpias; EN conserva `?lang=en`. No se crean rutas `/en/`.
- El selector emite enlaces reales accesibles, con `hreflang` y `aria-current`; conserva ruta, consulta y fragmento tras hidratar.
- La URL decide el idioma. La preferencia se guarda al seleccionar, pero no transforma una URL española limpia en inglesa.
- El clic normal hace una sola navegación interna, sin recarga del documento ni salto deliberado al inicio. Abrir en nueva pestaña mantiene el comportamiento nativo.
- `buildHead` localiza los campos de página mediante `localizedPageUrl`: Article, Service, CollectionPage, WebApplication, WebSite, ContactPage, breadcrumbs, listas y `hasPart`. No cambia tipos de esquema ni convierte servicios en WebPage.
- Organización, `#business`, publisher, provider, autor, imágenes, enlaces externos y teléfono conservan su identidad.
- No se modifica contenido, fechas, precios, captura, CRM ni implementación del píxel. No se publica.

## Archivos modificados

- `src/components/SiteHeader.tsx`
- `src/lib/i18n.tsx`
- `src/lib/seo.ts`
- `src/routes/__root.tsx` — sólo comentario del middleware existente.
- `src/lib/seo-language.test.ts` — cuatro pruebas nuevas.
- `src/lib/pixel.test.ts` — amplía el caso existente de no duplicación por idioma/consulta.
- `AGENTS.md`
- `roadmap.md`
- `docs/language-url-validation.md`

## Comprobaciones realizadas

### Navegador Chromium

Se comprobaron ES y EN en `/`, `/branding`, `/diseno-web-tijuana`, `/blog/doctoralia-vale-la-pena`, `/recursos/diagnostico` y `/recursos/diagnostico/clinicas`.

- Sin JavaScript: HTML SSR con enlaces del selector, idioma del documento, contenido, título, canonical, og:url y JSON-LD localizado. El enlace de respaldo cambia de idioma.
- Con JavaScript: alternancia, una entrada de historial, posición de lectura, Atrás y recarga en las seis páginas.
- `/contacto?servicio=web&ref=diagnostico#form`: conserva consulta y fragmento al alternar y recargar; navegación interna posterior al Blog conserva EN. Sin JavaScript conserva servicio/ref.
- Móvil 390 × 844: `?lang=es`, alternancia, exactamente una llamada a `pushState`, cero cargas de documento, preferencia guardada, clic en idioma ya activo sin navegación, Ctrl-clic en nueva pestaña con fragmento y regreso con Atrás.
- Una preferencia EN guardada no cambia una URL limpia ES.
- Sin excepciones de página en las pruebas finales; sin solicitudes `fbevents`/`facebook.com/tr` desde localhost.
- No se enviaron formularios, chats, correos, SMS ni prospectos reales.

### Pruebas aisladas

`bun test src/lib/seo-language.test.ts src/lib/pixel.test.ts`: **18 aprobadas, 0 fallidas**.

También se ejecutó `src/lib/hubspot.test.ts`, con sus mocks existentes: **15 aprobadas y 2 fallidas**. Las dos que llaman `submitLead` no pueden ejecutarse en este harness sin contexto TanStack Start (`No Start context found in AsyncLocalStorage`). No se modificó el CRM para ocultar este fallo. Total de la primera ejecución conjunta: 33 aprobadas, 2 fallidas.

`git diff --check`: sin problemas. La comprobación automática del entorno informó **build OK**, sin errores de compilación/tipos. No se ejecutaron manualmente build ni typecheck: este entorno exige usar sus comprobaciones automáticas; no hay un informe separado de compilación de producción ejecutada por comando.

## Límites y hallazgos conservados

- Los fragmentos `#...` no se envían al servidor. SSR no puede incluir un fragmento desconocido en un enlace; con JavaScript se recupera de la URL real después de hidratar. Con JavaScript deshabilitado, el selector conserva ruta y consulta, pero no puede conservar ese fragmento desconocido. No se inventan hashes ni redirecciones.
- Se corrigió el título inglés de `/recursos/diagnostico/clinicas`; su descripción ya estaba en inglés. Los otros ocho diagnósticos conservan sus metadatos ingleses.
- Si la versión inglesa es más corta y la posición anterior excede su altura disponible, el navegador limita el scroll al final. La prueba de conservación se realizó en una posición disponible en ambos idiomas.
- Pruebas visuales en Chromium, no en Safari/iPhone físico. No se verificaron indexación de Google, recepción real de Meta ni procesamiento remoto de CRM/CAPI. No hay nuevo píxel ni cambios de campañas, credenciales o CAPI.
- No se cambia el sitemap ni el conjunto de páginas. Las correcciones alcanzarán el sitio público sólo tras el despliegue que revisará el asistente solicitante.
## Revisión posterior del asistente

- El generador omite `lastmod` inválidos o posteriores a la fecha UTC actual; no reemplaza fechas por la fecha de compilación. Se conservan `date` y `updated` editoriales.
- Cuatro pruebas de fechas con Node pasan: fecha pasada y actual, futura, inválida y conservación del dato original.

