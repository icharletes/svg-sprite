# Generador de Sprites SVG con Gulp

Este proyecto es una herramienta simple para generar un sprite SVG a partir de múltiples iconos SVG individuales. Utiliza Gulp como automatizador de tareas, junto con plugins como `gulp-svg-sprite` para combinar los iconos y `gulp-svgmin` para optimizarlos.

## ¿Qué hace este proyecto?

- **Combina iconos SVG**: Toma todos los archivos SVG en la carpeta `src/icons/` y los une en un solo archivo `sprite.svg`.
- **Optimiza los SVG**: Reduce el tamaño de los archivos eliminando metadatos innecesarios y simplificando el código.
- **Genera un sprite reutilizable**: El resultado es un sprite en modo "symbol", ideal para usar en HTML/CSS con referencias a IDs únicos.
- **Vigila cambios**: Incluye una tarea de watch para regenerar el sprite automáticamente cuando se modifiquen los iconos.

El sprite generado se guarda en `dist/assets/icons/sprite.svg` y puede ser usado en tu sitio web para iconos escalables y eficientes.

## Instalación

1. **Clona o descarga el proyecto**:
   ```
   git clone <url-del-repo>  # Si es un repo
   # O descarga el ZIP y extrae
   ```

2. **Instala las dependencias**:
   Navega al directorio del proyecto y ejecuta:
   ```
   npm install
   ```
   Esto instala Gulp y los plugins necesarios (`gulp-svg-sprite`, `gulp-svgmin`).

3. **Verifica la instalación**:
   Ejecuta `npx gulp --version` para confirmar que Gulp esté disponible.

## Uso

### Generar el sprite una vez
Ejecuta la tarea por defecto:
```
npx gulp
```
Esto procesará los archivos en `src/icons/` y creará `dist/assets/icons/sprite.svg`.

### Vigilar cambios automáticamente
Para desarrollo continuo, ejecuta:
```
npx gulp watch
```
Gulp vigilará `src/icons/*.svg` y regenerará el sprite cada vez que agregues, edites o elimines un icono. Presiona `Ctrl+C` para detener.

### Scripts en package.json
También puedes usar los scripts definidos:
- `npm run build`: Equivalente a `npx gulp` (genera el sprite).
- `npm run dev`: Equivalente a `npx gulp watch` (vigila cambios).

## Estructura de archivos

```
/Users/imac/Desktop/svg-sprite/
├── gulpfile.js          # Archivo de configuración de Gulp
├── package.json         # Dependencias y scripts del proyecto
├── src/
│   └── icons/           # Carpeta con los iconos SVG individuales
│       ├── arrow-up.svg
│       ├── star.svg
│       └── ...          # Otros iconos
├── dist/
│   └── assets/
│       └── icons/
│           └── sprite.svg  # Sprite generado (se crea al ejecutar Gulp)
└── README.md            # Este archivo
```

