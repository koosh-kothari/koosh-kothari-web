# Contexto del proyecto

Portfolio de una página para el chef Koosh Kothari. Sitio estático, sin build.

## Reglas de diseño
- Paleta cálida y terrosa, tokens en `:root` de `index.html` (`--paper`, `--ink`, `--olive`, `--ochre`). Tipografía Hanken Grotesk.
- La comida es la protagonista. Pocas líneas separadoras: se usan cambios de color de fondo entre secciones.
- Textos alineados a la izquierda (no centrar bloques de texto).
- Sin degradados ni guiones largos en los textos.
- Hacer cambios puntuales, sin tocar lo que no se pidió.

## Notas técnicas
- i18n: el inglés vive en el HTML y el español en el objeto `ES`. Todo texto nuevo necesita su clave en ambos.
- El slider del hero (`.plates`) usa dos columnas con la misma duración y sentidos opuestos para que no se repita el mismo plato a la vez. Si se añaden o quitan platos hay que reordenar la columna 2 y comprobarlo.
- Mobile (<=767px): menú hamburguesa y barra fija de contacto (`.cta-bar`).

## Tarea habitual: conectar el dominio
Hospedar como sitio estático (GitHub Pages, Netlify, Cloudflare Pages o Vercel), apuntar los DNS del dominio, activar HTTPS y configurar un servicio de formularios para el contacto.
