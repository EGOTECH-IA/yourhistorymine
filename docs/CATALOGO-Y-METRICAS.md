# Catálogo, clasificación y métricas de audiencia

**Decisión de producto (21/12/2026).** Alcance inicial: Franco como único creador y único moderador del equipo de Your Story, Mine. No abrir altas de otros autores todavía. El sistema se diseñará con roles ampliables para el futuro.

## 1. Catálogo y tabla

Dos vistas complementarias del mismo catálogo: cards cinematográficas para descubrir obras, y una tabla de las obras publicadas con los contadores de YouTube.

- Orden principal: cantidad absoluta de «Me gusta» de YouTube, de mayor a menor, sin sumar vistas ni compartidas y sin restar dislikes. No usar puntos, porcentajes de popularidad ni métricas derivadas de la API. Desempate visual estable por título; mismos likes, misma posición. Si no hay dato verificable, mostrar «—» y no asignar posición. Validar ante YouTube el uso de clasificación pública entre distintos titulares antes de habilitarla en beta externa; no combinar/totalizar datos autorizados de diferentes canales.
- Columnas: posición, obra, autor, formato/género, Me gusta (YouTube), reproducciones (YouTube), estado/plataforma. No incorporar compartidas ni YouTube Analytics: fuera del alcance por decisión del fundador. Solo Me gusta y reproducciones.
- No solicitar ni mostrar compartidas, dislikes, comentarios, texto de comentarios ni ingresos. No crear un sistema de votos paralelo, no insertar interacciones ficticias. Mostrar fuente y hora/fecha de actualización, no confundir un dato nulo con cero.
- Obras no estrenadas: tarjetas marcadas «En desarrollo», fuera de la tabla de popularidad hasta que exista un vídeo público, aprobado y válido. La versión inicial puede mostrar un estado vacío honesto.
- Cards: portada autorizada, título, sinopsis sin spoilers, formato, géneros, créditos, idioma, duración y clasificación por edades cuando existan datos reales. Detalle con reproductor oficial y enlace al vídeo; tráiler y reels/Shorts opcionales, solo si se crean, hay derechos y el equipo decide publicarlos. No sumar métricas de piezas promocionales a las de la película principal. Para series definir tratamiento de episodios y obra principal antes de clasificarlas; no agregar datos de episodios arbitrariamente.

### Descubrimiento y clasificación por formato

El inicio prioriza descubrir historias, no solo el ranking histórico. La primera etapa tiene un único creador y curador: Franco. Cada sección se muestra únicamente cuando contiene obras publicadas, elegibles y datos o decisiones editoriales reales; no llenar espacios vacíos con falsos estrenos o tendencias.

| Sección | Criterio |
|---|---|
| Nuevos estrenos | Fecha de publicación en el catálogo, recientes primero (ventana inicial de 30 días, configurable, hasta 10). |
| Selección de la semana | Elección editorial del moderador/equipo con fechas de inicio/fin; independiente de likes. Renovación semanal. |
| Recomendaciones del equipo | Selección editorial que puede destacar obras nuevas, géneros menos visibles o producciones antiguas; no personalizada por defecto ni vendida como una decisión algorítmica. |
| Tendencias | Descubrimiento reciente en Your Story, Mine, no diferencias de contadores de YouTube. Propuesta futura: visitas válidas a fichas propias en los últimos 7 días, sin rastrear reproducciones de YouTube, con deduplicación, control de abuso, privacidad y volumen mínimo antes de publicar; identificar claramente que la fuente es nuestra web. No mostrar esta sección hasta implementarla con datos suficientes. |
| Top 10 por formato | Hasta 10 obras con likes públicos verificables, ordenadas por ese campo original y dentro de su formato; con menos títulos, mostrar «Más queridos» sin fingir diez. Solo habilitar comparaciones entre titulares cuando se haya validado el uso ante YouTube. |

El ranking completo tiene pestañas **General, Cortos, Películas, Series y Documentales**. Cada una calcula posiciones dentro del conjunto filtrado por tipo, con el mismo criterio de likes originales; no es una mezcla de métricas. El catálogo conserva además filtros por género y búsqueda. Las cards de descubrimiento llevan a la ficha de obra, no a otra tabla. Las novedades y recomendaciones no dependen de superar el número de likes de producciones anteriores. Evitar duplicar filas innecesariamente si hay muy pocas obras.

