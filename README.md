# Vocera · vocera.lat

Sitio estático para GitHub Pages. Sin servidor, sin dependencias y sin claves.

## Cambiar algo

| Quiero… | Edito | Luego |
| --- | --- | --- |
| Teléfono o destino de formularios | `assets/js/config.js` | `node fuente/generar.mjs` |
| Portada (`/`) | `fuente/portada.html` y `assets/portada/`. Si cambias CSS, JS o imágenes, sube `VP` en `fuente/generar.mjs` | `node fuente/generar.mjs` |
| Textos, menú o las demás páginas | `fuente/generar.mjs` | `node fuente/generar.mjs` |
| Abrir, cerrar o fechar un puesto | `fuente/vacantes.json` (`publicado` es la fecha real del aviso) | `node fuente/generar.mjs` |
| Política de privacidad | `fuente/privacidad.mjs` y `fuente/legal.json`; si cambia la fecha, cambia también `politica` en `assets/js/config.js` | `node fuente/generar.mjs` |
| Página de reserva (`/reservar`) | `fuente/reservar.html` y `assets/js/reservar.js`. Las horas y las reuniones son de Web.eo (repositorio `webeo-crm`, `docs/LEADS.md`) | `node fuente/generar.mjs` |
| Preguntas de postulación | `assets/js/trabaja.js` | nada |

Los `.html` de la raíz se generan: no los edites a mano. Si cambias CSS o JS, sube el número `V` en `fuente/generar.mjs` para que los navegadores descarguen la versión nueva.

## Piezas

- `assets/portada/`: portada de páginas web (24 de diciembre de 2026). `portada.js` mueve el carrusel, el titular, la regla y el formulario de creadores; `medicion.js` pide permiso para el píxel de Meta y pasa el origen del anuncio a `/reservar`. El formulario de creadores no guarda nada: abre WhatsApp con la ficha escrita.
- `assets/og/`: imagen de 1200 × 630 para compartir cada página (menos de 300 KB, para WhatsApp). Privacidad y 404 usan la de la portada. Si cambias una, ponle otro nombre: WhatsApp y Facebook guardan la anterior.
- El saludo de fiestas aparece solo del 20 de diciembre de 2026 al 6 de enero de 2027.
- `assets/js/escena.js`, `portada.js` y `plan.js` eran de la portada anterior. Ya no se usan; quedan por si se vuelve atrás.
- Los avisos de trabajo usan `trabaja.html?c=facebook`, `?c=linkedin`, etc. Agrega `#setter` al final (`trabaja.html?c=facebook#setter`) para abrir el puesto directo en el celular. El canal se guarda con la postulación.
- Fuera de vocera.lat los formularios no guardan nada (vista previa).

## Volver atrás

La portada de agencia anterior está en la rama `respaldo/web-publicada-2026-12-24` y en el cambio `a3d1f35`.

`respaldo/remodelacion-v1` guarda la primera versión de la remodelación; `respaldo/web-publicada-2026-12-19`, la web que estaba en vocera.lat y `respaldo/repositorio-2026-10`, la de `main`.

## Recursos de terceros

| Recurso | Fuente | Licencia |
| --- | --- | --- |
| `assets/fonts/archivo.woff2` | Archivo, Omnibus-Type | SIL Open Font License 1.1 |
| `assets/portada/letra/` | Archivo, Playfair Display, Alfa Slab One, Chango, Oleo Script, Passion One, Racing Sans One y Shrikhand | SIL Open Font License 1.1 |
| `assets/portada/img/r-*.webp` y la foto de `assets/og/portada.jpg` | Pexels | Licencia de Pexels |

Las capturas de `assets/portada/` son de páginas diseñadas por Vocera; las marcas que aparecen son de sus dueños. Las demás ilustraciones son propias.

## Base de datos
Los formularios se guardan en `datos.vocera.lat` (hosting Stellar Plus, PHP y SQLite). El código está en la rama `servidor`; la base, en `~/vocera-privado` del hosting, nunca en este repositorio. Si la base no responde, las consultas van a la hoja de Google de reserva y las postulaciones ofrecen WhatsApp.
