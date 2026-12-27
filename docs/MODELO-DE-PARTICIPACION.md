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

## 6. Retirada del catálogo y trayectoria de las obras

**Decisión de producto:** no retener las películas ni negociar permanencia exclusiva para evitar que el autor alcance otras plataformas. El éxito de una obra producida con una solución de bajo coste de EGOTECH/EGOPRODUCER es una demostración de sus posibilidades, no una oportunidad para apropiarse de la explotación. Si el vídeo deja de estar disponible, no se resube al canal de Your Story, Mine ni se conserva una copia para sustituirlo.

### Retirada voluntaria (panel privado del creador)

- Cada ficha colaborativa dispone de «Retirar del catálogo». El autor confirma que se ocultará de Your Story, Mine; esta acción no borra el vídeo de YouTube ni afecta su titularidad o sus ingresos.
- Presentar un motivo opcional, con opciones: «Disponible o próxima a estrenarse en otra plataforma», «Acuerdo de distribución/exclusividad», «Decisión personal», «Problema de derechos/privacidad», «Cambio de versión o canal», «Otro» y «Prefiero no indicarlo». No hacer depender la retirada de completar una explicación, negociar o aportar un contrato. No imponer penalidades ni obstaculizar una retirada urgente.
- Si indica otra plataforma/distribución, ofrecer (de forma opcional) nombre de plataforma, URL oficial de la obra, fecha de estreno o embargo conocido y autorización separada para que el equipo pueda publicar una referencia factual de su trayectoria. Se puede aportar al momento de retirar o después. No solicitar contratos confidenciales, cifras de venta ni datos sensibles.
- Al confirmar, ocultar inmediatamente la ficha reproducible, excluirla de recomendaciones y detener/pausar campañas bajo nuestro control; notificar al equipo y al creador. La colaboración de YouTube puede retirarse en Studio; no tomar control del canal del autor. No modificar su privacidad ni borrar/subir vídeos sin una autorización separada.
- Si una verificación del vídeo descubre que fue borrado, privatizado, bloqueado o que perdió la colaboración, suspender automáticamente la ficha y las campañas aplicables, y enviar una notificación al autor con opción para indicar el motivo y, cuando corresponda, informar su nueva distribución. Esta señal técnica **no demuestra** que la película se vendió ni que llegó a otra plataforma. Si no responde, mantenerla fuera del catálogo sin atribuir motivo desconocido.
- Si solicita restauración o cambiar el vídeo, volver a verificar origen, vínculo, colaboración, disponibilidad, consentimiento y aprobación editorial antes de republicar.

### Futuro espacio editorial: «Historias que llegaron más lejos»

**No construir/publicar esta sección vacía ni anunciar casos hipotéticos.** Activarla únicamente cuando exista al menos una obra real producida en EGOPRODUCER cuya distribución externa se pueda verificar, el creador haya autorizado la referencia y el equipo la haya aprobado. El nombre es provisional.

- Mostrar una ficha histórica separada del catálogo reproducible: título, autor (nombre público autorizado), origen verificable EGOPRODUCER, plataforma de destino, disponibilidad verificable y enlace oficial directo (p. ej. «Encontrala en Netflix» si efectivamente está disponible allí). Si solo se conoce un acuerdo o un futuro estreno, no afirmar disponibilidad; respetar embargos y confidencialidad, y esperar al anuncio público autorizado.
- Verificar manualmente el título, identidad de la obra, ámbito territorial/fecha cuando aplique, plataforma y enlace oficial; no presentar una negociación como venta ni una aparición de otra obra con el mismo título como confirmación. Registrar fuente, fecha de comprobación y decisión del equipo. Revisar periódicamente disponibilidad y corregir u ocultar información desactualizada.
- Por defecto solo texto y enlace oficial, sin reproductor de la película, tráiler, cartel, logo de plataforma ni materiales de terceros no autorizados. No dar a entender patrocinio, asociación con la plataforma o que EGOTECH es dueño de la obra. No enlazar a copias no autorizadas ni eludir restricciones de acceso.
- Si el autor retira la autorización de la referencia histórica, ocultarla; minimizar datos y aplicar retención proporcional de la auditoría. El espacio de trayectorias no reintroduce la obra en el catálogo ni reactiva campañas.
- Objetivo: acreditar resultados verificables de producción de bajo coste y atraer nuevos creadores por sus logros. No inventar costes, ventas, premios o acuerdos; no prometer que otras obras alcanzarán el mismo resultado.

### Términos: propuesta para revisión previa al lanzamiento

Texto de producto (no cláusula jurídica definitiva):