Implementación prevista: campos editoriales `publishedAt`, `recommended`/orden editorial, selección semanal con período, permisos del equipo y auditoría; las tendencias tienen fuente propia separada y quedan para una fase posterior, sin ampliar la sincronización de YouTube (solo likes y reproducciones). No guardar series históricas ni calcular crecimiento semanal a partir de API Data. Aplicar las mismas reglas de retirada y elegibilidad en todas las secciones.

## 2. Disponibilidad real de métricas

| Métrica | Fuente oficial | Visibilidad y reglas |
|---|---|---|
| Me gusta | YouTube Data API v3, videos.list, part=statistics, statistics.likeCount | Contador público cuando se ofrece; número exacto devuelto, puede faltar. |
| Reproducciones | YouTube Data API v3, statistics.viewCount | Contador público según definición vigente de YouTube; no equivale a espectadores únicos ni reproducciones monetizadas. |

Obtener los campos públicos mediante la API con credenciales de servidor, en lotes según límites oficiales. No integrar Analytics ni pedir permisos adicionales para compartidas o ingresos. Atribuir datos a YouTube junto a cada presentación; las métricas y decisiones editoriales propias deben diferenciarse de las de YouTube.

## 3. Sincronización propuesta

- NestJS + Prisma/PostgreSQL. Tarea programada inicial cada 6 horas (configurable según cuota y disponibilidad; no tiempo real). Consultar solo vídeos del catálogo y leer únicamente los campos necesarios; comprobar estado de vídeo, visibilidad e inserción. Reconciliar errores transitorios sin inventar ceros ni asumir borrado por un fallo de red.
- `VideoMetricSnapshot`: videoId, likeCount y viewCount opcionales (enteros no negativos sin pérdida de precisión), fecha de consulta, fuente, expiración y fundamento de acceso. Mantener un único registro vigente por vídeo (upsert); no guardar una serie histórica innecesaria. La web consume nuestra API y nuestra base de datos, no consulta YouTube directamente.
- Si no hay credenciales/configuración, indicar métricas no disponibles; no simular integración. Manejar rate limits, retries, deduplicación, expiración y borrado. No exponer claves ni tokens.
- Comprobar política de almacenamiento y presentación de YouTube: datos públicos sin autorización específica deben refrescarse o eliminarse dentro de 30 días; estadísticas autorizadas pueden conservarse bajo condiciones específicas y requieren reverificar permisos y existencia del vídeo al menos cada 30 días. Atender revocaciones y solicitudes de borrado según plazos de política; no retener capturas o exportaciones para eludir estas reglas. No publicar Analytics privado por haber recibido OAuth ni construir una clasificación derivada/compuesta.
- Antes de la beta externa, verificar con YouTube que ordenar contadores públicos originales por likes de vídeos de distintos titulares es un caso admitido; distinguir ordenación de campos originales de agregación/derivación prohibidas. Si no se admite, conservar tabla de datos individuales sin ranking comparativo hasta resolverlo.

## 4. Historias que llegan a otras plataformas

La fecha de última consulta válida en YouTube y la ficha editorial histórica son conceptos diferentes. Flujo simple: YouTube Data API → backend (tarea programada) → registro vigente de PostgreSQL → tabla web. Mientras el vídeo exista, sobrescribir con los contadores reales. Si desaparece, no sobrescribir con cero: marcar fecha de corte e iniciar el proceso de retirada y expiración/borrado de API Data. La permanencia pública del último valor depende de lo que permitan las políticas aplicables, no de la capacidad técnica de guardarlo.

