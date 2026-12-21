# Your Story, Mine — Tu historia, la mía

Un lugar para descubrir historias, cortometrajes, películas y series de creadores independientes. Las obras pertenecen a sus autores; EGOPRODUCER facilita su producción y YouTube distribuye los vídeos desde el canal de cada creador.

## Versión 0.1.0 — MVP editorial

- Catálogo responsive, búsqueda y filtros de formato y género.
- Fichas de proyectos en desarrollo; no se simula la existencia de películas terminadas.
- Espacio de borradores local para probar la experiencia del creador (sin registro, envío ni publicación real).
- Dos proyectos piloto de Franco; imágenes ilustrativas, no fotogramas de las obras.
- React 19, TypeScript, Vite y CSS propio, alineados a EGOTECH. La API NestJS/Prisma/PostgreSQL se incorpora en una fase posterior.

## Desarrollo

```bash
npm ci
npm run dev
npm run build
npm run preview
```

El build genera `dist/` para servir estáticos con Nginx (fallback SPA a `index.html`). No necesita credenciales. No hay integración de YouTube habilitada, backend, autenticación ni publicación en producción en esta versión.

## Documentación

- [Roadmap de producto, arquitectura, operación y lanzamiento](docs/ROADMAP.md)
- [Créditos y licencias de recursos visuales](docs/ASSETS.md)

Marca: **Your Story, Mine** · dominio objetivo: `yourstorymine.com` · repositorio: `yourhistorymine`.
