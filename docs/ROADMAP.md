# Your Story, Mine — Roadmap de producto

**Estado:** v0.1.0, piloto editorial. Este documento recoge el modelo acordado y el trabajo pendiente; no acredita cumplimiento jurídico ni aprobación de terceros.

## 1. Propósito y modelo

- Historias reales, ficción o combinación de ambas, convertidas en cortos, películas o series. El creador decide qué revelar, adaptar o mantener privado.
- Your Story, Mine es el escaparate editorial para descubrir obras, autores, géneros y formatos; la comunidad participa sin transferir la titularidad de su obra.
- EGOPRODUCER es el producto de producción audiovisual de EGOTECH y constituye la vía de monetización del proyecto (planes o consumo de producción, por definir). El catálogo no cobra al espectador en el modelo inicial ni retiene ingresos de YouTube de los creadores. El uso del canal del autor no garantiza que YouTube lo admita en su programa de monetización.
- «Open source de las historias» expresa acceso y participación creativa, no una licencia abierta obligatoria: cada autor conserva sus derechos y decide si concede una licencia específica adicional.
- Arranque con Franco como único creador y curador. Obras piloto: *Dar, sin esperar* y *La relación más tóxica de mi vida*. No publicar los relatos privados ni revelar giros argumentales sin autorización.

## 2. Roadmap por etapas y criterios de salida

| Fase | Entregables | Criterio de salida |
|---|---|---|
| 0 — Base (v0.1) | Marca, inicio, catálogo móvil/escritorio, búsqueda, filtros, fichas, prototipo de borrador, documentación | Build reproducible; proyectos claramente en desarrollo; ningún vídeo falso |
| 1 — Piloto personal | Crear y finalizar primera obra en EGOPRODUCER; portada, sinopsis, clasificación, idiomas; perfil de Franco; catálogo con enlace/embed real; desplegar dominio HTTPS | Una obra propia reproducible desde el canal autorizado, sin datos privados |
| 2 — Infraestructura | NestJS, Prisma, PostgreSQL, autenticación, permisos, perfiles de creador, panel privado y borradores persistentes; almacenamiento temporal privado; auditoría y backups | Pruebas de permisos, datos persistentes, restauración probada y entornos separados |
| 3 — Producción conectada | Contrato de trabajos con EGOPRODUCER, render asíncrono, estados y coste estimado, entrega, reintentos; OAuth YouTube para el canal de Franco; carga y confirmación de estado | Ciclo extremo a extremo con cuenta propia, autorización revocable, sin descargar/subir manualmente |
| 4 — Curación y cumplimiento | Cola TEAM, revisión asistida, derechos y consentimiento por obra, política editorial, denuncias, retirada y apelación; consulta jurídica ES/AR; guías y registro de decisiones | Validación de obligaciones y operación de moderación probada antes de abrir a terceros |
| 5 — Beta cerrada | Creadores invitados, onboarding con educación de derechos, canal propio conectado, perfiles, catálogo por género/país/idioma/formato, métricas básicas, episodios y temporadas | Varios autores prueban sin tener que gestionar manualmente archivos ni enlaces; retirada fiable |
| 6 — Apertura gradual | Registro público si procede, TEAM ampliado, moderación escalable, descubrimiento y colecciones, accesibilidad, internacionalización y controles de abuso | Cumplimiento aplicable, capacidad operativa, seguridad y financiación verificados |

No se fija fecha artificial para cada fase: pasar de etapa cuando los criterios estén satisfechos. Prioridad actual: terminar y publicar una obra personal, no construir todas las integraciones a la vez.

## 3. Experiencia objetivo

