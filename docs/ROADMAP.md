# Your Story, Mine — Roadmap de producto

**Estado:** v0.1.1, piloto editorial. Modelo de participación actualizado el 21/12/2026; ver [especificación de publicación, colaboración y promoción](MODELO-DE-PARTICIPACION.md). Este documento recoge el modelo acordado y el trabajo pendiente; no acredita cumplimiento jurídico ni aprobación de terceros.

## 1. Propósito y modelo

- Historias reales, ficción o combinación de ambas, convertidas en cortos, películas o series. El creador decide qué revelar, adaptar o mantener privado.
- Your Story, Mine es el escaparate editorial para descubrir obras, autores, géneros y formatos; la comunidad participa sin transferir la titularidad de su obra.
- EGOPRODUCER es el producto de producción audiovisual de EGOTECH y constituye la vía de monetización del proyecto (planes o consumo de producción, por definir). El catálogo no cobra al espectador en el modelo inicial ni retiene ingresos de YouTube de los creadores. El uso del canal del autor no garantiza que YouTube lo admita en su programa de monetización.
- El catálogo es exclusivo para obras finalizadas mediante EGOPRODUCER con origen verificable, consentimiento por obra, colaboración de YouTube aceptada con [@yourstorymine_ok](https://www.youtube.com/@yourstorymine_ok) y aprobación del equipo de Your Story, Mine. La publicación independiente sigue disponible sin esos requisitos editoriales.
- Your Story, Mine puede financiar campañas selectivas de Instagram dirigidas al enlace original del vídeo colaborativo. No descuenta publicidad de los ingresos del creador ni garantiza campañas, visualizaciones o ingresos. El beneficio propio es el crecimiento de comunidad y la demanda de producción de EGOPRODUCER.
- «Open source de las historias» expresa acceso y participación creativa, no una licencia abierta obligatoria: cada autor conserva sus derechos y decide si concede una licencia específica adicional.
- Arranque con Franco como único creador, administrador editorial y único moderador del equipo de Your Story, Mine. Obras piloto: *Dar, sin esperar* y *La relación más tóxica de mi vida*. No publicar los relatos privados ni revelar giros argumentales sin autorización.

## 2. Roadmap por etapas y criterios de salida

| Fase | Entregables | Criterio de salida |
|---|---|---|
| 0 — Base (v0.1) | Marca, inicio, catálogo móvil/escritorio, búsqueda, filtros, fichas individuales con URL compartible, prototipo de borrador, documentación y pruebas unitarias | Build reproducible; proyectos claramente en desarrollo; ningún vídeo falso |
| 1 — Piloto personal | Crear y finalizar primera obra en EGOPRODUCER; portada, sinopsis, clasificación, idiomas; perfil de Franco; catálogo con enlace/embed real; tabla por Me gusta y reproducciones reales; desplegar dominio HTTPS | Una obra propia reproducible desde el canal autorizado, sin datos privados |
| 2 — Infraestructura | NestJS, Prisma, PostgreSQL, autenticación, permisos, perfiles de creador, panel privado y borradores persistentes; almacenamiento temporal privado; auditoría y backups | Pruebas de permisos, datos persistentes, restauración probada y entornos separados |
| 3 — Producción conectada | Contrato de trabajos con EGOPRODUCER, render asíncrono, estados y coste estimado, entrega, reintentos; OAuth YouTube para el canal de Franco; carga y confirmación de estado, sincronización de contadores públicos YouTube Data API, trazabilidad artefacto→videoId, elección independiente/colaborativa | Ciclo extremo a extremo con cuenta propia, autorización revocable, sin descargar/subir manualmente; origen EGOPRODUCER comprobable |
| 4 — Curación y cumplimiento | Cola del equipo de Your Story, Mine, revisión asistida, derechos y consentimiento por obra, colaboración YouTube verificada, política editorial, campañas selectivas, denuncias, retirada y apelación; consulta jurídica ES/AR y validación de políticas API para ranking entre titulares y datos históricos | Validación jurídica y pruebas de publicación condicionada; comprobar colaboración y enlace publicitario antes de abrir a terceros |
| 5 — Beta cerrada | Creadores invitados, onboarding con educación de derechos, canal propio conectado, perfiles, catálogo por género/país/idioma/formato, métricas básicas, episodios y temporadas | Varios autores prueban ambas modalidades sin gestionar manualmente archivos ni enlaces; invitación de colaboración manual mientras no haya API documentada; retirada fiable |
| 6 — Apertura gradual | Registro público si procede, TEAM ampliado, moderación escalable, descubrimiento y colecciones, accesibilidad, internacionalización y controles de abuso | Cumplimiento aplicable, capacidad operativa, seguridad y financiación verificados |

No se fija fecha artificial para cada fase: pasar de etapa cuando los criterios estén satisfechos. Prioridad actual: terminar y publicar una obra personal, no construir todas las integraciones a la vez.

## 3. Experiencia objetivo

1. El autor redacta o importa una historia en EGOPRODUCER, decide formato y genera materiales; puede hacer cambios antes del render final.
2. Revisa el resultado y completa información editorial y declaración de derechos (personas, música, voces, imágenes, materiales de terceros, IA y menores cuando corresponda). La interfaz explica conceptos en lenguaje sencillo y pide confirmación específica por obra.
3. Conecta su propio canal YouTube mediante OAuth y elige de manera explícita entre publicación independiente y colaborativa. Ambas opciones conservan su autoría e ingresos atribuidos por YouTube; la independiente no se incorpora al catálogo. Ninguna viene preseleccionada. Autoriza la carga concreta, y EGOPRODUCER envía el archivo automáticamente vía API.
4. El sistema guarda el identificador de vídeo, comprueba procesamiento, canal, visibilidad e inserción. Vincula el videoId con el artefacto final verificado de EGOPRODUCER. El autor mantiene el control de publicación y privacidad.
5. En modalidad colaborativa, el autor presta consentimiento específico para catálogo, colaboración y promoción; el equipo de Your Story, Mine revisa el contenido y gestiona la aceptación de la invitación de colaboración de YouTube con @yourstorymine_ok tras aprobar la obra. La colaboración se gestionará inicialmente en Studio (no hay API pública documentada para automatizar invitaciones). La aprobación solo afecta al catálogo; si se rechaza, el autor puede conservar su vídeo y corregir o apelar.
6. Solo con origen EGOPRODUCER verificado, vídeo público e insertable, consentimiento vigente, colaboración aceptada y aprobación editorial, se publica la ficha con el reproductor oficial y el enlace original, sin duplicar ni realojar el vídeo. Comprobar periódicamente disponibilidad y condiciones de permanencia; ante retirada, ocultar ficha y detener publicidad bajo nuestro control.
7. Si el equipo selecciona la obra para una campaña, Your Story, Mine financia publicidad de Instagram con enlace directo al vídeo original colaborativo. Los ingresos atribuidos por YouTube y las visualizaciones corresponden al canal original, no se reparten automáticamente ni se descuentan gastos de la campaña. El canal y la obra deben ser elegibles; no garantizar monetización, alcance ni horas válidas. Las campañas se eligen según presupuesto.

### Editorial

Formatos: cortometraje, película, serie (temporadas y episodios), otros formatos solo al validar la demanda. Géneros y etiquetas revisables, clasificación por edades, idioma, origen declarado de la obra, duración y créditos. Distinguir ficción, adaptación, documental o experiencia personal; nunca exigir exponer la identidad real de terceros. Permitir seudónimos. Guardar obras privadas y borradores fuera del catálogo.

## 4. Arquitectura alineada con EGOTECH

- Web: React + TypeScript + Vite + CSS propio; i18n futura, accesibilidad, SEO, fichas y URLs indexables; no indexar borradores.
- API: NestJS, Prisma, PostgreSQL. Jobs con BullMQ/Redis cuando sean necesarios. Entornos dev/staging/prod, contenedores Docker, Nginx y TLS.
- EGOPRODUCER: integración mediante API/contrato versionado de jobs; el sistema de producción y sus workers no quedan expuestos a Internet desde la web pública. Devolver IDs de proyecto, job y artefacto final, estado y evidencia de origen verificable; vincular carga y videoId sin aceptar enlaces externos arbitrarios; almacenamiento privado de artefactos, retención limitada; evitar duplicar el motor de producción.
- YouTube Data API v3: OAuth 2.0, scopes mínimos por operación (p. ej. `youtube.upload` para carga), token cifrado servidor, revocación, cuota y cumplimiento de verificación/auditoría si aplica; carga reanudable, idempotencia, callbacks o polling. Nunca almacenar tokens en frontend. El embed oficial mantiene identidad y controles de YouTube. Consentimiento de cookies/privacidad donde sea exigible; evitar cargar el embed antes de consentimiento si corresponde.
- Solo guardar metadatos de catálogo y referencia al vídeo; cualquier archivo intermedio de producción se mantiene privado y temporal según política de retención. No realizar scraping ni eludir restricciones de YouTube, publicidad o reproducción.
- CI: lint, typecheck, pruebas unitarias, integración, E2E, análisis de dependencias y deploy condicionado. Secrets en servidor, logs sin tokens/PII, backups probados, límites y rate limiting.

### Modelo inicial propuesto (no implementado)

`User`, `CreatorProfile`, `Project`, `Series`, `Episode`, `ProductionJob`, `ProductionArtifact`, `PublicationIntent`, `YouTubeConnection`, `VideoReference`, `RightsDeclaration`, `PromotionConsent`, `Collaboration`, `CatalogSubmission`, `ReviewDecision`, `PromotionCampaign`, `Report`, `Appeal`, `AuditEvent`.

Estados separados para evitar confusión:
- Producción: DRAFT → QUEUED → RENDERING → READY / FAILED.
- Vídeo: NOT_CONNECTED → UPLOADING → PROCESSING → AVAILABLE / UNAVAILABLE / FAILED.
- Modalidad: INDEPENDENT / COLLABORATIVE (elección explícita del autor).
- Colaboración: PENDING / ACCEPTED / REJECTED / WITHDRAWN; evidencia registrada por miembro autorizado del equipo.
- Campaña: PROPOSED / APPROVED / ACTIVE / PAUSED / ENDED; presupuesto y autorización separados.
- Editorial: DRAFT → SUBMITTED → UNDER_REVIEW → APPROVED / CHANGES_REQUESTED / REJECTED → PUBLISHED / HIDDEN / WITHDRAWN.

Roles: visitante, creador, revisor TEAM, administrador. Solo el creador autoriza sus cargas; revisores limitados a asignaciones; administradores gestionan permisos y retiradas. Separación de estados, auditoría de acciones y control de concurrencia.

## 5. Moderación y derechos: antes de beta externa

- Revisión previa humana obligatoria para el catálogo. IA para señalar posibles infracciones, contenido violento/explícito, explotación, odio, engaños, spam, uso no consentido de identidades o materiales, errores de clasificación y metadatos; no sustituye al criterio del TEAM ni puede garantizar originalidad.
- Política editorial pública, normas de comunidad, conflictos de interés, trazabilidad de decisiones y procedimiento de escalado. Revisores voluntarios solo tras validar encuadre legal y responsabilidades; no asumir que la ausencia de sueldo elimina obligaciones.
- Términos aceptados y versionados, consentimiento explícito por obra para colaboración, exhibir referencia, sinopsis y portada, y promoción (incluidos extractos y publicidad autorizados), declaración de derechos, licencia no exclusiva y limitada a lo necesario; retirada disponible. No apropiarse de historias ni pedir licencias desproporcionadas.
- Derechos de música, voces, imagen, guiones, intérpretes, material generado por IA y licencias de recursos. Informar al autor con ejemplos y checklist, no solo una casilla de aceptación. Verificar identidad/edad cuando sea legalmente necesario. No confundir aceptación de términos, el filtro TEAM ni la aprobación de YouTube con prueba de titularidad.
- Denuncias de terceros y retirada rápida, apelación, contacto accesible, medidas frente a abusos, conservación proporcional de evidencias, transparencia. Protocolo separado para situaciones urgentes y protección de menores.
- Política de privacidad, minimización, eliminación/exportación de datos, base jurídica, cookies y encargados/subencargados; transferencias internacionales cuando correspondan. Evaluar RGPD/LSSI/DSA para España/UE y normativa argentina de datos y servicios aplicable.

## 6. Validación jurídica y políticas externas

El planteamiento reduce almacenamiento y distribución propia, pero **los embeds, OAuth y moderación no garantizan una exención de obligaciones audiovisuales o de propiedad intelectual**. Una selección editorial de obras ajenas puede ser relevante para su clasificación. Consultar con la autoridad/asesoría competente con el modelo exacto y determinar jurisdicción según establecimiento, público y operación. No dar por hecho que una validación argentina cubre España ni viceversa.

- España: Ley 13/2022, General de Comunicación Audiovisual; consultar autoridad competente/CNMC por posible catálogo editorial o prestación audiovisual y registro si procede. Confirmar asimismo los requisitos de servicios intermediarios, consumo y propiedad intelectual.
- Argentina: consultar ENACOM/autoridad competente y asesoría local sobre encuadre de un catálogo con reproductores externos, titularidad y obligaciones. Revisar Ley 26.522 y normativa vigente/aplicable, sin presumir que toda web de enlaces es un servicio regulado.
- Pregunta de consulta: «Proyecto web que selecciona e incrusta obras alojadas en YouTube en canales de sus autores; los autores conservan titularidad, control y monetización; sin alojamiento ni streaming propio; aprobación humana y colaboración de YouTube aceptada para inclusión en catálogo; admisión exclusiva de producciones verificadas de EGOPRODUCER, integración de autorización y carga en el software de producción, promoción selectiva pagada por el catálogo con enlace al vídeo original, consentimiento promocional por obra y sin participación en ingresos del autor. ¿Requiere inscripción, licencia, obligaciones específicas o procedimiento de notificación en nuestra jurisdicción?»
- Consultar antes de captar terceros o hacer apertura internacional. Registrar respuesta y requisitos, ajustar diseño y términos; la documentación no sustituye asesoramiento profesional.

Fuentes oficiales para revalidar antes de producción:
- [BOE: Ley 13/2022](https://www.boe.es/eli/es/l/2022/07/07/13/con)
- [CNMC: sector audiovisual](https://www.cnmc.es/ambitos-de-actuacion/audiovisual)
- [ENACOM: consultas](https://www.enacom.gob.ar/consultas_p5324)
- [YouTube API: videos.insert](https://developers.google.com/youtube/v3/docs/videos/insert)
- [YouTube API: políticas del desarrollador](https://developers.google.com/youtube/terms/developer-policies)
- [YouTube API: funcionalidad mínima](https://developers.google.com/youtube/terms/required-minimum-functionality)

## 7. Retirada y trayectoria externa (activación por caso real)

- Fase 4: incluir en el panel privado la retirada inmediata y voluntaria del catálogo, sin borrar el vídeo del autor, con motivos opcionales y notificación al equipo. La detección automática de indisponibilidad suspende publicaciones y campañas; no deducir una venta a otra plataforma sin evidencia.
- Si el autor informa una distribución externa, solicitar únicamente plataforma, enlace oficial y, cuando sea relevante, fecha/embargo, más autorización separada para una referencia histórica. El equipo verifica antes de publicar; no bloquear la retirada si no se aportan datos.
- Sección futura «Historias que llegaron más lejos»: **no construir ni mostrar hasta disponer del primer caso real autorizado, verificado y aprobado**. Ficha textual y enlace oficial, sin alojar ni resubir películas, sin imágenes no autorizadas ni insinuar relación comercial con la plataforma. El creador conserva libertad de distribución.
- Objetivo: acreditar que una obra creada con EGOPRODUCER puede llegar a otras plataformas y convertir los éxitos reales de la comunidad en evidencia del potencial de producción audiovisual de bajo coste. No inventar resultados ni afirmar costes sin base verificable.
- Antes de la beta, revisar condiciones de retirada, aviso voluntario, consentimiento histórico y privacidad. No añadir cesiones de derechos de republicación para esta finalidad. Flujo, propuesta de términos y criterios de aceptación en [Modelo de participación, sección 6](MODELO-DE-PARTICIPACION.md#6-retirada-del-catálogo-y-trayectoria-de-las-obras).

## 8. Catálogo, clasificación y métricas

- Cards y fichas de producciones con diseño cinematográfico, géneros, créditos y sinopsis; tráiler y reels opcionales cuando existan y el equipo decida incorporarlos.
- Inicio de descubrimiento: nuevos estrenos, selección semanal, recomendaciones editoriales y Top 10 por formato (o «Más queridos» cuando haya menos obras), visibles solo con contenido elegible. Tendencias futuras basadas en visitas propias recientes a fichas (fuente separada de YouTube), solo con suficiente información y controles de privacidad/abuso.
- Clasificación general y segmentada: Cortos, Películas, Series y Documentales; posiciones recalculadas dentro del formato por likes originales. La selección editorial permite visibilidad a nuevos creadores sin depender de un ranking acumulado.
- Tabla de obras estrenadas ordenada por Me gusta de YouTube, sin dislikes, comentarios ni puntuación compuesta. Mostrar solo Me gusta y reproducciones con fuente/fecha de consulta, mediante un registro vigente por vídeo en PostgreSQL actualizado por el backend. No integrar compartidas ni Analytics. No habilitar clasificación comparativa entre canales de diferentes titulares hasta validar el uso con YouTube.
- La ficha de trayectoria puede mostrar el destino externo confirmado. La conservación de contadores congelados y su uso en la tabla tras eliminar el vídeo es un objetivo condicionado a autorización y políticas YouTube; si no está permitido, mostrar métricas no disponibles y conservar solo la referencia histórica autorizada.
- La integración real y el almacenamiento aún están pendientes. [Especificación técnica, reglas de visualización y criterios de aceptación](CATALOGO-Y-METRICAS.md).

## 9. Indicadores y próximas decisiones

Medir obras terminadas/publicadas, tasa de finalización, tiempo de revisión, rechazos/correcciones, disponibilidad de embeds, denuncias/resolución, coste efectivo de producción, inversión y clics salientes de campañas seleccionadas, conversiones a EGOPRODUCER, trayectorias externas verificadas cuando existan y satisfacción del creador. No manipular visualizaciones ni prometer monetización. Definir después del piloto planes EGOPRODUCER, tamaño y composición del TEAM, países habilitados, lenguas y licencias opcionales. Mantener el repositorio público libre de material autobiográfico privado, tokens, datos de personas y documentos confidenciales.


Especificación funcional y criterios de aceptación: [Modelo de participación y distribución](MODELO-DE-PARTICIPACION.md).

## Creación escrita y libros digitales — decisión de producto (25/12/2026)

YourHistoryMine ofrece la escritura como modalidad independiente y de igual importancia que la producción audiovisual. No exigir convertir una historia en vídeo ni conectar YouTube para escribir o leer libros.

- Espacio privado de creación: historias, capítulos y libros digitales, con borradores editables y asistencia IA opcional. El autor conserva el control de su texto.
- Descarga privada del libro; PDF y EPUB son formatos propuestos pendientes de validar. No publicar automáticamente.
- Publicación voluntaria en una sección editorial de lectura, con revisión humana previa, derechos, consentimiento, retirada y denuncias. Identidad del autor verificada privadamente antes de publicar; seudónimo público permitido. No exponer documentos de identidad.
- Separar catálogo escrito de métricas audiovisuales de YouTube; no inventar rankings ni imponer colaboración audiovisual a libros.
- Reutilizar identidad, proyectos, permisos, almacenamiento R2, medición de consumo y moderación existentes. No duplicar infraestructura. Definir editor, exportación, accesibilidad, costes, privacidad y términos antes de implementación.
- Pendiente de desarrollo: el formulario actual de borrador audiovisual no constituye un editor de libros. No activar publicación ni modificar el piloto operativo por esta decisión.

## Catálogo editorial escrito — ampliación 25/12/2026

La lectura replica la experiencia de descubrimiento del catálogo audiovisual, reutilizando componentes, filtros y reglas editoriales: sección de historias escritas y ebooks, novedades, selección semanal, recomendaciones, tendencias cuando haya datos suficientes, tablas generales y por formato/género, fichas de autor y obra, Me gusta y acción de compartir mediante enlace público. Solo obras publicadas y aprobadas; borradores y descargas privadas excluidos.

Las métricas escritas son propias de YourHistoryMine, independientes de YouTube. Propuesta: un Me gusta por cuenta y obra, reversible, recuento en servidor y controles contra manipulación; tablas por Me gusta, sin mezclar cifras audiovisuales y escritas. Compartir es una acción explícita; no confundir clics de compartir con publicaciones externas confirmadas. La restricción anterior sobre métricas de compartidas de YouTube sigue vigente. Medición de compartidas propias, lecturas y tendencias pendiente de definir con privacidad y criterios verificables. Reutilizar infraestructura y moderación, sin duplicar catálogo ni inventar actividad. Implementación pendiente.
