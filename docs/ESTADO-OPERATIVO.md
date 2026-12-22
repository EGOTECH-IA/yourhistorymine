# Estado operativo de YourHistoryMine

## CONECTAR LOS PUNTOS
Antes de implementar, revisar los estados, contratos y componentes existentes de TUEGOS y EGO-CAMALEON. Reutilizar capacidades compatibles sin duplicar controladores ni acoplar datos de negocio.

## Contrato aprobado de presentación
El dominio público `yourhistorymine.com` permanece estable. El estado operativo determina la presentación en ese mismo dominio:

- En desarrollo: template existente personalizado con el logotipo oficial YOURHISTORYMINE y su isotipo de pluma/cinta.
- Funcionando: sitio real y funcionalidades autorizadas.
- En mantenimiento: template personalizado; restringir las operaciones públicas afectadas sin destruir datos ni detener indiscriminadamente procesos internos.

La preview permanece separada para desarrollo y validación; no sustituye al dominio público. No redirigir al visitante a una URL de template. Reutilizar los recursos gráficos oficiales, sin rediseñarlos.

## Persistencia y control
La fuente de verdad será un estado persistido en base de datos, con control futuro desde EGO-CAMALEON. Inicialmente el operador podrá cambiarlo por consola mediante una operación validada y auditable. Identificar primero el esquema y registro existentes; no crear una segunda fuente de verdad. Separar estado público, versión desplegada y disponibilidad de backend. No modificar datos de negocio al cambiar estado. Validar valores permitidos, autorización, concurrencia, reversión y comportamiento seguro ante indisponibilidad de la fuente de estado. No exponer rutas privadas ni habilitar escrituras públicas por cambiar un template.

## Implementación pendiente
La rama main actual contiene frontend estático y template de desarrollo, sin backend ni esquema de base de datos versionados. El README prevé NestJS/Prisma/PostgreSQL. Revisar la infraestructura real y los contratos de TUEGOS/EGO-CAMALEON antes de elegir tabla, migración o mecanismo de enrutamiento. Incorporar los dos recursos gráficos oficiales si aún no están versionados. Validar dominio raíz, rutas profundas, preview, caché, estado de mantenimiento, persistencia y retorno al sitio real. No afirmar que existe una operación SQL hasta verificar el esquema efectivo.

Esta evolución es independiente de la autoridad humana V2 de EGO-CAMALEON. No modifica #64, #95 ni R7.

## Decisión posterior del propietario (22/12/2026)
YourHistoryMine es cliente piloto interno real de EGOTECH, exento únicamente del cupo comercial. Repositorio EGOTECH-IA/yourhistorymine; ubicación operativa /opt/egotech/clients/yourhistorymine/app (traslado indicado por el operador, pendiente de verificar). Backend NestJS/Prisma y PostgreSQL propios, siguiendo AGNI y NDH; no utilizar egotech_platform de TUEGOS. Cuenta, herramientas, Chat Libre, planes, créditos y medición de costes reales, incorporados progresivamente. El dominio raíz y rutas públicas deben servir la presentación correspondiente al estado persistido, sin redirección a otra URL ni cambios de configuración por transición. Mantener el template como recurso interno de presentación. La implementación debe incluir migraciones versionadas, credenciales externas, aislamiento de red, operación de consola validada y pruebas de transiciones y fallo de base de datos. No declarar el sistema operativo hasta verificarlo en OVH.