1. El autor redacta o importa una historia en EGOPRODUCER, decide formato y genera materiales; puede hacer cambios antes del render final.
2. Revisa el resultado y completa información editorial y declaración de derechos (personas, música, voces, imágenes, materiales de terceros, IA y menores cuando corresponda). La interfaz explica conceptos en lenguaje sencillo y pide confirmación específica por obra.
3. Conecta su propio canal YouTube mediante OAuth y autoriza una carga concreta (título, descripción, visibilidad, opciones que permita la API). EGOPRODUCER envía el archivo automáticamente vía API; nunca solicita la contraseña del canal.
4. El sistema guarda el identificador de vídeo, comprueba procesamiento, titularidad del canal, visibilidad e inserción. Si el usuario lo prefiere privado, no aparece en el catálogo. Las publicaciones y cambios de privacidad siguen bajo control del creador.
5. Solicita inclusión en Your Story, Mine; el TEAM revisa la ficha y la obra, con ayuda de IA. La aprobación es para **el catálogo**, no una autorización legal para publicar ni un control sobre su canal. Si se rechaza, comunica motivos y ofrece corrección/apelación.
6. Una vez aprobada y técnicamente disponible, el sitio incrusta el reproductor oficial de YouTube. Se puede acceder al canal y al vídeo original; no se descarga, reempaqueta ni retransmite el vídeo. Se verifica periódicamente disponibilidad; si se vuelve privado, se borra o bloquea, se oculta la reproducción.
7. Los ingresos que genere YouTube se atribuyen al canal correspondiente conforme a sus reglas. Your Story, Mine no toma una participación de esas ganancias en este modelo inicial.

### Editorial

Formatos: cortometraje, película, serie (temporadas y episodios), otros formatos solo al validar la demanda. Géneros y etiquetas revisables, clasificación por edades, idioma, origen declarado de la obra, duración y créditos. Distinguir ficción, adaptación, documental o experiencia personal; nunca exigir exponer la identidad real de terceros. Permitir seudónimos. Guardar obras privadas y borradores fuera del catálogo.

## 4. Arquitectura alineada con EGOTECH

- Web: React + TypeScript + Vite + CSS propio; i18n futura, accesibilidad, SEO, fichas y URLs indexables; no indexar borradores.
- API: NestJS, Prisma, PostgreSQL. Jobs con BullMQ/Redis cuando sean necesarios. Entornos dev/staging/prod, contenedores Docker, Nginx y TLS.
- EGOPRODUCER: integración mediante API/contrato versionado de jobs; el sistema de producción y sus workers no quedan expuestos a Internet desde la web pública. Devolver IDs y estados; almacenamiento privado de artefactos, retención limitada; evitar duplicar el motor de producción.
- YouTube Data API v3: OAuth 2.0, scopes mínimos por operación (p. ej. `youtube.upload` para carga), token cifrado servidor, revocación, cuota y cumplimiento de verificación/auditoría si aplica; carga reanudable, idempotencia, callbacks o polling. Nunca almacenar tokens en frontend. El embed oficial mantiene identidad y controles de YouTube. Consentimiento de cookies/privacidad donde sea exigible; evitar cargar el embed antes de consentimiento si corresponde.
- Solo guardar metadatos de catálogo y referencia al vídeo; cualquier archivo intermedio de producción se mantiene privado y temporal según política de retención. No realizar scraping ni eludir restricciones de YouTube, publicidad o reproducción.
- CI: lint, typecheck, pruebas unitarias, integración, E2E, análisis de dependencias y deploy condicionado. Secrets en servidor, logs sin tokens/PII, backups probados, límites y rate limiting.

### Modelo inicial propuesto (no implementado)

`User`, `CreatorProfile`, `Project`, `Series`, `Episode`, `ProductionJob`, `YouTubeConnection`, `VideoReference`, `RightsDeclaration`, `CatalogSubmission`, `ReviewDecision`, `Report`, `Appeal`, `AuditEvent`.

Estados separados para evitar confusión:
- Producción: DRAFT → QUEUED → RENDERING → READY / FAILED.
- Vídeo: NOT_CONNECTED → UPLOADING → PROCESSING → AVAILABLE / UNAVAILABLE / FAILED.
- Editorial: DRAFT → SUBMITTED → UNDER_REVIEW → APPROVED / CHANGES_REQUESTED / REJECTED → PUBLISHED / HIDDEN / WITHDRAWN.

Roles: visitante, creador, revisor TEAM, administrador. Solo el creador autoriza sus cargas; revisores limitados a asignaciones; administradores gestionan permisos y retiradas. Separación de estados, auditoría de acciones y control de concurrencia.

## 5. Moderación y derechos: antes de beta externa

