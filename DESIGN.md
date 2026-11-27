# Bodega Valdefranco — Sistema de diseño

Documento vivo extraído de la implementación real de [index.html](index.html), [assets/site.css](assets/site.css), [assets/site.js](assets/site.js), [assets/system.css](assets/system.css) y [assets/layout/layout.css](assets/layout/layout.css).

## 1. Dirección visual y principios
- **Concepto:** Bodega oscura de autor (*warm obsidian cellar*). Superficie subterránea cálida (`#0c0a08` y `#181512`), tinta blanca de alto contraste (`#ffffff`) y único acento en oro viejo de barrica (`#c9a45a`).
- **Idioma único:** Español (`lang="es"`), sin selector de idioma ni fragmentos en inglés en el contenido público.
- **Ritmo espacial:** Alternancia estricta de fondos (`#0c0a08` ↔ `#181512`), una sección por pantalla (`100svh`, con `#bodega` en `200svh` fijada por scroll en escritorio) y márgenes simétricos en cuadrícula de 12 columnas (`max-width: 1280px`).

## 2. Tokens de color
| Token | Valor | Uso principal | Contraste verificado |
| --- | --- | --- | --- |
| `--p-bg` | `#0c0a08` | Fondo principal de página | Base obsidiana cálida |
| `--p-surface` | `#181512` | Secciones alternas (`#bodega`, `#visita`), controles y contenedores de tienda | Superficie de roble tostado |
| `--p-ink` | `#ffffff` | Titulares y cuerpo de lectura | > 17:1 sobre `--p-bg` / `--p-surface` |
| `--p-muted` | `#b5aea4` | Metadatos, subtítulos de fila y avisos legales | > 7:1 sobre `--p-bg` y `--p-surface` |
| `--p-accent` / `--p-action` | `#c9a45a` | Botón primario, indicador activo de pestaña, borde activo de capítulos y punto de navegación | ~9.1:1 con tinta `#0c0a08` |
| `--p-accent-ink` | `#0c0a08` | Texto sobre botones y pestaña activa `--p-accent` | > 9:1 |

## 3. Tipografía y escala
- **Display (`--font-display`):** `"Newsreader", Georgia, serif`, peso base `400`, tracking `-0.018em` (XL `-0.025em`), escala `--ly-scale: 1.06`. En `.hero--split` `h1`: `clamp(36px, 4.1vw, 58px)`.
- **Texto e interfaz (`--font-text`):** `"Hanken Grotesk", system-ui, sans-serif`, cuerpo a `16px–18px`, etiquetas y controles en peso `500` con `font-variant-numeric: tabular-nums` en precios.

## 4. Componentes y patrones
- **Cabecera dividida (`header.nav.nav--split`):** 3 enlaces anclados a encabezados de sección (`#bodega`, `#tienda`, `#visita`), marca centrada con isotipo vectorial propio ([assets/img/logo-isotipo.svg](assets/img/logo-isotipo.svg), doble aro dorado + racimo de Tinta de Toro) junto a `Valdefranco`, píldora viva de cesta (`[data-nav-cart]`, oculta cuando el conteo es `0`) y CTA principal `Explorar vinos`. En móvil se acompaña de barra inferior fija `.actionbar`.
- **Sello oficial completo ([assets/img/logo-valdefranco.svg](file:///Users/administrador/Downloads/economía/pagina-web/assets/img/logo-valdefranco.svg)) y favicon ([favicon.svg](favicon.svg)):** Doble anillo dorado `#c9a45a` sobre `#0c0a08` con corona circular animada `VALDEFRANCO ·` girando de forma continua (`28s`, pausada bajo `prefers-reduced-motion`) y grabado lineal monocromo en `#c9a45a` (sin rellenos de color) de un racimo de Tinta de Toro con hoja posado de lado sobre duela de barrica, presentado a `216 px` en el cierre del pie (`156 px` en tableta y `104 px` en móvil).
- **Portada dividida (`hero--split`):** Texto, datos clave de viñedo (`15 ha en vaso` · `Jue–dom` · `24–48 h`) y dos acciones a la izquierda (`span-5`); fotografía de copa de Tinta de Toro sobre barricas francesas en luz ámbar a la derecha (`span-6 start-7`).
- **Capítulos de bodega (`#bodega`, `pinned-chapters`):** Progresión en tres pasos (`Viñedo viejo prefiloxérico`, `Elaboración sostenible y CO₂`, `Cata comentada y etiqueta QR`) fijada en escritorio durante el scroll y apilada con fila imagen/texto en tableta y teléfono.
- **Tienda directa con pestañas deslizantes (`#tienda`):** Conmutador accesible `role="tablist"` con deslizador dorado `.shop-tabs__glider` y entrada escalonada (`@keyframes vf-card-in`). Panel `Vinos de Toro` con tres `.tile.span-4` abiertas (sin borde recargado, `1:1` sobre `#221d18` en escritorio/tableta y filas horizontales `112x112` en móvil); panel `Packs y cata` en rejilla compartida (`grid-area: 1 / 1`) para mantener altura de sección invariable (`SR-2`).
- **Visita y solicitud directa (`#visita` / `#reservar`):** Dirección en Comarca de Toro, tabla inline de horarios (`data-assumed`), formulario accesible (`novalidate` con errores en línea y controles `+`/`−` en `.booking-selection`) y fotografía vertical derecha (`.pl-photo--end`).

## 5. Movimiento y accesibilidad
- Desplazamiento suave bajo demanda al pulsar enlaces de ancla (`assets/site.js`) acompañado de pulso sutil `.is-arriving` en el encabezado destino.
- Respeto estricto a `@media (prefers-reduced-motion: reduce)`: desactiva transiciones de deslizador, entradas de tarjetas, pulso de navegación y fijado de capítulos (`pinned-chapters` pasa a rejilla estática).
- Foco visible contrastado (`outline: 3px solid var(--ink)` y `scroll-margin-top: 96px` en controles de pestaña) y todos los controles táctiles `>= 44 px`.