- **src/icons/**: Coloca aquí tus archivos SVG. Cada archivo debe ser un icono simple (sin grupos complejos si es posible).
- **dist/assets/icons/**: Aquí se guarda el sprite generado. Si no existe, Gulp lo crea automáticamente.

## Detalles del gulpfile.js

El archivo `gulpfile.js` define las tareas de Gulp. Aquí una explicación detallada de cada parte:

### Imports
```javascript
const gulp = require('gulp');
const svgSprite = require('gulp-svg-sprite');
const svgmin = require('gulp-svgmin');
```
- `gulp`: El núcleo de Gulp para definir tareas.
- `gulp-svg-sprite`: Plugin para generar el sprite SVG.
- `gulp-svgmin`: Plugin para minimizar los SVG.

### Configuración
```javascript
const config = {
    shape: {
        transform: []
    },
    mode: {
        symbol: {
            dest: '.',
            sprite: 'sprite.svg'
        }
    },
    svg: {
        xmlDeclaration: false,
        doctypeDeclaration: false
    }
};
```
- **`shape`**: Configura cómo se procesan las formas (iconos). `transform: []` significa que no se aplican transformaciones adicionales (puedes agregar funciones personalizadas aquí si necesitas modificar los SVG).
- **`mode.symbol`**: Define el modo de sprite. "Symbol" crea un `<symbol>` por icono en el SVG, permitiendo reutilización con `<use>`. 
  - `dest: '.'`: El sprite se guarda directamente en el directorio de destino (sin subcarpetas).
  - `sprite: 'sprite.svg'`: Nombre del archivo de salida.
- **`svg`**: Opciones para el SVG final.
  - `xmlDeclaration: false`: No incluye `<?xml ...?>` al inicio.
  - `doctypeDeclaration: false`: No incluye `<!DOCTYPE ...>`.

### Tarea `sprite`
```javascript
function sprite() {
    return gulp.src('src/icons/*.svg')
        .pipe(svgmin())
        .pipe(replace(/fill="#000"/g, 'fill="var(--icon-fill, currentColor)"'))
        .pipe(replace(/stroke="#000"/g, 'stroke="var(--icon-stroke, currentColor)"'))
        .pipe(svgSprite(config))
        .pipe(gulp.dest('dist/assets/icons'));
}
```
- **gulp.src('src/icons/*.svg')**: Selecciona todos los archivos SVG en `src/icons/`.
- **.pipe(svgmin())**: Minimiza cada SVG (elimina espacios, comentarios, etc.).
- **.pipe(replace(...))**: Reemplaza colores fijos por variables CSS para control independiente.
- **.pipe(svgSprite(config))**: Aplica la configuración para combinarlos en un sprite.
- **.pipe(gulp.dest('dist/assets/icons'))**: Guarda el resultado en `dist/assets/icons/`.

### Tarea `watchFiles`
```javascript
function watchFiles() {
    gulp.watch(
        'src/icons/*.svg',
        sprite
    );
}
```
- Vigila cambios en `src/icons/*.svg` y ejecuta la función `sprite` automáticamente.

### Exports
```javascript
exports.sprite = sprite;
exports.watch = watchFiles;
exports.default = sprite;
```
- `exports.sprite`: Permite ejecutar `npx gulp sprite`.
- `exports.watch`: Permite ejecutar `npx gulp watch`.
- `exports.default`: La tarea por defecto (se ejecuta con `npx gulp`).

## Cómo usar el sprite generado

Una vez generado `sprite.svg`, inclúyelo en tu HTML:
```html
<svg>
  <use xlink:href="dist/assets/icons/sprite.svg#arrow-up"></use>
</svg>
```
- El ID (`#arrow-up`) corresponde al nombre del archivo SVG original (sin extensión).
- Puedes estilizarlo con CSS como cualquier SVG.

### Control de colores (fill y stroke por separado)
Los iconos usan variables CSS para `fill` y `stroke`, permitiendo control independiente:
- **Por defecto**: Usa `currentColor` (hereda del color del elemento padre).
- **Personalizado**: Define `--icon-fill` y `--icon-stroke` en CSS.

Ejemplos:
```css
/* Color único para todo el icono */
.icon {
  color: blue;
  width: 24px;
  height: 24px;
}

/* Fill y stroke separados */
.icon-custom {
  --icon-fill: red;      /* Color del relleno */
  --icon-stroke: green;  /* Color del borde */
  width: 24px;
  height: 24px;
}
```
Si no defines las variables, usa `currentColor` automáticamente.

## Posibles problemas y soluciones

- **No se genera nada**: Asegúrate de que `npm install` se haya ejecutado y que haya archivos SVG en `src/icons/`.
- **Errores en SVG**: Si un icono está corrupto, Gulp fallará. Verifica los archivos con un editor SVG.
- **Cambios no se detectan**: En `gulp watch`, edita y guarda los archivos para activar la regeneración.
- **Dependencias faltantes**: Si `npx gulp` dice "command not found", instala con `npm install`.

## Mejoras futuras

- Agregar limpieza de `dist/` antes de generar.
- Soporte para múltiples modos de sprite (CSS, defs).
- Integración con herramientas de build como Webpack.

Si tienes preguntas o necesitas ayuda, revisa la documentación de [Gulp](https://gulpjs.com/) y [gulp-svg-sprite](https://github.com/jkphl/gulp-svg-sprite).</content>
<parameter name="filePath">/Users/imac/Desktop/svg-sprite/README.md