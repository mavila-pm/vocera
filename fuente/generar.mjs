// Genera las páginas HTML del sitio. Uso: node fuente/generar.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { politica } from './privacidad.mjs';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..'), SAL = process.env.SALIDA || raiz;
const WA = readFileSync(join(raiz, 'assets/js/config.js'), 'utf8').match(/whatsapp: '(\d+)'/)[1], WAV = '+' + WA.replace(/^(51)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4'), CORREO = 'mavila@vocera.lat', URLB = 'https://vocera.lat/';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`, V = '20261223w';
const vac = JSON.parse(readFileSync(join(raiz, 'fuente/vacantes.json'), 'utf8'));
const legal = JSON.parse(readFileSync(join(raiz, 'fuente/legal.json'), 'utf8'));
const marca = '<svg viewBox="0 0 121 100" aria-hidden="true"><path d="M36 0H68L32 100H0ZM89 0H121L85 100H53Z"/></svg>';
const redes = [['Instagram', 'https://www.instagram.com/vocera.peru'], ['TikTok', 'https://www.tiktok.com/@vocera.peru'], ['Facebook', 'https://www.facebook.com/profile.php?id=100091700103082'], ['LinkedIn', 'https://www.linkedin.com/company/vocera-peru/']];
const menu = [['marketing.html', 'Marketing'], ['trade-marketing.html', 'Trade marketing'], ['creatividad.html', 'Creatividad'], ['tecnologia.html', 'Tecnología'], ['trabaja.html', 'Trabaja con nosotros']];
const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Vocera', url: URLB, logo: URLB + 'assets/favicon-512x512.png', slogan: 'Conectar para crecer', email: CORREO, telephone: WAV, areaServed: { '@type': 'Country', name: 'Perú' }, sameAs: redes.map(r => r[1]) };

function pagina({ archivo, titulo, desc, cuerpo, js = [], ld = [], indexa = true, tema = 'senal', og = 'portada-autos', ogAlt = 'Vocera: la web de tu negocio, antes de la reunión' }) {
  const u = URLB + (archivo === 'index.html' ? '' : archivo === 'privacidad.html' ? 'privacidad' : archivo), act = h => h === archivo ? ' aria-current="page"' : '';
  const enlaces = menu.map(([h, t]) => `<a href="${h}"${act(h)}>${t}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="es-PE">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${desc}">
${indexa ? `<link rel="canonical" href="${u}">` : '<meta name="robots" content="noindex">'}
<script>document.documentElement.className='js'</script>
<meta name="theme-color" content="#1F4BD8">
<meta name="facebook-domain-verification" content="slpookir15smqrfronl8h87bgja7x6">
<link rel="icon" href="assets/favicon.ico" sizes="any"><link rel="icon" type="image/svg+xml" href="assets/favicon.svg"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="es_PE"><meta property="og:site_name" content="Vocera">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${u}">
<meta property="og:image" content="${URLB}assets/og/${og}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${ogAlt}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${URLB}assets/og/${og}.jpg"><meta name="twitter:image:alt" content="${ogAlt}">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/vocera.css?v=${V}">
${[org, ...ld].map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body>
<a class="salta" href="#contenido">Saltar al contenido</a>
<header class="cab" data-sobre="${tema}"${archivo === 'trabaja.html' ? ' data-fija' : ''}>
<a class="marca" href="index.html" aria-label="Vocera, inicio">${marca}<span>VOCERA</span></a>
<nav id="menu" aria-label="Principal">${enlaces}<a class="btn btn--cab" href="index.html#contacto">Hablemos</a></nav>
<button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu">Menú</button>
</header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie" data-tema="tinta">
<p class="pie__lema">${marca}Conectar para crecer.</p>
<nav aria-label="Pie">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="/privacidad">Política de privacidad</a></nav>
<p class="pie__dir"><a href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener">${WAV}</a><a href="mailto:${CORREO}">${CORREO}</a></p>
<p class="pie__redes">${redes.map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')}<span>© 2026 Vocera, Perú</span></p>
</footer>
${archivo === 'trabaja.html' ? '' : `<a class="burbuja" href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.100s.9 2.500 1 2.600c.1.2 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3Z"/></svg></a>`}
<div class="aviso" role="region" aria-label="Medición de visitas" hidden><p>¿Nos permites medir tu visita con Meta? <a href="/privacidad#medicion">Saber más</a></p><button value="no">No</button><button value="si">Aceptar</button></div>
${['config', 'sitio', ...js].map(x => `<script src="assets/js/${x}.js?v=${V}"></script>`).join('\n')}
</body>
</html>
`;
  mkdirSync(SAL, { recursive: true }); writeFileSync(join(SAL, archivo), html);
}

/* ---------- Inicio ---------- */
const servicios = [
  { f: 'venta', h: 'marketing.html', n: 'Marketing', d: 'A quién venderle, qué decirle y en qué gastar primero. Tu plan sale de ahí.' },
  { f: 'gondola', h: 'trade-marketing.html', n: 'Trade marketing', d: 'Que tu producto se vea, se entienda y salga de la tienda en una bolsa.' },
  { f: 'video', h: 'creatividad.html', n: 'Creatividad', d: 'Marca, campañas y contenido que se reconocen aunque tapes el logo.' },
  { f: 'web', h: 'tecnologia.html', n: 'Tecnología', d: 'Webs, cotizadores y automatizaciones que convierten visitas en pedidos.' }
];
/* Portada: página propia en fuente/portada.html, con sus estilos, código e imágenes en assets/portada/. Si cambias esos archivos, sube VP. */
const VP = '20261224e';
mkdirSync(SAL, { recursive: true }); writeFileSync(join(SAL, 'index.html'), readFileSync(join(raiz, 'fuente/portada.html'), 'utf8').replaceAll('{{V}}', VP));

/* ---------- Servicios ---------- */
const servicio = ({ archivo, f, titulo, desc, h1, sub, dolor, incluye, nota, pasos, pide }) => {
  const k = servicios.findIndex(x => x.h === archivo), sig = servicios[(k + 1) % servicios.length];
  pagina({
    archivo, titulo, desc, og: archivo.replace('.html', ''), ogAlt: `Vocera: ${h1.replace(/<[^>]+>/g, '').trim()}`,
    ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: servicios[k].n, description: desc, provider: { '@type': 'Organization', name: 'Vocera', url: URLB }, areaServed: { '@type': 'Country', name: 'Perú' } }],
    cuerpo: `<section class="stop" data-tema="senal"><div><h1>${h1}</h1><p>${sub}</p><a class="btn btn--claro" href="${wa(pide)}" target="_blank" rel="noopener">Conversar por WhatsApp</a></div><img src="assets/img/senal-${f}.webp" alt="" width="1000" height="700"></section>
<section class="scuerpo" data-tema="papel"><div class="scuerpo__idea"><h2>${dolor[0]}</h2><p>${dolor[1]}</p></div>
<dl>${incluye.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}${nota ? `<p>${nota}</p>` : ''}</dl></section>
<section class="spasos" data-tema="tinta"><ol>${pasos.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol><p class="spasos__sig"><a href="index.html#contacto">Pedir una reunión</a><a href="${sig.h}">Ver ${sig.n.toLowerCase()}</a></p></section>`
  });
};
servicio({
  archivo: 'marketing.html', f: 'venta', titulo: 'Estrategia y plan de marketing en Perú | Vocera', desc: 'Diagnóstico, plan comercial, campañas y redes sociales para empresas en Perú, con medición de consultas y ventas.',
  h1: 'Primero el plan. Después el post.', sub: 'Definimos a quién venderle, qué decirle y dónde poner cada sol.',
  dolor: ['Si todo es prioridad, el presupuesto se va en nada.', 'Elegimos un objetivo comercial, el público que puede cumplirlo y dos o tres acciones para probar. El resto espera.'],
  incluye: [['Diagnóstico', 'Qué vendes, a quién, por dónde y en qué punto se cae la compra.'], ['Plan comercial', 'Objetivo, mensaje, canales, calendario y presupuesto en un solo documento.'], ['Campañas', 'Lanzamientos, temporadas y promociones, de la idea al reporte.'], ['Redes sociales', 'Calendario y piezas con una tarea cada una.'], ['Medición', 'Consultas y ventas antes que vistas.']],
  pasos: [['Preguntamos', 'Una reunión para entender tu negocio y tus números.'], ['Elegimos', 'Te proponemos un orden y te decimos qué dejar fuera.'], ['Corregimos', 'Revisamos resultados contigo y movemos el plan.']],
  pide: 'Hola, Vocera. Necesito un plan de marketing para mi empresa.'
});
servicio({
  archivo: 'trade-marketing.html', f: 'gondola', titulo: 'Trade marketing y material POP en Perú | Vocera', desc: 'Estrategia de canal, visibilidad, material POP y diseño de activaciones para marcas que venden en bodegas, mercados y tiendas en Perú.',
  h1: 'Estar en la tienda no alcanza.', sub: 'Trabajamos para que tu producto se vea, se entienda y rote.',
  dolor: ['El bodeguero también es tu cliente.', 'Si el material le estorba, lo guarda. Si el margen no le conviene, no te recomienda. Diseñamos pensando en él y en quien compra.'],
  incluye: [['Estrategia de canal', 'Qué tiendas atender primero y qué hacer en cada tipo.'], ['Visibilidad', 'Dónde debe estar tu marca para que la encuentren.'], ['Material POP', 'Piezas que caben, duran y se entienden de lejos.'], ['Activaciones', 'Mecánica, materiales e indicadores listos para ejecutar.'], ['Medición en tienda', 'Presencia, quiebres y rotación, antes y después.']],
  nota: 'La ejecución en campo se cotiza por proyecto y se hace con aliados.',
  pasos: [['Vamos a la tienda', 'Miramos cómo se exhibe, se pide y se recomienda.'], ['Probamos en pocas', 'Un piloto antes de imprimir para todo el canal.'], ['Llevamos lo que rotó', 'Lo demás no se imprime.']],
  pide: 'Hola, Vocera. Quiero mejorar mi marca en punto de venta.'
});
servicio({
  archivo: 'creatividad.html', f: 'video', titulo: 'Branding, campañas y contenido con creadores en Perú | Vocera', desc: 'Identidad visual, dirección creativa, diseño y contenido con creadores para marcas en Perú.',
  h1: 'Que te reconozcan sin ver el logo.', sub: 'Creamos marcas, campañas y contenido con una idea propia.',
  dolor: ['Publicar más no arregla un mensaje que nadie entiende.', 'Buscamos una idea que solo pueda ser tuya y la repetimos bien: en el empaque, en el video y en la tienda.'],
  incluye: [['Marca e identidad', 'Mensaje, logotipo y reglas para usarlos.'], ['Dirección creativa', 'Una idea para la campaña y cómo se ve en cada pieza.'], ['Diseño gráfico', 'Redes, impresos, empaques y presentaciones.'], ['Sistema Voice', 'Contenido con creadores elegidos para tu público. Se convocan para cada proyecto.']],
  pasos: [['Buscamos la idea', 'La apruebas antes de producir.'], ['Hacemos las piezas', 'Ves una primero, luego el resto.'], ['Miramos qué funcionó', 'Y de eso hacemos más.']],
  pide: 'Hola, Vocera. Quiero trabajar la marca o el contenido de mi empresa.'
});
servicio({
  archivo: 'tecnologia.html', f: 'web', titulo: 'Páginas web, cotizadores y automatización en Perú | Vocera', desc: 'Páginas web, landing pages, cotizadores y automatización comercial para empresas en Perú, conectados a tu WhatsApp.',
  h1: 'Una web que también atiende.', sub: 'Hacemos páginas que explican, cotizan y te pasan el pedido por WhatsApp.',
  dolor: ['Una web bonita que no recibe consultas es un folleto caro.', 'Empezamos por la acción que quieres provocar: una cotización, una cita o un pedido. Todo lo demás se diseña alrededor.'],
  incluye: [['Páginas web', 'Tu empresa explicada rápido, en celular y computadora.'], ['Landing pages', 'Una página para una campaña o un producto.'], ['Cotizadores y simuladores', 'Tu cliente arma lo que necesita y tú recibes el pedido ordenado.'], ['Automatización comercial', 'Registro y seguimiento para que ninguna consulta se pierda.'], ['Inteligencia artificial', 'Para tareas concretas: clasificar, redactar borradores, ordenar datos.']],
  pasos: [['Conversamos', 'Qué vendes y qué consulta quieres recibir.'], ['Ves una propuesta', 'Un diseño navegable, en reunión. Decides viendo.'], ['La terminamos', 'Ajustamos contigo, probamos y publicamos.']],
  pide: 'Hola, Vocera. Quiero una página web para mi empresa.'
});

/* ---------- Trabaja con nosotros: portal de empleo ---------- */
const ico = { modo: '<path d="M4 5h16v11H4zM2 20h20"/>', zona: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', pago: '<path d="M2 6h20v12H2z"/><circle cx="12" cy="12" r="3"/>' };
const dato = (i, t) => `<span class="dato"><svg viewBox="0 0 24 24" aria-hidden="true">${ico[i]}</svg>${t}</span>`, logo = `<span class="sello">${marca}</span>`;
const dia = f => new Date(f + 'T12:00:00Z').toLocaleDateString('es-PE', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const fecha = v => `<time datetime="${v.publicado}" data-hace>Publicado el ${dia(v.publicado)}</time>`, lis = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, modos = [...new Set(vac.map(v => v.modalidad))];
pagina({
  archivo: 'trabaja.html', og: 'trabaja', ogAlt: 'Vocera: trabaja con nosotros como setter freelance de ventas', titulo: 'Trabaja con nosotros: setter freelance de ventas | Vocera', desc: 'Setter freelance de ventas, remoto. Gana S/ 3,000 o más al mes con 10 ventas. Solo por comisión, sin sueldo fijo.', js: ['trabaja'],
  cuerpo: `<section class="portal__cab" data-tema="senal"><h1>Trabaja con nosotros</h1>
<div class="buscador" role="search"><label class="oculto" for="b-texto">Buscar puesto o palabra clave</label><input id="b-texto" type="search" placeholder="Buscar puesto o palabra clave" autocomplete="off">${modos.length > 1 ? `<label class="oculto" for="b-modo">Modalidad</label><select id="b-modo"><option value="">Toda modalidad</option>${modos.map(a => `<option>${a}</option>`).join('')}</select>` : ''}</div></section>
<section class="portal" data-tema="papel" aria-label="Puestos"><div class="portal__lista"><p class="portal__cuenta" role="status">${vac.length === 1 ? '1 puesto abierto' : vac.length + ' puestos abiertos'}</p>
${vac.map(v => `<a class="puesto" href="#${v.id}" data-id="${v.id}" data-modo="${v.modalidad}" data-busca="${[v.titulo, v.modalidad, v.zona, v.pago, v.resumen, v.busca].join(' ')}">${fecha(v)}<span class="puesto__t">${logo}<span><strong>${v.titulo}</strong><span>Vocera</span></span></span><span class="puesto__g"><b>${v.gana}</b> ${v.con}</span><span class="puesto__r">${v.resumen}</span><span class="puesto__d">${dato('modo', v.modalidad)}${dato('zona', v.zona)}${dato('pago', v.pago)}</span></a>`).join('\n')}
<p class="portal__nada" hidden>Ningún puesto coincide con tu búsqueda. <button type="button" class="enlace-btn" data-limpia>Ver todos</button></p>
${vac.length === 1 ? '<p class="portal__nota">Es nuestra única búsqueda abierta por ahora.</p>' : ''}</div>
<div class="portal__detalle">${vac.map((v, n) => `<article class="ficha${n ? '' : ' activa'}" id="${v.id}" aria-labelledby="t-${v.id}">
<a class="ficha__volver" href="#lista">Volver a los puestos</a>
<header class="ficha__cab"><div class="ficha__t">${logo}<div><h2 id="t-${v.id}" tabindex="-1">${v.titulo}</h2><p>Vocera, agencia de marketing. ${fecha(v)}</p></div></div><div class="ficha__accion"><p><strong>${v.gana}</strong><span>${v.ganasub}</span></p><button class="btn" type="button" data-postula="${v.id}">Postular</button></div></header>
<ul class="etiquetas" aria-label="Datos clave">${v.etiquetas.map(x => `<li>${x}</li>`).join('')}</ul>
<div class="ficha__gana"><p class="ficha__monto"><strong>${v.gana}</strong> ${v.con}</p><p>${v.gancho}</p><p class="ficha__claro">Trabajo freelance y solo por comisión: no hay sueldo fijo.</p></div>
<div class="ficha__dos"><section><h3>Qué harás</h3>${lis(v.haras)}</section><section><h3>Qué buscamos</h3>${lis(v.buscamos)}</section></div>
<section><h3>Cómo se paga</h3><div class="ficha__pago"><table class="tramos"><caption class="oculto">Comisión e ingreso según tus ventas del mes</caption><thead><tr><th scope="col">Ventas en el mes</th><th scope="col">Comisión</th><th scope="col">Ganas al mes</th></tr></thead><tbody>${v.tramos.map(t => `<tr>${t.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table><div>${lis(v.cobro)}</div></div><p class="ficha__ej">${v.ejemplo}</p></section>
<section><h3>Cómo es el proceso</h3><ol class="proceso">${v.proceso.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ol></section>
<section class="ficha__priv"><h3>Qué hacemos con tus datos</h3><p>Vocera usa tu nombre, WhatsApp, ciudad, experiencia y el canal por el que llegaste solo para evaluar tu postulación y contactarte. Un puntaje automático ordena las postulaciones; una persona decide. No vendemos tus datos. Puedes pedir que los corrijamos o eliminemos en <a href="mailto:${CORREO}">${CORREO}</a>. <a href="/privacidad#postulantes">Leer la política de privacidad</a></p></section>
</article>`).join('\n')}</div></section>
<div class="postbar" hidden><p><strong>${vac[0].gana}</strong><span>${vac[0].ganasub}</span></p><button class="btn" type="button" data-postula="${vac[0].id}">Postular</button></div>
<dialog class="postula" id="postula" aria-labelledby="postula-t"><div class="postula__cab">${logo}<p><strong class="postula__puesto"></strong><span>Vocera</span></p><button class="postula__x" type="button">Cerrar</button></div><div class="postula__avance"><p></p><div role="progressbar" aria-label="Avance de la postulación" aria-valuemin="0"><i></i></div></div><div class="postula__cuerpo"></div></dialog>
<noscript><p class="sinjs">Para postular, escríbenos por WhatsApp al ${WAV}.</p></noscript>`
});

/* ---------- Privacidad y 404 ---------- */
pagina({
  archivo: 'privacidad.html', titulo: 'Política de privacidad | Vocera', desc: 'Qué datos recibe Vocera, para qué los usa, quién los recibe y cómo ejercer tus derechos.', tema: 'papel',
  cuerpo: politica({ legal, correo: CORREO, whatsapp: WAV })
});
pagina({ archivo: 'creditos.html', titulo: 'Créditos | Vocera', desc: 'Autores y licencias de las imágenes y modelos que aparecen en vocera.lat.', indexa: false, tema: 'papel', cuerpo: `<section class="legal" data-tema="papel"><h1>Créditos</h1><p class="legal__breve">Imágenes y modelos de otros autores que aparecen en las páginas que mostramos.</p><ul><li><strong>Auto 3D en «Venta de autos», en la imagen para compartir y en una de las páginas de celular:</strong> «Car Concept», de Eric Chadwick, Darmstadt Graphics Group. Licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, con materiales modificados.</li><li><strong>Machu Picchu, en la página de la agencia de viajes:</strong> <a href="https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG" target="_blank" rel="noopener">Diego Delso, Wikimedia Commons</a>. Licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, recortada.</li><li><strong>Río de Janeiro, en la página de la agencia de viajes:</strong> <a href="https://commons.wikimedia.org/wiki/File:Sugarloaf_Sunrise_2.jpg" target="_blank" rel="noopener">Donatas Dabravolskas, Wikimedia Commons</a>. Licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, recortada.</li><li><strong>Punta Cana, en la página de la agencia de viajes:</strong> <a href="https://commons.wikimedia.org/wiki/File:Punta_Cana_Beach_02.jpg" target="_blank" rel="noopener">NoonIcarus, Wikimedia Commons</a>. Licencia <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0</a>, recortada.</li><li><strong>Iglesia de Oxapampa, en la página de tours:</strong> <a href="https://commons.wikimedia.org/wiki/File:Oxapampa_Per%C3%BA.jpg" target="_blank" rel="noopener">Impulsesito777, Wikimedia Commons</a>. Licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>, recortada.</li></ul><p>Las marcas y fotos de cada negocio son de sus dueños.</p></section>` });
pagina({ archivo: '404.html', titulo: 'Página no encontrada | Vocera', desc: 'Esta página no existe.', indexa: false, cuerpo: '<section class="stop perdida" data-tema="senal"><div><h1>Aquí no hay nada en venta.</h1><p>El enlace cambió o la página ya no existe.</p><a class="btn btn--claro" href="/">Ir al inicio</a></div></section>' });
const urls = ['', ...servicios.map(x => x.h), 'trabaja.html', 'privacidad'];
writeFileSync(join(SAL, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${URLB}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(SAL, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /fuente/\n\nSitemap: ${URLB}sitemap.xml\n`);
writeFileSync(join(SAL, 'site.webmanifest'), JSON.stringify({ name: 'Vocera', short_name: 'Vocera', lang: 'es-PE', start_url: '/', scope: '/', display: 'browser', background_color: '#F5F6F7', theme_color: '#1F4BD8', icons: [192, 512].map(n => ({ src: `/assets/favicon-${n}x${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }, null, 2) + '\n');
console.log('Páginas generadas');

/* ---------- Reserva: página propia, sin menú ni medición de Meta. Se conecta con Web.eo (web.eo.vocera.lat). ---------- */
writeFileSync(join(SAL, 'reservar.html'), readFileSync(join(raiz, 'fuente/reservar.html'), 'utf8').replace('{{V}}', V));