«Podés retirar tu obra de Your Story, Mine sin perder el control de tu canal ni de tus derechos. Si la obra pasa a otra plataforma o cambia su disponibilidad, te pedimos que nos avises cuando sea posible para actualizar el catálogo y detener su promoción. Informar el motivo es opcional; no necesitás esperar una respuesta para retirar la obra. Si deseás que reconozcamos su trayectoria, podés autorizarnos por separado a publicar una referencia factual, con enlaces oficiales, una vez que su disponibilidad haya sido verificada y sea pública. Respetaremos embargos, derechos y solicitudes de retirada».

- Versionar y registrar condiciones de participación y autorización específica de referencia histórica. No equiparar silencio del usuario con consentimiento; no publicar detalles de acuerdos no divulgados. No introducir licencia de republicación, exclusividad ni permanencia obligatoria para esta finalidad.
- Validar el texto definitivo, tratamiento de datos, exhibición de referencias y demás obligaciones aplicables en España/Argentina antes de incorporar terceros; no asumir que por enlazar desaparece la validación jurídica pendiente.

### Implementación y criterios de aceptación (pendiente)

- Ampliar `CatalogSubmission` con `withdrawnAt`, motivo opcional separado de la causa técnica de indisponibilidad, registro de actor y referencia de notificación. `ExternalDistributionReport`: obra, plataforma, URL, fecha/embargo opcional, estado PENDING / VERIFIED / REJECTED / WITHDRAWN, fuente y revisión del equipo. `MilestoneConsent`: autorización separada, alcance, versión, fecha y revocación. No conservar contratos ni pruebas confidenciales si no son necesarios.
- Retirar es idempotente y no requiere aprobación del equipo. El servidor aplica la exclusión incluso si fallan tareas de notificación o publicidad; reintentar pausa de campañas y escalar fallos al equipo. No reactivar automáticamente por una comprobación posterior.
- Pruebas: retirada sin motivo; retirada por distribución sin enlace aún; revocación de referencia histórica; desaparición del vídeo con motivo desconocido; embargo bloquea publicación; URL no verificada bloquea ficha; campaña pausada; sección inexistente hasta el primer caso autorizado, verificado y aprobado; restauración con revisión de requisitos.

### Métricas tras retiradas

El destino externo verificado puede aparecer en la sección futura. El objetivo es preservar la última cifra de likes/reproducciones y la fecha de corte únicamente si las políticas de YouTube autorizan conservar y publicar esos datos tras retirada/eliminación. Si no se permite, retirar las cifras y no asignar posición histórica artificial. No se incorporarán compartidas ni Analytics; únicamente Me gusta y reproducciones sincronizados en PostgreSQL. Ver [Catálogo y métricas](CATALOGO-Y-METRICAS.md).

## 7. Fuentes y pendientes

