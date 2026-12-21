# Catálogo, clasificación y métricas de audiencia

**Decisión de producto (21/12/2026).** Alcance inicial: Franco como único creador y único moderador del equipo de Your Story, Mine. No abrir altas de otros autores todavía. El sistema se diseñará con roles ampliables para el futuro.

## 1. Catálogo y tabla

Dos vistas complementarias del mismo catálogo: cards cinematográficas para descubrir obras, y una tabla de las obras publicadas con los contadores de YouTube.

- Orden principal: cantidad absoluta de «Me gusta» de YouTube, de mayor a menor, sin sumar vistas ni compartidas y sin restar dislikes. No usar puntos, porcentajes de popularidad ni métricas derivadas de la API. Desempate visual estable por título; mismos likes, misma posición. Si no hay dato verificable, mostrar «—» y no asignar posición. Validar ante YouTube el uso de clasificación pública entre distintos titulares antes de habilitarla en beta externa; no combinar/totalizar datos autorizados de diferentes canales.
- Columnas: posición, obra, autor, formato/género, Me gusta (YouTube), reproducciones (YouTube), estado/plataforma. Las compartidas son un objetivo opcional, solo si se confirma que su alcance y visibilidad son permitidos; por defecto permanecen en el panel privado del titular con OAuth.
- No solicitar ni mostrar dislikes, comentarios, texto de comentarios ni ingresos. No crear un sistema de votos paralelo, no insertar interacciones ficticias. Mostrar fuente y hora/fecha de actualización, no confundir un dato nulo con cero.
- Obras no estrenadas: tarjetas marcadas «En desarrollo», fuera de la tabla de popularidad hasta que exista un vídeo público, aprobado y válido. La versión inicial puede mostrar un estado vacío honesto.
- Cards: portada autorizada, título, sinopsis sin spoilers, formato, géneros, créditos, idioma, duración y clasificación por edades cuando existan datos reales. Detalle con reproductor oficial y enlace al vídeo; tráiler y reels/Shorts opcionales, solo si se crean, hay derechos y el equipo decide publicarlos. No sumar métricas de piezas promocionales a las de la película principal. Para series definir tratamiento de episodios y obra principal antes de clasificarlas; no agregar datos de episodios arbitrariamente.

## 2. Disponibilidad real de métricas

| Métrica | Fuente oficial | Visibilidad y reglas |
|---|---|---|
| Me gusta | YouTube Data API v3, videos.list, part=statistics, statistics.likeCount | Contador público cuando se ofrece; número exacto devuelto, puede faltar. |
| Reproducciones | YouTube Data API v3, statistics.viewCount | Contador público según definición vigente de YouTube; no equivale a espectadores únicos ni reproducciones monetizadas. |
| Compartidas | YouTube Analytics API, reports.query, shares | Cuenta acciones desde el botón de compartir de YouTube; no todos los envíos/copias de enlaces. Requiere OAuth del propietario, con permisos mínimos de lectura según documentación vigente. Latencia típica de 48–72 h; no es contador público de videos.list. Mostrar inicialmente al propietario en privado; no publicar hasta confirmar expresamente que la política de uso/visibilidad lo permite. |

Obtener los campos públicos mediante la API con credenciales de servidor, en lotes según límites oficiales. Para Analytics, autorización independiente y explícita, no pedir permisos de ingresos. Atribuir datos a YouTube junto a cada presentación; las métricas y decisiones editoriales propias deben diferenciarse de las de YouTube.

## 3. Sincronización propuesta

- NestJS + Prisma/PostgreSQL. Tarea programada inicial cada 6 horas (configurable según cuota y disponibilidad; no tiempo real). Consultar solo vídeos del catálogo y leer únicamente los campos necesarios; comprobar estado de vídeo, visibilidad e inserción. Reconciliar errores transitorios sin inventar ceros ni asumir borrado por un fallo de red.
- `VideoMetricSnapshot`: videoId, likeCount y viewCount opcionales (enteros no negativos sin pérdida de precisión), fecha de consulta, fuente, expiración y fundamento de acceso. Para shares, registro separado de Analytics privado con fecha/rango de datos, autorización, tenant propietario y expiración.
- Si no hay credenciales/configuración, indicar métricas no disponibles; no simular integración. Manejar rate limits, retries, deduplicación, expiración y borrado. No exponer claves ni tokens.
- Comprobar política de almacenamiento y presentación de YouTube: datos públicos sin autorización específica deben refrescarse o eliminarse dentro de 30 días; estadísticas autorizadas pueden conservarse bajo condiciones específicas y requieren reverificar permisos y existencia del vídeo al menos cada 30 días. Atender revocaciones y solicitudes de borrado según plazos de política; no retener capturas o exportaciones para eludir estas reglas. No publicar Analytics privado por haber recibido OAuth ni construir una clasificación derivada/compuesta.
- Antes de la beta externa, verificar con YouTube que ordenar contadores públicos originales por likes de vídeos de distintos titulares es un caso admitido; distinguir ordenación de campos originales de agregación/derivación prohibidas. Si no se admite, conservar tabla de datos individuales sin ranking comparativo hasta resolverlo.

