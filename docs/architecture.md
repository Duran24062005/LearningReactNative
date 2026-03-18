# Arquitectura del proyecto

## Objetivo

Este proyecto busca enseñar una arquitectura sencilla y realista para una app React Native con:

- autenticacion local
- estado global controlado
- persistencia local
- navegacion con `expo-router`
- UI modular y reutilizable

## Capas

### `src/app`

Contiene las rutas de `expo-router`.

- `index.tsx`: puerta de entrada. Redirige segun la sesion.
- `(auth)`: pantallas publicas.
- `(app)`: pantallas privadas.

### `src/context`

Contiene el estado global:

- `auth-context.tsx`: usuarios, sesion y operaciones de login
- `todos-context.tsx`: tareas del usuario activo
- `toast-context.tsx`: notificaciones en pantalla

La idea es que el estado importante no viva repartido en pantallas sueltas.

### `src/lib`

Contiene utilidades de infraestructura. En este caso:

- `storage.ts`: lectura, escritura y borrado de almacenamiento local

Tiene fallback para web y para escenarios donde el modulo nativo no este listo.

### `src/components`

UI reutilizable:

- botones
- fondos
- cards
- inputs
- tabs de filtro
- loader
- toasts

Esto evita duplicar estilos y hace el proyecto mas facil de escalar.

### `src/constants`

Contiene la semantica visual del sistema:

- paleta base
- colores por prioridad
- colores de toast

### `src/types`

Centraliza los contratos de datos:

- `User`
- `Session`
- `TodoItem`
- `ToastVariant`

## Flujo de autenticacion

1. La app arranca en `src/app/index.tsx`.
2. `AuthProvider` intenta restaurar la sesion guardada.
3. Si existe sesion valida, la app entra en `/(app)`.
4. Si no existe, la app entra en `/(auth)`.

## Flujo de tareas

1. El usuario autenticado entra al dashboard.
2. `TodosProvider` carga sus tareas desde almacenamiento local.
3. Cada accion actualiza estado y persistencia:
   crear, editar, completar, reabrir, borrar.
4. La UI responde con filtros, metricas y notificaciones.

## Decisiones intencionales

- No hay backend: se prioriza claridad didactica.
- La contraseña se guarda en local: no es para produccion, es para aprender flujo de auth.
- Los contexts reemplazan soluciones mas complejas de estado.
- Los gradientes y colores semanticos refuerzan el aprendizaje visual.
