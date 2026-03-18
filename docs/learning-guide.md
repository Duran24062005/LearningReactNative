# Guia de aprendizaje

## Orden recomendado para leer el proyecto

### 1. Entrada de la app

Empieza por:

- `src/app/_layout.tsx`
- `src/app/index.tsx`

Aqui se ve como se montan providers y como se decide la ruta inicial.

### 2. Autenticacion

Sigue con:

- `src/context/auth-context.tsx`
- `src/app/(auth)/index.tsx`

Aprenderas:

- validaciones basicas
- registro local
- inicio de sesion
- auto-login

### 3. Persistencia local

Luego revisa:

- `src/lib/storage.ts`

Es la capa que esconde detalles del almacenamiento para que el resto de la app no dependa de la plataforma.

### 4. Tareas

Despues mira:

- `src/context/todos-context.tsx`
- `src/app/(app)/index.tsx`

Aprenderas:

- modelado de tareas
- filtros
- edicion
- sincronizacion entre UI y almacenamiento local

### 5. Feedback visual

Por ultimo revisa:

- `src/context/toast-context.tsx`
- `src/components/toast-banner.tsx`
- `src/constants/theme.ts`

Aqui se entiende como dar feedback al usuario sin complicar demasiado la arquitectura.

## Ejercicios sugeridos

Si quieres usar este proyecto para practicar, puedes intentar:

1. Agregar categorias ademas de prioridades.
2. Ordenar tareas por fecha de creacion.
3. Añadir buscador por texto.
4. Separar tareas completadas en otra pantalla.
5. Reemplazar context por otra libreria de estado y comparar complejidad.
6. Conectar un backend real y comparar con esta version local.

## Que deberias observar

- Como una ruta depende de un provider
- Como un cambio de estado termina reflejado en la UI
- Como las decisiones de diseño tambien comunican funcionalidad
- Como separar infraestructura, logica y presentacion simplifica el proyecto
