# Vocera · vocera.lat

Sitio estático para GitHub Pages. Sin servidor, sin dependencias y sin claves.

## Cambiar algo

| Quiero… | Edito | Luego |
| --- | --- | --- |
| Teléfono o destino de formularios | `assets/js/config.js` | `node fuente/generar.mjs` |
| Textos, menú o páginas | `fuente/generar.mjs` | `node fuente/generar.mjs` |
| Abrir o cerrar una vacante | `fuente/vacantes.json` | `node fuente/generar.mjs` |
| Preguntas de postulación | `assets/js/trabaja.js` | nada |
| Mostrar Punto de venta | nada | `PDV=1 node fuente/generar.mjs` |

Los `.html` de la raíz se generan: no los edites a mano. Si cambias CSS o JS, sube el número `V` en `fuente/generar.mjs` para que los navegadores descarguen la versión nueva.

## Piezas

- `assets/js/escena.js`: «La señal», las 48 barras del logotipo en WebGL. `assets/js/portada.js` la mueve con el scroll. Sin 3D se ven `assets/img/senal-*.webp`.
- En la portada, las flechas izquierda y derecha avanzan por capítulos: sirve para presentar en llamadas.
- Fuera de vocera.lat los formularios no guardan nada (vista previa).

## Volver atrás

`respaldo/web-publicada-2026-12-19` guarda la web que estaba en vocera.lat y `respaldo/repositorio-2026-10`, la de `main`.

## Recursos de terceros

| Recurso | Fuente | Licencia |
| --- | --- | --- |
| `assets/fonts/archivo.woff2` | Archivo, Omnibus-Type | SIL Open Font License 1.1 |
| `assets/img/web.webp` | https://www.pexels.com/photo/196644/ | Licencia de Pexels, uso comercial |
| `assets/img/contenido.webp` | https://www.pexels.com/photo/7679720/ | Licencia de Pexels, uso comercial |
| `assets/img/tienda.webp` | https://www.pexels.com/photo/264636/ | Licencia de Pexels, uso comercial |

Las fotos son de ambiente, con color alterado. No muestran trabajos ni clientes de Vocera.
