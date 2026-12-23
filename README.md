# Vocera · vocera.lat

Sitio estático para GitHub Pages. Sin servidor, sin dependencias y sin claves.

## Cambiar algo

| Quiero… | Edito | Luego |
| --- | --- | --- |
| Teléfono o destino de formularios | `assets/js/config.js` | `node fuente/generar.mjs` |
| Textos, menú o páginas | `fuente/generar.mjs` | `node fuente/generar.mjs` |
| Abrir, cerrar o fechar un puesto | `fuente/vacantes.json` (`publicado` es la fecha real del aviso) | `node fuente/generar.mjs` |
| Política de privacidad | `fuente/privacidad.mjs` y `fuente/legal.json`; si cambia la fecha, cambia también `politica` en `assets/js/config.js` | `node fuente/generar.mjs` |
| Página de reserva (`/reservar`) | `fuente/reservar.html` y `assets/js/reservar.js`. Las horas y las reuniones son de Web.eo (repositorio `webeo-crm`, `docs/LEADS.md`) | `node fuente/generar.mjs` |
| Preguntas de postulación | `assets/js/trabaja.js` | nada |

Los `.html` de la raíz se generan: no los edites a mano. Si cambias CSS o JS, sube el número `V` en `fuente/generar.mjs` para que los navegadores descarguen la versión nueva.

## Piezas

- `assets/js/escena.js`: las 48 barras del logotipo en WebGL, sin librerías. `assets/js/portada.js` cambia su formación al elegir un servicio; el scroll no interviene. Sin 3D se ven `assets/img/senal-*.webp`.
- Las flechas izquierda y derecha recorren servicios y secciones: sirve para presentar en llamadas.
- Los avisos de trabajo usan `trabaja.html?c=facebook`, `?c=linkedin`, etc. Agrega `#setter` al final (`trabaja.html?c=facebook#setter`) para abrir el puesto directo en el celular. El canal se guarda con la postulación.
- Fuera de vocera.lat los formularios no guardan nada (vista previa).

## Volver atrás

`respaldo/remodelacion-v1` guarda la primera versión de la remodelación; `respaldo/web-publicada-2026-12-19`, la web que estaba en vocera.lat y `respaldo/repositorio-2026-10`, la de `main`.

## Recursos de terceros

| Recurso | Fuente | Licencia |
| --- | --- | --- |
| `assets/fonts/archivo.woff2` | Archivo, Omnibus-Type | SIL Open Font License 1.1 |

Las ilustraciones son propias y salen del logotipo. No hay fotos de stock.

## Base de datos
Los formularios se guardan en `datos.vocera.lat` (hosting Stellar Plus, PHP y SQLite). El código está en la rama `servidor`; la base, en `~/vocera-privado` del hosting, nunca en este repositorio. Si la base no responde, las consultas van a la hoja de Google de reserva y las postulaciones ofrecen WhatsApp.
