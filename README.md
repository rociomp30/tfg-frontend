# Genetic TFG App

Frontend del TFG construido con **Quasar**, **Vue 3** y **Vite**.

Ahora mismo el repositorio está en una base bastante limpia de Quasar, así que este README deja documentado el punto de partida real del proyecto y cómo arrancarlo sin vueltas.

## Stack

- `Vue 3`
- `Quasar 2`
- `Vite`
- `Pinia`
- `Axios`
- `ESLint` + `Prettier`

## Requisitos

Antes de arrancar el proyecto, asegúrate de tener instalado:

- `Node.js` compatible con el proyecto: `^22.12`, `^24`, `^26` o `^28`
- `npm` `>= 6.13.4`

## Instalación

Instala las dependencias con:

```bash
npm install
```

## Arranque en desarrollo

Para levantar la aplicación en local:

```bash
npm run dev
```

Esto ejecuta Quasar en modo desarrollo con recarga automática.

## Scripts disponibles

### Desarrollo

```bash
npm run dev
```

### Lint

```bash
npm run lint
```

### Formateo

```bash
npm run format
```

### Build de producción

```bash
npm run build
```

## Estructura actual

La estructura principal del proyecto es esta:

```text
src/
  assets/
  boot/
    axios.js
  components/
  css/
    app.scss
    quasar.variables.scss
  layouts/
    MainLayout.vue
  pages/
    IndexPage.vue
    ErrorNotFound.vue
  router/
    index.js
    routes.js
  stores/
    index.js
```

## Punto de partida actual

En este momento el proyecto incluye:

- un `MainLayout` base de Quasar
- una página principal en [`src/pages/IndexPage.vue`](./src/pages/IndexPage.vue)
- una página `404` en [`src/pages/ErrorNotFound.vue`](./src/pages/ErrorNotFound.vue)
- configuración de estilos globales en [`src/css/app.scss`](./src/css/app.scss)

## Configuración

La configuración principal de Quasar está en:

- [`quasar.config.js`](./quasar.config.js)

La configuración de lint está en:

- [`eslint.config.js`](./eslint.config.js)

## Recomendaciones de trabajo

- Usa `npm run lint` antes de dar cambios por buenos.
- Si cambias configuración de Vite o variables de entorno, reinicia el servidor de desarrollo.
- Si más adelante se conecta a backend, documenta en este README la URL base y las variables necesarias para no perder trazabilidad.

## Recursos útiles

- [Documentación de Quasar](https://v2.quasar.dev/)
- [Documentación de Vue 3](https://vuejs.org/)
- [Documentación de Pinia](https://pinia.vuejs.org/)
- [Documentación de Vite](https://vite.dev/)
