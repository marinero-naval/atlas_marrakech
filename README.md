# Marrakech · Atlas de bolsillo

Proyecto extraído de Atlas-Marrakech.html. No requiere dependencias ni compilación.

## Ejecutar
Haz doble clic en `iniciar.command` desde Finder para abrir la web en tu navegador predeterminado. Si ya está abierta, pulsa ⌘R para ver los cambios guardados.

Abre index.html en Safari o Chrome, o desde Terminal ejecuta `python3 -m http.server 8000` en esta carpeta y abre http://localhost:8000.

## Comparar las épocas

En Historia, pulsa **Ver el cambio** para ver el antes y el después. Los números 1 y 2 señalan las dos diferencias principales en ambas imágenes. Debajo encontrarás una breve explicación de cada una. La guía incluye los créditos en **Fuentes → Imágenes**.

## Estructura
- `index.html` contiene la interfaz base.
- `css/` y `js/` contienen los estilos y la lógica del atlas. Los archivos `scenes.css` y `scenes.js` controlan las comparaciones.
- `data/` reúne las épocas, los lugares, las costumbres, la geometría del mapa, los idiomas y el diccionario. `scenes.js` guarda los detalles de cada vista y `photos.js` identifica las fotografías y licencias.
- `images/` contiene los iconos y dos JPEG que usa la web. Hay 29 fotografías en `images/fotos/` y ocho recreaciones históricas en `images/epocas/`. Las [instrucciones de generación](images/epocas/README.md) acompañan a las recreaciones.
- `fonts/` incluye Figtree (redonda y cursiva), la tipografía de la web, con su licencia abierta (OFL).
- `audio/` contiene los 126 MP3 con su numeración original.

Los scripts clásicos se cargan en orden; no son módulos ES. Se conservan las fuentes y créditos originales en el apartado de información. El punto del riad sigue siendo aproximado. La edición funciona con los recursos locales juntos; no incluye el EPUB. Los enlaces externos necesitan internet.

## iCloud Drive
Descomprime el ZIP y mueve la carpeta atlas_marrakech a iCloud Drive desde Finder. Abre esa carpeta en VS Code o Codex.

## Publicar y usar en el móvil
Esta carpeta es el repositorio de https://marinero-naval.github.io/atlas_marrakech/. Antes de cada commit, ejecuta `python3 actualizar.py` para que los móviles reciban la versión nueva. La guía instalada funciona sin conexión.

El repositorio es público: del riad solo figura el barrio.
