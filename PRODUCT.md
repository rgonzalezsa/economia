<!-- impeccable:product-schema 1 -->
# Bodega Valdefranco

## Qué es y objetivo
Web oficial de **Bodega Valdefranco** (bodega propia y tienda directa de enoturismo en la comarca de la D.O. Toro, entre Zamora y Valladolid). Presenta la bodega de autor en clave oscura contemporánea (`#0c0a08` negro cálido de bodega, `#181512` barrica, `#c9a45a` oro viejo y tipografía `Newsreader` + `Hanken Grotesk`), totalmente en español. Permite recorrer el proceso desde el viñedo viejo prefiloxérico hasta la sala de catas, explorar y filtrar los vinos y packs con transiciones animadas (`Todos`, `Vinos`, `Packs y cata`), añadir referencias a la solicitud y reservar visita o pedido directo sin intermediarios.

## Plataforma y pila
- **Plataforma:** `web` (sitio responsivo de escritorio, tableta y móvil).
- **Tecnología:** HTML5 semántico, CSS moderno (sobre el sistema base y tokens de diseño en `assets/`) y JavaScript modular sin frameworks externos.

## Datos reales del proyecto (documentación aportada)
- **Ubicación:** Comarca de Toro (entre Zamora y Valladolid), D.O. Toro, España.
- **Viñedo y materia prima:** 15 ha de viñedo viejo prefiloxérico de Tinta de Toro en vaso y secano, con sensores de humedad y manejo ecológico de baja intervención.
- **Bodega y sostenibilidad:** Aislamiento subterráneo en edificio tradicional, aprovechamiento de energía solar y control aéreo de CO₂ en sala de fermentación (Ley 31/1995 de PRL).
- **Experiencia enoturística:** Ruta de 2,5 h por viñedo, elaboración y cata comentada (acceso adaptado y servicio con agua bajo norma UNE-ISO 13810), grupos reducidos hasta 15 personas, visita virtual 360° y venta directa sin intermediarios ni comisiones de plataformas externas.
- **Trazabilidad y envíos:** Etiquetado nutricional/ingredientes mediante QR conforme al Reglamento UE 2021/2117. Envíos directos desde bodega: 24–48 h en península ibérica y 48–72 h en Portugal.

## Datos orientativos marcados con `data-assumed`
- **Horarios de apertura (`data-assumed`):** Jueves a domingo con pases a las 11:00 y 17:00; lunes a miércoles cerrado.
- **Tarifas orientativas (`data-assumed`):** Cata y recorrido (25,00 €), Valdefranco Roble (14,50 €), Valdefranco Reserva Pie Franco (28,00 €), Valdefranco Ecológico (17,50 €), Pack Visita y Botella (40,00 €).
- **Dirección de formulario de reserva (`placeholder`):** `mailto:hola@valdefranco.example` hasta que el cliente facilite el endpoint real de reservas.

## Navegación, idioma e interactividad
- **Idioma:** Íntegramente en español (`lang="es"`). Sin selector de idioma.
- **Estructura (`hero--split` + `pinned-chapters` + tienda con pestañas animadas + reserva directa):**
  1. **Portada dividida (`hero--split`):** Titular, hechos clave de producción y dos botones (`Explorar vinos` / `Reservar visita`) a la izquierda; copa y barricas en sala oscura de bodega a la derecha.
  2. **La bodega en 3 capítulos (`#bodega`, `pinned-chapters`):** Viñedo viejo prefiloxérico, elaboración sostenible con control de CO₂ y cata comentada con QR de trazabilidad.
  3. **Tienda directa (`#tienda`):** Pestañas animadas (`Todos`, `Vinos`, `Packs y cata`) con transición fluida de tarjetas, selección directa de botellas/packs y cesta resumen sincronizada con el formulario.
  4. **Visita, horario y reserva (`#visita`, `#reservar`):** Datos prácticos de Toro (horario, accesibilidad, prevención CO₂), galería de cata y formulario de solicitud directa con validación accesible.
  5. **Pie de cierre (`footer#contact`):** Reserva directa y créditos fotográficos en [credits.html](credits.html).
