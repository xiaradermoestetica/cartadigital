# XIARA Dermoestética — sitio web
Proyecto estático HTML/CSS/JS, sin dependencias de compilación. Las fotos y precios proceden del catálogo aportado. Se incluye el catálogo PDF original y una versión navegable por páginas.

## Configurar antes de publicar
En `data.js`, cambia `CONFIG.whatsapp` por el número real con código de país y sin +, espacios ni guiones (p. ej., 519XXXXXXXX). No se ha inventado un número. Hasta configurarlo, el botón flotante avisa que está pendiente y el formulario ofrece copiar la solicitud, sin enviarla a un tercero.
Actualiza `CONFIG.horario` y sustituye `CONFIG.facebook` por el enlace directo a la página oficial; actualmente abre una búsqueda por el nombre indicado en el PDF. Comprueba también los perfiles de Instagram y TikTok antes de publicar.

## Publicar en GitHub Pages
1. Descarga y descomprime el archivo ZIP.
2. Crea un repositorio nuevo en GitHub, por ejemplo `xiara`.
3. Carga todos los archivos y la carpeta `assets/` directamente en la raíz del repositorio, donde debe quedar `index.html`.
4. En Settings → Pages, selecciona Deploy from a branch, rama main, carpeta / (root). Guarda.
5. Una vez publicado, abre la dirección que GitHub indique (normalmente https://USUARIO.github.io/xiara/).

## Cómo funciona
- Selección múltiple de servicios para una solicitud de cita; el carrito se conserva en el dispositivo.
- Formulario de fecha y hora preferidas con nombre, celular y notas opcionales. El enlace de WhatsApp prellena el mensaje y el cliente decide si lo envía.
- No procesa pagos, no almacena datos de contacto en un servidor y no confirma fechas. El salón confirma disponibilidad y precio final.
- Los tres paquetes corresponden a los precios publicados en el catálogo. El PDF emergente aparece en la primera visita de cada sesión del navegador.
- Datos y precios: editar `data.js`. Estilo: `style.css`. Estructura: `index.html`.
- Tipografías externas de Google Fonts, con alternativas locales si no cargan.
- Imágenes del catálogo; enlaces a redes y ubicación basados en el PDF.
- Accesibilidad: navegación por teclado, etiquetas de formulario y reducción de movimiento según preferencias del dispositivo.

Hecho por Agencia Blink.
