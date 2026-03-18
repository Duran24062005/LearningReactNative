# LearningReactNative

Aplicacion ToDo construida con Expo y `expo-router`, pensada para aprender arquitectura local en React Native sin depender de un backend. Incluye login local, auto-login, persistencia por usuario, notificaciones visuales y una interfaz oscura con cards en gradiente.

## Que incluye

- Login y registro local con sesion persistida
- ToDo app con crear, editar, completar, reabrir, borrar y filtrar tareas
- Persistencia en local por usuario
- Rutas separadas con `expo-router`
- Pantalla `Aprende` para entender la arquitectura
- Interfaz negra con acentos rojo, azul, verde y naranja

## Stack

- Expo 54
- React Native 0.81
- React 19
- Expo Router
- AsyncStorage
- Expo Linear Gradient
- TypeScript

## Como ejecutar

1. Instala dependencias

```bash
npm install
```

2. Inicia Expo

```bash
npm start
```

3. Abre el proyecto en:

- Android
- iOS
- Web

## Scripts

- `npm start`: inicia Expo
- `npm run android`: abre Android
- `npm run ios`: abre iOS
- `npm run web`: abre web
- `npm run reset-project`: recupera el ejemplo base guardado en `example/`

## Estructura principal

```text
src/
  app/
    (auth)/        flujo de login y registro
    (app)/         dashboard, tareas y pantalla Aprende
  components/      UI reutilizable
  constants/       colores y semantica visual
  context/         auth, todos y toast
  lib/             almacenamiento local
  types/           tipos compartidos
example/           copia del starter original de Expo
```

## Flujos de aprendizaje

### 1. Autenticacion local

El provider de auth guarda usuarios y sesion en almacenamiento local. Eso permite estudiar:

- `signUp`
- `signIn`
- `signOut`
- restauracion automatica de sesion

### 2. Router

El archivo `src/app/index.tsx` decide a que grupo de rutas entrar:

- `/(auth)` si no hay sesion
- `/(app)` si ya hay sesion guardada

### 3. Persistencia de tareas

Cada usuario guarda sus tareas con una clave propia en almacenamiento local. No hay backend ni sincronizacion remota.

### 4. UI y feedback

Los colores tienen significado:

- azul: informacion o navegacion
- verde: exito y guardar/completar
- naranja: advertencia o edicion
- rojo: error o eliminar

## Documentacion adicional

- `docs/architecture.md`
- `docs/learning-guide.md`

## Validacion

Chequeo tecnico usado durante el desarrollo:

```bash
npx tsc --noEmit
```

Nota: `expo lint` puede fallar en entornos offline si intenta instalar ESLint automaticamente.
