# Modelo de participación y distribución

**Decisión de producto — 21/12/2026.** Aprobada como concepto por el fundador; implementación pendiente. Complementa el [roadmap](ROADMAP.md).

## 1. Principios no negociables

- **EGOPRODUCER** es el negocio de producción audiovisual de EGOTECH: el ingreso surge del servicio de producción (planes, créditos o consumo por definir), no de un porcentaje de las ganancias de los autores.
- **Your Story, Mine** es el catálogo editorial y la comunidad de obras creadas con EGOPRODUCER. No es un portal abierto para pegar enlaces de cualquier vídeo: solo se admiten producciones con origen verificable en EGOPRODUCER.
- El creador conserva la titularidad, su canal, el control de publicación y los ingresos que YouTube le atribuya. No hay cesión de propiedad, reparto de monetización ni recuperación del gasto de nuestras campañas sobre dichos ingresos.
- Participar en el catálogo es opcional; la colaboración y la aprobación del equipo de Your Story, Mine son obligatorias solo para participar en él, nunca para producir o publicar independientemente.
- Canal del proyecto: [Your Story, Mine — @yourstorymine_ok](https://www.youtube.com/@yourstorymine_ok). Dominio: `yourstorymine.com`. El canal de cada autor es independiente del nuestro.

## 2. Pantalla de elección después de finalizar la producción

Presentar ambas opciones juntas y con igual visibilidad, sin preselección, sin inducir a la opción colaborativa y con lenguaje comprensible. Permitir volver atrás y no publicar todavía.

| | Publicación independiente | Publicación colaborativa — Your Story, Mine |
|---|---|---|
| Vídeo | En tu propio canal de YouTube | En tu propio canal de YouTube |
| Derechos | Conservás tu obra | Conservás tu obra |
| Ingresos | Recibís los ingresos que YouTube te atribuya | Recibís los ingresos que YouTube te atribuya, sin comisión de Your Story, Mine |
| Colaboración oficial de YouTube | No obligatoria; no se solicita para esta modalidad | Invitación a @yourstorymine_ok y aceptación verificadas |
| Catálogo Your Story, Mine | No se incluye | Se incluye si cumple requisitos y el equipo lo aprueba |
| Difusión | Gestionás tu propia difusión | Posibilidad de difusión editorial y campañas seleccionadas financiadas por Your Story, Mine |

Texto común visible: «La monetización depende de que tu canal y tu obra cumplan los requisitos de YouTube. No todas las visualizaciones generan ingresos. No garantizamos ingresos, alcance ni campañas pagadas».

Opción colaborativa: «Aceptás invitar a Your Story, Mine como colaborador en YouTube y autorizás la inclusión de esta obra en el catálogo y su promoción, según las condiciones que se muestran antes de confirmar. La publicación en el catálogo queda sujeta a la aprobación del equipo de Your Story, Mine».

Registrar aceptación afirmativa por obra, modalidad, versión de términos, alcance de licencia promocional (extractos, miniaturas, créditos y difusión publicitaria), fecha y retirada. No asumir consentimiento por haber usado EGOPRODUCER. El autor puede retirar su participación, solicitando despublicación de la ficha y cese de campañas futuras/activas bajo nuestro control, sin afectar a su publicación independiente. Explicar limitaciones de retirada de materiales ya difundidos y de las funciones de YouTube, sujeto a revisión jurídica. No prometer que se eliminarán copias de terceros.

## 3. Flujo de publicación y colaboración

1. EGOPRODUCER finaliza una versión de la obra y emite una referencia verificable de producción.
2. El autor revisa el resultado, completa derechos y metadatos, conecta su canal vía OAuth y selecciona modalidad. Confirma la publicación y visibilidad.
3. EGOPRODUCER publica el vídeo original en el canal autorizado mediante YouTube Data API. Guardar la vinculación entre versión final, job, autor, canal y videoId devuelto por la API.
4. Si elige independiente, termina ahí. No se crea una ficha pública, no se invitan colaboradores ni se incluye en campañas.
5. Si elige colaborativa, se solicita revisión editorial. El equipo revisa la obra y sus derechos; la IA puede asistir, no aprobar definitivamente. La invitación se gestiona desde YouTube Studio mientras no exista una API pública documentada de colaboración; el autor invita a nuestro canal y un miembro autorizado del equipo acepta tras aprobar la obra. No confundir la función de colaboración con el etiquetado de promoción pagada o una relación de marca publicitaria.
6. La ficha solo se publica si están comprobados todos los requisitos: origen de producción, identidad del canal, disponibilidad pública e inserción, consentimiento vigente, decisión editorial aprobada y colaboración realmente aceptada. Hasta entonces permanece privada. Un rechazo no elimina el vídeo del autor.
7. El catálogo utiliza el reproductor oficial y el enlace directo al mismo vídeo. Una única subida original; ninguna copia integral en nuestro canal. Verificar disponibilidad y revisar condiciones de colaboración mientras esté en catálogo; ante revocación, retirada o pérdida de elegibilidad, ocultar la ficha y detener su promoción.

## 4. Campañas de Instagram y monetización

- Your Story, Mine elige obras aprobadas para promocionar, según presupuesto y criterio editorial; nunca garantiza campaña a todos los participantes. La cuenta de Your Story, Mine financia sus anuncios de Instagram/Meta y conserva los justificantes de gasto.
- Anuncio de Instagram → enlace directo a `https://www.youtube.com/watch?v={videoId}` del vídeo original que tiene la colaboración aceptada. No se exige navegar primero por nuestro canal ni se apunta a una copia. Para Shorts o variantes utilizar su enlace oficial según formato.
- Ambos canales se identifican como colaboradores y tienen posibilidad de captar suscriptores. Las reproducciones públicas y el ingreso generado se atribuyen al canal original según las normas de YouTube; no se duplica el cómputo ni se reparte automáticamente el ingreso. Nuestro canal puede monetizar sus propias publicaciones elegibles, no las ajenas por ser colaborador.
- Una campaña de Instagram remite tráfico externo; no equivale a usar el vídeo como anuncio dentro de YouTube/Google Ads. YouTube determina la validez, elegibilidad y monetización de las reproducciones. No garantizar que cada clic se convierta en visualización, ingreso u hora computable para YPP. Prohibido incentivar clics en anuncios de YouTube, comprar tráfico artificial o manipular métricas.
- Los anuncios promocionan historias, no prometen rentabilidad. El beneficio comercial de Your Story, Mine consiste en el crecimiento de comunidad y descubrimiento de EGOPRODUCER; captar clientes de producción, no participar en sus cobros de YouTube.
- Medir inversión Meta, clics salientes, alcance, obras promocionadas y conversiones de producción, con datos agregados y atribución prudente. Estadísticas del autor solo con su autorización y el alcance permitido por YouTube; no pedir información de pagos para cobrar comisiones inexistentes.
- Para la primera prueba, validar en canales propios cómo se muestra la colaboración en escritorio/móvil, destino del enlace y fuente de tráfico externo en YouTube Studio. Activar campañas reales únicamente previa decisión presupuestaria. Revisar requisitos de publicidad y derechos en cada mercado.

## 5. Contrato técnico y aceptación del catálogo

Propuesta de implementación (pendiente; no simular funcionalidad):

- `ProductionArtifact`: identificador interno, proyecto, dueño, job, versión, hash del render final, estado y fecha; evidencia emitida por backend confiable de EGOPRODUCER. No aceptar una URL externa o una casilla de declaración como prueba de origen. Vincular el artefacto con la carga autorizada y el videoId; no descargar el vídeo de YouTube para comprobarlo. Si se permite importar materiales dentro de EGOPRODUCER, la versión resultante debe cumplir la política de producción y derechos.
- `PublicationIntent`: modalidad INDEPENDENT / COLLABORATIVE, autor, artefacto, canal, autorización de carga, fecha y estado.
- `Collaboration`: invitación pendiente / aceptada / rechazada / retirada; canal colaborador, videoId, confirmación del equipo, fecha y responsable; mecanismo inicialmente manual, no usar scraping ni automatización no autorizada. Mantener historial de verificación.
- `PromotionConsent`: consentimiento por obra, versión de condiciones, alcance, estado, revisión de derechos y retirada.
- `PromotionCampaign`: obra aprobada, destino original, presupuesto aprobado, fechas, estado, responsable y métricas agregadas. Una campaña no es un derecho automático del creador.
- La regla de publicación pública se evalúa en servidor: artefacto verificado + vídeo asociado a la carga del autor, público e insertable + modalidad COLLABORATIVE + consentimiento activo + revisión APPROVED + colaboración ACCEPTED. Las fichas de proyectos propios en desarrollo del MVP son anuncios editoriales, no vídeos publicados ni excepciones al protocolo de estreno.
- Ante cambios de canal, vídeo, render o permisos, revalidar. Implementar seguridad de OAuth, idempotencia de carga y eventos, auditoría de decisiones y autorización basada en roles. Mantener separada la decisión editorial de la publicación en el canal propio.
- Pruebas: publicación independiente nunca aparece en catálogo; origen no verificable bloqueado; colaboración pendiente/rechazada bloqueada; aprobación pendiente/rechazada bloqueada; consentimiento revocado oculta y detiene campañas; vídeo privado o eliminado oculta; campaña no altera monetización o titularidad; no hay duplicados ni invitaciones sin autorización.

## 6. Fuentes y pendientes

- [YouTube: gestionar colaboraciones, atribución y monetización](https://support.google.com/youtube/answer/16554898)
- [YouTube: tipos de fuentes de tráfico](https://support.google.com/youtube/answer/9314355)
- [YouTube: elegibilidad del programa de socios](https://support.google.com/youtube/answer/72851)
- [YouTube: tráfico inválido](https://support.google.com/youtube/answer/10285842)
- [YouTube: ingresos publicitarios y RPM](https://support.google.com/youtube/answer/9314357)
- [YouTube: API de publicación](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert)

La colaboración no equivale a una segunda subida. YouTube anunció que, desde enero de 2027, las colaboraciones se mostrarán por defecto también en las pestañas de contenidos de los canales colaboradores; comprobar despliegue y ajustes en el piloto. La sección de colaboraciones de inicio del canal se puede configurar. La API pública consultada no documenta la invitación de colaboradores: no prometer automatización total de esa parte.

Validación jurídica España/Argentina antes de incorporar terceros: explicar la selección editorial, exclusividad de origen EGOPRODUCER para el catálogo, colaboración voluntariamente elegida, financiación publicitaria y consentimiento de uso promocional. Revisar licencias, privacidad, derechos de terceros, publicidad, protección de menores y clasificación audiovisual. Las reglas anteriores son diseño de producto, no certificación jurídica ni términos definitivos.
