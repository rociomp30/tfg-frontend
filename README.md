# Genetic TFG App

Frontend del TFG construido con **Quasar**, **Vue 3** y **Vite**.

Ahora mismo el repositorio esta en una base bastante limpia de Quasar, asi que este README deja documentado el punto de partida real del proyecto y como arrancarlo sin vueltas.

## Stack

- `Vue 3`
- `Quasar 2`
- `Vite`
- `Pinia`
- `Axios`
- `ESLint` + `Prettier`

## Requisitos

Antes de arrancar el proyecto, asegurate de tener instalado:

- `Node.js` compatible con el proyecto: `^22.12`, `^24`, `^26` o `^28`
- `npm` `>= 6.13.4`

## Instalacion

Instala las dependencias con:

```bash
npm install
```

## Arranque en desarrollo

Para levantar la aplicacion en local:

```bash
npm run dev
```

Esto ejecuta Quasar en modo desarrollo con recarga automatica.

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

### Build de produccion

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
    example-store.js
```

## Punto de partida actual

En este momento el proyecto incluye:

- un `MainLayout` base de Quasar
- una pagina principal en [`src/pages/IndexPage.vue`](./src/pages/IndexPage.vue)
- una pagina `404` en [`src/pages/ErrorNotFound.vue`](./src/pages/ErrorNotFound.vue)
- configuracion de estilos globales en [`src/css/app.scss`](./src/css/app.scss)

## Configuracion

La configuracion principal de Quasar esta en:

- [`quasar.config.js`](./quasar.config.js)

La configuracion de lint esta en:

- [`eslint.config.js`](./eslint.config.js)

## Recomendaciones de trabajo

- Usa `npm run lint` antes de dar cambios por buenos.
- Si cambias configuracion de Vite o variables de entorno, reinicia el servidor de desarrollo.
- Si mas adelante se conecta a backend, documenta en este README la URL base y las variables necesarias para no perder trazabilidad.

## Recursos utiles

- [Documentacion de Quasar](https://v2.quasar.dev/)
- [Documentacion de Vue 3](https://vuejs.org/)
- [Documentacion de Pinia](https://pinia.vuejs.org/)
- [Documentacion de Vite](https://vite.dev/)
