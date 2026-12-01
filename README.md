# @unno-csc/g1-fe-components

Deploy Vercel

yarn run build-storybook
yarn create-package

npm i -g vercel
vercel login
vercel link
npx vercel@latest --prod --yes

## Publicar y probar en el front

El paquete se publica en GitHub Packages (`https://npm.pkg.github.com/`, definido en `publishConfig` del `package.json`). Hay dos casos:

### Caso 1: publicar una versión nueva

Para que el front pueda actualizar con `yarn add @unno-csc/g1-fe-components@<versión>`.

1. Partir de `develop` actualizado y sin cambios pendientes:

   ```bash
   git checkout develop
   git pull origin develop
   ```

2. Subir `version` en `package.json` (por ejemplo `0.0.94` → `0.0.95`) en un PR y fusionarlo en `develop`. No se puede publicar dos veces la misma versión.
3. Compilar y verificar:

   ```bash
   yarn test
   yarn build
   npm pack --dry-run   # revisa nombre, versión y archivos incluidos
   ```

4. Publicar (requiere un token de GitHub con permiso `write:packages` en `~/.npmrc`; se comprueba con `npm whoami --registry=https://npm.pkg.github.com/`):

   ```bash
   npm publish
   ```

5. Comprobar que quedó como `latest`:

   ```bash
   npm view @unno-csc/g1-fe-components dist-tags --registry=https://npm.pkg.github.com/
   ```

6. Avisar al front la versión publicada para que ejecute `yarn add @unno-csc/g1-fe-components@<versión>` y commitee `package.json` y `yarn.lock` juntos.

### Caso 2: probar cambios en el front sin publicar (.tgz local)

1. Desde la rama con los cambios, generar el paquete:

   ```bash
   yarn create-package
   ```

   Esto ejecuta `yarn build` y `yarn pack`, y crea en la raíz un archivo como `unno-csc-g1-fe-components-v0.0.94.tgz`. El `.tgz` no se commitea.

2. Pasar al front la ruta absoluta del archivo. Allí se instala con `yarn add file:<ruta-al-archivo.tgz>`.
3. Si hay más cambios, volver a generar el paquete **con otro nombre de archivo**. Si no, yarn usa el que tiene en caché y no toma los cambios. Lo recomendado es agregar un sufijo: `unno-csc-g1-fe-components-v0.0.94-a.tgz`, luego `-b`, etc.
4. Cuando los cambios estén aprobados, publicarlos con el **Caso 1**. El front nunca debe commitear `package.json` ni `yarn.lock` apuntando a un `.tgz`.

> **Si `yarn build` falla con `Cannot find module ...\yarn.js`**: pasa cuando la ruta del usuario tiene caracteres especiales (por ejemplo `ó`). Ejecuta los pasos por separado: `npx rimraf dist && npx tsc && npx vite build && npx tailwindcss -m -i ./src/tailwind-entry.css -o ./dist/styles.css`, y luego `npm pack` en vez de `yarn pack`.

Este paquete contiene componentes de interfaz de usuario reutilizables y personalizables para aplicaciones web basadas en React. Está diseñado para mejorar la productividad y facilitar la implementación de componentes comunes en proyectos que utilizan React y TypeScript.

## Características

- **Compatibilidad con React**: Diseñado específicamente para React 18+.
- **Componentes reutilizables**: Componentes listos para usar en cualquier proyecto.
- **Estilizado con Ant Design y Tailwind**: Los estilos predeterminados están basados en Ant Design y Tailwind CSS.
- **Storybook**: Documentación interactiva para los componentes.
- **Pruebas**: Integración con `Vitest` para pruebas unitarias y de cobertura.

## Pre Requisitos

- Node.js >= 22.x.x (LTS)
- yarn >= 1.22.22 (LTS)

## Tecnología Base:

- React 19.1.0 (as peerDependencies)
- Tailwind 3.4.3
- Ant Design 5.26.7
- React hook form 7.62.0
- Storybook 8.0.9
- Zustand 5.0.3
- Vite 7.1.7

## Instalación

Para instalar este paquete, puedes usar yarn:

### Instalación de la version publica

```bash
yarn add @unno-csc/g1-fe-components
```

### Instalación de la version local

Ver [Caso 2: probar cambios en el front sin publicar](#caso-2-probar-cambios-en-el-front-sin-publicar-tgz-local).

## Scripts

Este paquete incluye varios scripts útiles para el desarrollo y la gestión del proyecto. A continuación se listan algunos de ellos:

### Scripts de desarrollo

`yarn storybook`: Inicia el servidor de Storybook para ver y probar los componentes.

`yarn build-storybook`: Construye la documentación de Storybook.

`yarn preview`: Previsualiza la aplicación construida.

`yarn test`: Ejecuta las pruebas unitarias con Vitest.

`yarn test:watch`: Ejecuta Vitest en modo de observación.

`yarn test:coverage`: Ejecuta las pruebas y genera un informe de cobertura.

```bash
95% o más: Excelente, casi todo testeado, muy robusto.

85-90%: Muy bueno, cubre casi todo, buen nivel de confianza.

menos de 85%: Puede ser preocupante, hay áreas sin tests que podrían esconder bugs.
```

### Scripts de mantenimiento y limpieza

`yarn lint`: Ejecuta ESLint para comprobar el código fuente.

`yarn prettier`: Formatea el código con Prettier.

`yarn clean`: Elimina los archivos generados en la carpeta dist.

Scripts de construcción
`yarn build`: Construye el paquete final, ejecutando los pasos de compilación, optimización de estilos y pruebas.

`yarn build-tailwind`: Compila el archivo CSS de Tailwind.

`yarn build-css`: Optimiza y compila los estilos CSS.

`yarn build-styles`: Compila y optimiza los estilos utilizando Tailwind y PostCSS.

Scripts de actualización de versión

`yarn create-package`: Crea un paquete comprimido listo para ser distribuido.

### Scripts de construcción del paquete

Estos scripts están diseñados para facilitar la creación de paquetes y su despliegue en diferentes entornos (staging y producción).

```bash
yarn build-package:staging
```

Construye el paquete en modo staging utilizando Vite, optimiza los estilos con Tailwind CSS.

```bash
yarn build-package:production
```

Construye el paquete en modo producción sin mapas de origen (--no-sourcemap) y optimiza los estilos con Tailwind CSS.

## Uso

### Importar y usar los componentes

Para importar y utilizar los componentes en tu aplicación:

```bash
import { MyComponent } from '@unno-csc/g1-fe-components';
```

```bash
<MyComponent prop="value" />
```

## Storybook

Para ver los componentes en acción, puedes ejecutar Storybook. Esto abrirá un entorno interactivo donde podrás ver ejemplos de uso de cada componente:

```bash
yarn storybook
```

Visita http://localhost:6006 en tu navegador para explorar los componentes.