- Revisión previa humana obligatoria para el catálogo. IA para señalar posibles infracciones, contenido violento/explícito, explotación, odio, engaños, spam, uso no consentido de identidades o materiales, errores de clasificación y metadatos; no sustituye al criterio del TEAM ni puede garantizar originalidad.
- Política editorial pública, normas de comunidad, conflictos de interés, trazabilidad de decisiones y procedimiento de escalado. Revisores voluntarios solo tras validar encuadre legal y responsabilidades; no asumir que la ausencia de sueldo elimina obligaciones.
- Términos aceptados y versionados, consentimiento explícito por obra para exhibir referencia, sinopsis y portada, declaración de derechos, licencia no exclusiva y limitada a lo necesario; retirada disponible. No apropiarse de historias ni pedir licencias desproporcionadas.
- Derechos de música, voces, imagen, guiones, intérpretes, material generado por IA y licencias de recursos. Informar al autor con ejemplos y checklist, no solo una casilla de aceptación. Verificar identidad/edad cuando sea legalmente necesario. No confundir aceptación de términos, el filtro TEAM ni la aprobación de YouTube con prueba de titularidad.
- Denuncias de terceros y retirada rápida, apelación, contacto accesible, medidas frente a abusos, conservación proporcional de evidencias, transparencia. Protocolo separado para situaciones urgentes y protección de menores.
- Política de privacidad, minimización, eliminación/exportación de datos, base jurídica, cookies y encargados/subencargados; transferencias internacionales cuando correspondan. Evaluar RGPD/LSSI/DSA para España/UE y normativa argentina de datos y servicios aplicable.

## 6. Validación jurídica y políticas externas

El planteamiento reduce almacenamiento y distribución propia, pero **los embeds, OAuth y moderación no garantizan una exención de obligaciones audiovisuales o de propiedad intelectual**. Una selección editorial de obras ajenas puede ser relevante para su clasificación. Consultar con la autoridad/asesoría competente con el modelo exacto y determinar jurisdicción según establecimiento, público y operación. No dar por hecho que una validación argentina cubre España ni viceversa.

- España: Ley 13/2022, General de Comunicación Audiovisual; consultar autoridad competente/CNMC por posible catálogo editorial o prestación audiovisual y registro si procede. Confirmar asimismo los requisitos de servicios intermediarios, consumo y propiedad intelectual.
- Argentina: consultar ENACOM/autoridad competente y asesoría local sobre encuadre de un catálogo con reproductores externos, titularidad y obligaciones. Revisar Ley 26.522 y normativa vigente/aplicable, sin presumir que toda web de enlaces es un servicio regulado.
- Pregunta de consulta: «Proyecto web que selecciona e incrusta obras alojadas en YouTube en canales de sus autores; los autores conservan titularidad, control y monetización; sin alojamiento ni streaming propio; aprobación humana para inclusión en catálogo; integración de autorización y carga en el software de producción. ¿Requiere inscripción, licencia, obligaciones específicas o procedimiento de notificación en nuestra jurisdicción?»
- Consultar antes de captar terceros o hacer apertura internacional. Registrar respuesta y requisitos, ajustar diseño y términos; la documentación no sustituye asesoramiento profesional.

Fuentes oficiales para revalidar antes de producción:
- [BOE: Ley 13/2022](https://www.boe.es/eli/es/l/2022/07/07/13/con)
- [CNMC: sector audiovisual](https://www.cnmc.es/ambitos-de-actuacion/audiovisual)
- [ENACOM: consultas](https://www.enacom.gob.ar/consultas_p5324)
- [YouTube API: videos.insert](https://developers.google.com/youtube/v3/docs/videos/insert)
- [YouTube API: políticas del desarrollador](https://developers.google.com/youtube/terms/developer-policies)
- [YouTube API: funcionalidad mínima](https://developers.google.com/youtube/terms/required-minimum-functionality)

## 7. Indicadores y próximas decisiones

Medir obras terminadas/publicadas, tasa de finalización, tiempo de revisión, rechazos/correcciones, disponibilidad de embeds, denuncias/resolución, coste efectivo de producción y satisfacción del creador. No manipular visualizaciones ni prometer monetización. Definir después del piloto planes EGOPRODUCER, tamaño y composición del TEAM, países habilitados, lenguas y licencias opcionales. Mantener el repositorio público libre de material autobiográfico privado, tokens, datos de personas y documentos confidenciales.