## 4. Historias que llegan a otras plataformas

La fecha de última actividad en YouTube y la ficha editorial histórica son conceptos diferentes.

- Retirar de reproducción y detener promoción si el vídeo se borra o deja de estar disponible, según el procedimiento de participación. Si el creador informa destino y el equipo verifica y aprueba el hecho con autorización, activar su ficha histórica en la futura sección «Historias que llegaron más lejos».
- Objetivo solicitado: que la fila conserve su contexto histórico, indique plataforma de destino y enlace oficial, y los contadores de YouTube queden fijados al último dato válido, con fecha de corte, **solo si YouTube permite la conservación y exhibición en ese caso**. No asumir que una firma autoriza almacenar datos de API indefinidamente después de borrar un vídeo. Confirmar expresamente esta modalidad con YouTube antes de implementarla; no mezclar contadores de Netflix u otra plataforma con YouTube.
- Si no se permite conservar métricas tras retirada/eliminación/revocación, suprimirlas y mostrar «— / Histórico no disponible»; mantener ficha y destino externo verificados con autorización separada, sin posición numérica inventada ni inclusión comparativa por un dato vencido. No usar screenshots, scraping ni la entrada manual de las mismas estadísticas para eludir la política.
- Si la obra informa cambio de plataforma pero el vídeo sigue público, la posibilidad de exhibir datos históricos sigue condicionada por reglas de actualización y autorización; en cualquier caso diferenciar claramente el período histórico de las cifras actuales.
- No implementar la sección de trayectorias hasta el primer caso real autorizado. No mostrar logotipos o materiales de plataformas sin permiso.

## 5. Moderación y etapas

- Piloto: Franco único creador y único moderador autorizado. El administrador inicial tiene facultades editoriales; no habilitar registro de terceros. No moderación de comentarios ni sistema de comentarios propios.
- Fase 1: terminar primera obra, diseño de cards/ficha, tabla visible con datos reales cuando exista el primer vídeo.
- Fases 2–3: backend, persistencia, sincronización Data API, métricas y permisos, verificación YouTube; el panel privado Analytics/shares se incorpora cuando se justifique.
- Fase 4: revisar cumplimiento de políticas de API para rankings, almacenamiento, privacidad, derechos, retirada y exhibición histórica; validar antes de incorporar otros titulares.
- Fase 5: beta, varios titulares únicamente si los controles y permisos están preparados; TEAM ampliable por roles, no hardcodear otros moderadores.
- Aceptación: orden correcto por likes originales; empate estable; dato ausente no equivale a 0; sin comentarios/dislikes; no se asigna posición a proyectos no estrenados; no hay mezcla de métricas de trailers/obras; error de sincronización no inventa datos; borrado/revocación suprime datos según política; histórico no aparece sin caso verificado; sólo titular accede a Analytics privado.

## Fuentes oficiales consultadas

- [YouTube Data API: Video / statistics](https://developers.google.com/youtube/data/reference/rest/v3/videos)
- [YouTube Analytics: métricas y shares](https://developers.google.com/youtube/analytics/metrics)
- [YouTube Analytics: reports.query](https://developers.google.com/youtube/analytics/reference/reports/query)
- [YouTube Analytics: modelo de datos y latencia](https://developers.google.com/youtube/analytics/data_model)
- [YouTube: políticas de desarrolladores, sección III.E](https://developers.google.com/youtube/terms/developer-policies)
- [YouTube: políticas adicionales de datos históricos y métricas derivadas (requieren aceptación específica)](https://developers.google.com/youtube/terms/derived-metrics-policy)

La documentación no constituye aprobación por parte de YouTube. Los límites de retención y publicación deben revalidarse antes de activar la integración.