- [YouTube: gestionar colaboraciones, atribución y monetización](https://support.google.com/youtube/answer/16554898)
- [YouTube: tipos de fuentes de tráfico](https://support.google.com/youtube/answer/9314355)
- [YouTube: elegibilidad del programa de socios](https://support.google.com/youtube/answer/72851)
- [YouTube: tráfico inválido](https://support.google.com/youtube/answer/10285842)
- [YouTube: ingresos publicitarios y RPM](https://support.google.com/youtube/answer/9314357)
- [YouTube: API de publicación](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert)

La colaboración no equivale a una segunda subida. YouTube anunció que, desde enero de 2027, las colaboraciones se mostrarán por defecto también en las pestañas de contenidos de los canales colaboradores; comprobar despliegue y ajustes en el piloto. La sección de colaboraciones de inicio del canal se puede configurar. La API pública consultada no documenta la invitación de colaboradores: no prometer automatización total de esa parte.

Validación jurídica España/Argentina antes de incorporar terceros: explicar la selección editorial, exclusividad de origen EGOPRODUCER para el catálogo, colaboración voluntariamente elegida, financiación publicitaria y consentimiento de uso promocional. Revisar licencias, privacidad, derechos de terceros, publicidad, protección de menores y clasificación audiovisual. Las reglas anteriores son diseño de producto, no certificación jurídica ni términos definitivos.

## 8. Creación privada de reels y descarga (25/12/2026)

Decisión del fundador: YourHistoryMine también ofrece creación de reels para uso personal e independiente. EGOTECH mantiene su oferta de reels comerciales. Reutilizar el motor de producción EGOPRODUCER, sin duplicar infraestructura, consumo ni almacenamiento.

- Permitir crear y descargar el resultado de forma privada, sin conectar YouTube, publicar, solicitar colaboración ni enviar al catálogo. Esta modalidad amplía el flujo de elección anterior: descargar es suficiente y no obliga a elegir publicación.
- Los reels de esta modalidad no se publican en el sitio ni aparecen en rankings, recomendaciones o campañas. La publicación editorial de obras elegibles conserva su flujo independiente y aprobación expresa.
- El usuario decide dónde utiliza o publica el archivo descargado y responde por sus usos y derechos de terceros conforme a las condiciones aplicables. No interpretar esto como exención absoluta de responsabilidad de EGOTECH/YourHistoryMine: mantener controles de generación, privacidad, derechos y obligaciones legales propias; revisión jurídica pendiente.
- Acceso privado autorizado, almacenamiento R2 y consumo por proyecto según IDEALES; descarga sin exposición pública del objeto. Precios, retención y condiciones definitivas pendientes.
- Criterios de aceptación: descarga sin cuenta YouTube; ausencia de ficha pública, colaboración o campaña; aislamiento entre usuarios; medición del consumo; no publicación implícita.

Planificación exclusivamente. No activa funciones, despliegues ni cambios en el piloto en curso.

## Creación escrita

La modalidad escrita es independiente de YouTube y del flujo audiovisual. Aplicar las reglas de autoría, privacidad, descarga privada, publicación voluntaria y revisión editorial definidas en [Roadmap](ROADMAP.md#creación-escrita-y-libros-digitales--decisión-de-producto-25122026). Implementación pendiente.

## 9. Registro inicial e identidad artística (27/12/2026)

Objetivo de presentación: 01/01/2027, vídeo orgánico; no depender del sistema de reels. Alcance de producto, implementación pendiente.

- Pregunta inicial: «¿Qué historia de tu vida creés que debería ser contada?». Permitir texto o audio; exigir registro y correo verificado para guardar. Nombre y apellido reales, apodo artístico e identificador de usuario obligatorios; identidad real privada y exhibición pública opcional. Historias privadas por defecto, sin publicación, adaptación ni entrenamiento de IA implícitos. R2 privado según IDEALES, autorización por propietario y retención definida antes de captar datos.
- Apodo artístico único con espacios, tildes y mayúsculas permitidos. Conservar presentación elegida y generar en servidor clave canónica independiente: normalización Unicode, plegado de mayúsculas, equivalencia de tildes, espacios y separadores admitidos (incluidos guiones); rechazar controles invisibles y evaluar confusables Unicode y suplantación sin asumir detección perfecta. Definir explícitamente equivalencias lingüísticas (incluida ñ) y política de cambios/reservas antes de implementar. Ejemplos equivalentes: Escribiendo mi imaginación, Escribiendo  mi imaginación, ESCRIBIENDO MI IMAGINACIÓN, escribiendo mi imaginacion, Escribiendom i imaginación, Escribiendo-mi-imaginación. Clave de ejemplo: escribiendomiimaginacion. Unicidad transaccional PostgreSQL, también para identificador sin espacios; ID interno inmutable. Pruebas de concurrencia, Unicode, espacios y cambios de apodo.
- Términos y privacidad iniciales antes de recoger datos; versionar documentos y registrar aceptación afirmativa por usuario, versión, fecha y alcance; solicitar nueva aceptación cuando proceda sin recrear cuentas. Separar comunicaciones comerciales y autorizaciones de publicación. Definir responsable, bases jurídicas, derechos, eliminación, menores, historias de terceros y datos sensibles antes de lanzamiento; revisión jurídica pendiente.
- Evaluar SID RENAPER para DNI argentino, comprobación documental, selfie y prueba de vida. Fuente oficial: https://www.argentina.gob.ar/sid/proceso-de-verificacion y https://www.argentina.gob.ar/sid/modalidades-y-productos/paquete1 . Resolución 151/2026: https://www.argentina.gob.ar/normativa/nacional/norma-432100/texto contempla aranceles y actualización semestral; precio por operación, contratación, elegibilidad, SDK/web y condiciones de acceso pendientes de confirmar. No asumir gratuidad. No integrar ni captar biometría antes de autorización y evaluación de necesidad, proporcionalidad, base jurídica, impacto y alternativas no biométricas. Preferir referencia de verificación y resultado mínimo, sin almacenar imágenes o plantillas biométricas. Definir alcance geográfico, momento obligatorio de verificación y mecanismo de revisión de errores con el fundador; no bloquear registro inicial por proveedor aún no contratado. Moderación y denuncias independientes de la verificación.

No activa servicios ni despliegues. No constituye términos jurídicos definitivos.