- Retirar de reproducción y detener promoción si el vídeo se borra o deja de estar disponible, según el procedimiento de participación. Si el creador informa destino y el equipo verifica y aprueba el hecho con autorización, activar su ficha histórica en la futura sección «Historias que llegaron más lejos».
- Objetivo solicitado: que la fila conserve su contexto histórico, indique plataforma de destino y enlace oficial, y los contadores de YouTube queden fijados al último dato válido, con fecha de corte, **solo si YouTube permite la conservación y exhibición en ese caso**. No asumir que una firma autoriza almacenar datos de API indefinidamente después de borrar un vídeo. Confirmar expresamente esta modalidad con YouTube antes de implementarla; no mezclar contadores de Netflix u otra plataforma con YouTube.
- Si no se permite conservar métricas tras retirada/eliminación/revocación, suprimirlas y mostrar «— / Histórico no disponible»; mantener ficha y destino externo verificados con autorización separada, sin posición numérica inventada ni inclusión comparativa por un dato vencido. No usar screenshots, scraping ni la entrada manual de las mismas estadísticas para eludir la política.
- Si la obra informa cambio de plataforma pero el vídeo sigue público, la posibilidad de exhibir datos históricos sigue condicionada por reglas de actualización y autorización; en cualquier caso diferenciar claramente el período histórico de las cifras actuales.
- No implementar la sección de trayectorias hasta el primer caso real autorizado. No mostrar logotipos o materiales de plataformas sin permiso.

## 5. Moderación y etapas

- Piloto: Franco único creador y único moderador autorizado. El administrador inicial tiene facultades editoriales; no habilitar registro de terceros. No moderación de comentarios ni sistema de comentarios propios.
- Fase 1: terminar primera obra, diseño de cards/ficha, tabla general y por formato con datos reales cuando exista el primer vídeo, novedades y secciones editoriales cuando haya contenidos.
- Fases 2–3: backend, persistencia, sincronización Data API, métricas y permisos, verificación YouTube; no implementar panel Analytics/shares.
- Fase 4: revisar cumplimiento de políticas de API para rankings, almacenamiento, privacidad, derechos, retirada y exhibición histórica; validar antes de incorporar otros titulares.
- Fase 5: beta, varios titulares únicamente si los controles y permisos están preparados; TEAM ampliable por roles, no hardcodear otros moderadores.
- Aceptación: orden correcto por likes originales; empate estable; dato ausente no equivale a 0; sin comentarios/dislikes; no se asigna posición a proyectos no estrenados; no hay mezcla de métricas de trailers/obras; pestañas segmentan por formato; estrenos, recomendaciones y selección semanal no dependen de likes; secciones vacías se ocultan; tendencias solo con datos válidos propios; error de sincronización no inventa datos; borrado/revocación suprime datos según política; histórico no aparece sin caso verificado; solo se solicitan likes y reproducciones.

## Fuentes oficiales consultadas

- [YouTube Data API: Video / statistics](https://developers.google.com/youtube/data/reference/rest/v3/videos)
- [YouTube: políticas de desarrolladores, sección III.E](https://developers.google.com/youtube/terms/developer-policies)
- [YouTube: políticas adicionales de datos históricos y métricas derivadas (requieren aceptación específica)](https://developers.google.com/youtube/terms/derived-metrics-policy)

La documentación no constituye aprobación por parte de YouTube. Los límites de retención y publicación deben revalidarse antes de activar la integración.
## Catálogo editorial escrito — ampliación 25/12/2026

La lectura replica la experiencia de descubrimiento del catálogo audiovisual, reutilizando componentes, filtros y reglas editoriales: sección de historias escritas y ebooks, novedades, selección semanal, recomendaciones, tendencias cuando haya datos suficientes, tablas generales y por formato/género, fichas de autor y obra, Me gusta y acción de compartir mediante enlace público. Solo obras publicadas y aprobadas; borradores y descargas privadas excluidos.

Las métricas escritas son propias de YourHistoryMine, independientes de YouTube. Propuesta: un Me gusta por cuenta y obra, reversible, recuento en servidor y controles contra manipulación; tablas por Me gusta, sin mezclar cifras audiovisuales y escritas. Compartir es una acción explícita; no confundir clics de compartir con publicaciones externas confirmadas. La restricción anterior sobre métricas de compartidas de YouTube sigue vigente. Medición de compartidas propias, lecturas y tendencias pendiente de definir con privacidad y criterios verificables. Reutilizar infraestructura y moderación, sin duplicar catálogo ni inventar actividad. Implementación pendiente.
