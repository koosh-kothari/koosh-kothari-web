# Koosh Kothari, sitio web

Sitio de una sola página (HTML, CSS y JavaScript sin dependencias ni build). Bilingüe EN/ES.

## Estructura
- `index.html`: toda la web (estilos y scripts incluidos). Las traducciones al español están en el objeto `ES` al final del archivo y se enlazan con `data-i18n`.
- `img/`: fotos de platos, cocina, equipo, platos del slider del hero (`hero-plate-*.webp`) y logos de guías (`img/logos`).

- `animaciones/`: página aparte con las ideas de animación de platos que se le mostraron a Koosh (abrir `animaciones/index.html`). Es solo de referencia, no forma parte de la web.
- `tools/check-plate-duplicates.js`: prueba (Playwright) que comprueba que el mismo plato nunca aparezca a la vez en las dos columnas del slider. Ejecutar con `node tools/check-plate-duplicates.js` desde la carpeta del proyecto. Conviene correrla si se añaden o quitan platos.

## Ver en local
Abrir `index.html` en el navegador, o en VS Code con la extensión Live Server. También: `npx serve .`

## Contacto
- Email: kookyrocks@gmail.com. Instagram: instagram.com/kooshkothari. LinkedIn: linkedin.com/in/koosh-kothari.
- El formulario envía por Web3Forms (`https://api.web3forms.com/submit`) y los mensajes llegan a kookyrocks@gmail.com. La Access Key está en el `fetch` del formulario en `index.html`; es pública y se gestiona en web3forms.com con esa misma cuenta. Si el envío falla, la web muestra el mensaje listo para abrir en el correo o copiar.

## Pendiente antes de publicar
- Añadir `<meta name="description">`. La imagen para compartir el enlace es `img/og-image.jpg` (1200×630); si se cambia, mantener ese tamaño.
- Revisar la traducción al español, nombres de platos, créditos de fotos y atribución de premios (Koosh o Nazka).
- Más fotos de platos cenitales sin fondo para el slider del hero.
