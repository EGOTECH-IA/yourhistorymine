# Your Story, Mine — Tu historia, la mía

Un lugar para descubrir historias, cortometrajes, películas y series de creadores independientes. Las obras pertenecen a sus autores; EGOPRODUCER facilita su producción y YouTube distribuye los vídeos desde el canal de cada creador.

## Concepto de producto

**El negocio está en la producción, no en los ingresos de los creadores.** EGOPRODUCER produce; YouTube distribuye desde el canal original; Your Story, Mine selecciona y difunde.

- Publicación independiente: el autor publica en su canal sin entrar en el catálogo.
- Publicación colaborativa: el autor publica en su canal y acepta colaborar con [@yourstorymine_ok](https://www.youtube.com/@yourstorymine_ok). Solo entran en el catálogo trabajos de EGOPRODUCER con origen verificable, consentimiento por obra, colaboración confirmada y aprobación del equipo de Your Story, Mine.
- Your Story, Mine puede financiar campañas selectivas en Instagram con enlace directo al vídeo original. No cobra comisión sobre ingresos del autor ni descuenta gastos publicitarios de ellos. YouTube determina elegibilidad, visualizaciones e ingresos; ninguna campaña o ganancia está garantizada.
- El autor puede retirar su obra libremente. Si llega a otra plataforma, podrá informar su destino para una futura sección de trayectorias verificadas y autorizadas, que solo se activará al existir un caso real. No se resubirán películas retiradas.
- Ambas opciones tendrán igual visibilidad; el creador elige libremente, sin preselección. La colaboración y las integraciones reales están pendientes.

Ver [modelo de participación y distribución](docs/MODELO-DE-PARTICIPACION.md).

## Versión 0.1.1 — MVP editorial

- Catálogo responsive, búsqueda sin tildes, filtros de formato/género y orden editorial, por título o fecha.
- Fichas individuales con enlace compartible `#obra/slug`, navegación atrás/adelante y datos de producción; enlaces hash compatibles con previews por subruta.
- Lógica de catálogo separada de los componentes React, pruebas automatizadas de ranking, búsqueda, descubrimiento y enlaces.
- Secciones de estrenos, recomendaciones editoriales y selección semanal, disponibles con contenido real; Top por formato cuando haya obras elegibles. Tendencias propias quedan pendientes del backend.
- Tabla de clasificación general y por formato (cortos, películas, series y documentales), por Me gusta, reproducciones y plataforma: estado vacío hasta que haya estrenos y métricas reales; la API y el almacenamiento aún no están conectados.
- Fichas de proyectos en desarrollo; no se simula la existencia de películas terminadas.
- Espacio de borradores local para probar la experiencia del creador (sin registro, envío ni publicación real).
- Dos proyectos piloto de Franco; imágenes ilustrativas, no fotogramas de las obras.
- React 19, TypeScript, Vite y CSS propio, alineados a EGOTECH. La API NestJS/Prisma/PostgreSQL se incorpora en una fase posterior.

## Desarrollo

Node.js 24 recomendado para ejecución de las pruebas TypeScript nativas.

```bash
npm ci
npm test
npm run dev
npm run build
npm run preview
```

El build genera `dist/` para servir estáticos con Nginx (fallback SPA a `index.html`). No necesita credenciales. No hay integración de YouTube habilitada, backend, autenticación ni publicación en producción en esta versión.

## Documentación

- [Roadmap de producto, arquitectura, operación y lanzamiento](docs/ROADMAP.md)
- [Modelo de participación, colaboración y promoción](docs/MODELO-DE-PARTICIPACION.md)
- [Catálogo, clasificación y métricas de audiencia](docs/CATALOGO-Y-METRICAS.md)
- [Créditos y licencias de recursos visuales](docs/ASSETS.md)

Marca: **Your Story, Mine** · dominio objetivo: `yourstorymine.com` · repositorio: `yourhistorymine` · canal YouTube: `@yourstorymine_ok`.
