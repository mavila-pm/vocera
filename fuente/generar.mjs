// Genera las páginas HTML del sitio. Uso: node fuente/generar.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..'), SAL = process.env.SALIDA || raiz;
const WA = readFileSync(join(raiz, 'assets/js/config.js'), 'utf8').match(/whatsapp: '(\d+)'/)[1], WAV = '+' + WA.replace(/^(51)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4'), CORREO = 'mavila@vocera.lat', URLB = 'https://vocera.lat/';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`, V = '20261219h';
const vac = JSON.parse(readFileSync(join(raiz, 'fuente/vacantes.json'), 'utf8'));
const marca = '<svg viewBox="0 0 121 100" aria-hidden="true"><path d="M36 0H68L32 100H0ZM89 0H121L85 100H53Z"/></svg>';
const redes = [['Instagram', 'https://www.instagram.com/vocera.peru'], ['TikTok', 'https://www.tiktok.com/@vocera.peru'], ['Facebook', 'https://www.facebook.com/profile.php?id=100091700103082'], ['LinkedIn', 'https://www.linkedin.com/company/vocera-peru/']];
const menu = [['marketing.html', 'Marketing'], ['trade-marketing.html', 'Trade marketing'], ['creatividad.html', 'Creatividad'], ['tecnologia.html', 'Tecnología'], ['trabaja.html', 'Trabaja con nosotros']];
const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Vocera', url: URLB, logo: URLB + 'assets/favicon-512x512.png', slogan: 'Conectar para crecer', email: CORREO, telephone: WAV, areaServed: { '@type': 'Country', name: 'Perú' }, sameAs: redes.map(r => r[1]) };

function pagina({ archivo, titulo, desc, cuerpo, js = [], ld = [], indexa = true, tema = 'senal' }) {
  const u = URLB + (archivo === 'index.html' ? '' : archivo), act = h => h === archivo ? ' aria-current="page"' : '';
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
<meta property="og:image" content="${URLB}assets/og-vocera.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Vocera: hacemos ruido donde se vende">
<meta name="twitter:card" content="summary_large_image">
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
<nav aria-label="Pie">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="privacidad.html">Privacidad</a></nav>
<p class="pie__dir"><a href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener">${WAV}</a><a href="mailto:${CORREO}">${CORREO}</a></p>
<p class="pie__redes">${redes.map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')}<span>© 2026 Vocera, Perú</span></p>
</footer>
${archivo === 'trabaja.html' ? '' : `<a class="burbuja" href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.100s.9 2.500 1 2.600c.1.2 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3Z"/></svg></a>`}
<div class="aviso" role="region" aria-label="Medición de visitas" hidden><p>¿Nos permites medir tu visita con Meta? <a href="privacidad.html#medicion">Saber más</a></p><button value="no">No</button><button value="si">Aceptar</button></div>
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
const opc = (n, tipo, l) => `<div class="opciones">${l.map(o => `<label class="opcion"><input type="${tipo}" name="${n}" value="${o}"><span>${o}</span></label>`).join('')}</div>`;
const contacto = `<section class="contacto" id="contacto" data-tema="papel">
<div class="contacto__txt"><h2>Cuéntanos qué vendes.</h2><p>Con eso preparamos la primera reunión.</p>
<p class="directo"><a href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener">${WAV}</a><a href="mailto:${CORREO}">${CORREO}</a></p></div>
<div><form id="form-contacto" novalidate>
<div class="campo"><label for="c-marca">Empresa</label><input id="c-marca" name="marca" autocomplete="organization" maxlength="200" aria-describedby="c-marca-e"><p class="campo__error" id="c-marca-e" role="alert"></p></div>
<div class="campo"><label for="c-email">Correo</label><input id="c-email" name="email" type="email" autocomplete="email" maxlength="200" aria-describedby="c-email-e"><p class="campo__error" id="c-email-e" role="alert"></p></div>
<div class="campo"><label for="c-telefono">WhatsApp (opcional)</label><input id="c-telefono" name="telefono" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" aria-describedby="c-telefono-e"><p class="campo__error" id="c-telefono-e" role="alert"></p></div>
<div class="campo"><label for="c-reunion">¿Cuándo nos reunimos?</label><select id="c-reunion" name="reunion"><option value="">Lo coordinamos</option><option>Esta semana, por la mañana</option><option>Esta semana, por la tarde</option><option>La próxima semana</option></select></div>
<details class="ancho"><summary>Agregar más detalles</summary><div class="mas">
<div class="campo"><label for="c-objetivo">Objetivo</label><select id="c-objetivo" name="objetivo"><option value="">Elige uno</option>${['Recibir más consultas', 'Lanzar un producto o servicio', 'Diferenciar mi marca', 'Vender más en tiendas', 'Otro'].map(o => `<option>${o}</option>`).join('')}</select></div>
<div class="campo"><label for="c-web">Web o redes</label><input id="c-web" name="web" maxlength="200"></div>
<div class="campo ancho"><label for="c-mensaje">Mensaje</label><textarea id="c-mensaje" name="mensaje" rows="3" maxlength="1500"></textarea></div></div></details>
<div class="trampa" aria-hidden="true"><label>No llenar<input name="sitio" tabindex="-1" autocomplete="off"></label></div>
<div class="campo acepto"><label><input type="checkbox" name="acepto" id="c-acepto" aria-describedby="c-acepto-e"><span>Autorizo a Vocera a usar estos datos para responderme. <a href="privacidad.html">Privacidad</a></span></label><p class="campo__error" id="c-acepto-e" role="alert"></p></div>
<button class="btn" type="submit">Pedir reunión</button></form>
<div class="listo" id="fin-contacto" tabindex="-1" role="status" hidden><h3></h3><p></p><a class="btn" href="#" target="_blank" rel="noopener">Continuar en WhatsApp</a></div></div>
</section>`;
pagina({
  archivo: 'index.html', titulo: 'Vocera | Agencia de marketing y trade marketing en Perú', js: ['escena', 'portada', 'plan'],
  desc: 'Marketing, trade marketing, creatividad y tecnología para que tu marca se entienda, se encuentre y se compre. Agencia en Perú.',
  cuerpo: `<section class="porta" data-tema="senal"><canvas aria-hidden="true"></canvas><img class="porta__fija" src="assets/img/senal-onda.webp" alt="" width="1440" height="900">
<h1>Hacemos ruido <br>donde se vende.</h1>
<div class="dice" aria-live="polite"><div><p>Somos la agencia que lleva tu marca desde la primera idea hasta la caja.</p><a class="btn btn--claro" href="#pedido">Arma tu pedido</a></div>
${servicios.map(x => `<div hidden><p>${x.d}</p><a class="btn btn--claro" href="${x.h}">Ver ${x.n.toLowerCase()}</a></div>`).join('\n')}</div>
<div class="serv" role="group" aria-label="Servicios">${servicios.map(x => `<button type="button" aria-pressed="false" data-forma="${x.f}"><span>${x.n}</span></button>`).join('')}</div>
</section>
<section class="dia" data-tema="papel"><h2>Una venta empieza antes de la caja.</h2>
<p class="dia__rel"><span><time>8:10</time> Rosa ve tu galleta en un video.</span> <span><time>13:20</time> La reconoce en la bodega y compra una.</span> <span><time>16:45</time> Busca tu marca y encuentra tu web.</span> <span><time>17:02</time> Pide tres cajas por WhatsApp.</span></p>
<p class="dia__pie">Rosa es un ejemplo. Para que compre hacen falta <a href="creatividad.html">el video</a>, <a href="trade-marketing.html">la exhibición en la bodega</a>, <a href="tecnologia.html">la web</a> y <a href="marketing.html">el plan</a> que los pone de acuerdo. Hacemos los cuatro.</p>
</section>
<section class="pedido" id="pedido" data-tema="cielo"><div class="pedido__preg" id="plan"><h2>Arma tu pedido.</h2>
<fieldset><legend>Quiero</legend>${opc('objetivo', 'radio', ['Recibir más consultas', 'Lanzar algo nuevo', 'Que me elijan a mí', 'Vender más en tiendas'])}</fieldset>
<fieldset><legend>Hoy me compran por</legend>${opc('canal', 'checkbox', ['Redes', 'WhatsApp', 'Mi local', 'Bodegas o distribuidores', 'Vendedores'])}</fieldset>
<fieldset><legend>Me falta</legend>${opc('falta', 'checkbox', ['Página web', 'Logo y marca', 'Contenido', 'Presencia en tiendas', 'Un plan'])}</fieldset></div>
<div class="ticket" aria-live="polite"><p class="ticket__cab">${marca}<span>Pedido</span></p><div class="ticket__lin"><p class="ticket__vacio">Marca qué quieres y el pedido se escribe solo.</p></div><a class="btn" href="#" target="_blank" rel="noopener" hidden>Enviar pedido por WhatsApp</a></div>
</section>
${contacto}
<a class="tira" href="trabaja.html"><span>¿Sabes vender? Trabaja con nosotros.</span></a>`
});

/* ---------- Servicios ---------- */
const servicio = ({ archivo, f, titulo, desc, h1, sub, dolor, incluye, nota, pasos, pide }) => {
  const k = servicios.findIndex(x => x.h === archivo), sig = servicios[(k + 1) % servicios.length];
  pagina({
    archivo, titulo, desc,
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
  archivo: 'trabaja.html', titulo: 'Trabaja con nosotros: setter freelance de ventas | Vocera', desc: 'Setter freelance de ventas, remoto. Gana S/ 3,000 o más al mes con 10 ventas. Solo por comisión, sin sueldo fijo.', js: ['trabaja'],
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
<section class="ficha__priv"><h3>Qué hacemos con tus datos</h3><p>Vocera usa tu nombre, WhatsApp, ciudad, experiencia y el canal por el que llegaste solo para evaluar tu postulación y contactarte. No los vendemos. Puedes pedir que los corrijamos o eliminemos en <a href="mailto:${CORREO}">${CORREO}</a>. <a href="privacidad.html#postulantes">Leer la política de privacidad</a></p></section>
</article>`).join('\n')}</div></section>
<div class="postbar" hidden><p><strong>${vac[0].gana}</strong><span>${vac[0].ganasub}</span></p><button class="btn" type="button" data-postula="${vac[0].id}">Postular</button></div>
<dialog class="postula" id="postula" aria-labelledby="postula-t"><div class="postula__cab">${logo}<p><strong class="postula__puesto"></strong><span>Vocera</span></p><button class="postula__x" type="button">Cerrar</button></div><div class="postula__avance"><p></p><div role="progressbar" aria-label="Avance de la postulación" aria-valuemin="0"><i></i></div></div><div class="postula__cuerpo"></div></dialog>
<noscript><p class="sinjs">Para postular, escríbenos por WhatsApp al ${WAV}.</p></noscript>`
});

/* ---------- Privacidad y 404 ---------- */
pagina({
  archivo: 'privacidad.html', titulo: 'Política de privacidad | Vocera', desc: 'Cómo usa Vocera los datos que dejas en esta web.', tema: 'papel',
  cuerpo: `<section class="legal" data-tema="papel"><h1>Política de privacidad</h1><p>Actualizada el 19 de diciembre de 2026.</p>
<h2>Quién usa tus datos</h2><p>Vocera, agencia de marketing en Perú. Para cualquier pedido sobre tus datos, escribe a <a href="mailto:${CORREO}">${CORREO}</a>.</p>
<h2>Qué datos pedimos y para qué</h2><ul><li><strong>Consultas de empresas:</strong> empresa, correo, WhatsApp, objetivo y mensaje, para responderte y preparar una propuesta.</li><li id="postulantes"><strong>Postulaciones:</strong> nombre, WhatsApp, ciudad, experiencia, enlaces que compartas y el canal por el que llegaste, para evaluar tu perfil y contactarte.</li><li><strong>Arma tu pedido:</strong> lo que marcas, sin tu nombre ni tu teléfono, para saber qué necesitan las empresas.</li></ul><p>No vendemos tus datos ni los usamos para otro fin sin pedirte permiso.</p>
<h2>Dónde se guardan</h2><p>Los formularios se guardan en una base de datos propia, en un servidor de Namecheap, con acceso restringido al equipo de Vocera. Si ese servidor no responde, las consultas de empresas se guardan en una hoja de cálculo de Google. Si continúas por WhatsApp, también se aplica la política de ese servicio. Estos proveedores pueden procesar los datos fuera del Perú.</p>
<h2>Cuánto tiempo</h2><p>Conservamos consultas y postulaciones hasta 12 meses, salvo que empecemos a trabajar contigo o nos pidas eliminarlas antes. Las copias de seguridad se borran a los 14 días.</p>
<h2 id="medicion">Medición de visitas</h2><p>Solo si lo aceptas, usamos el píxel de Meta para saber qué anuncios y páginas generan consultas. <button type="button" class="enlace-btn" onclick="try{localStorage.removeItem('vocera-medicion')}catch(e){}document.querySelector('.aviso').hidden=false">Cambiar mi decisión</button></p>
<h2>Tus derechos</h2><p>Puedes pedir acceso, rectificación, cancelación u oposición sobre tus datos, y retirar tu autorización, escribiendo al correo indicado. Si no quedas conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p></section>`
});
pagina({ archivo: '404.html', titulo: 'Página no encontrada | Vocera', desc: 'Esta página no existe.', indexa: false, cuerpo: '<section class="stop perdida" data-tema="senal"><div><h1>Aquí no hay nada en venta.</h1><p>El enlace cambió o la página ya no existe.</p><a class="btn btn--claro" href="/">Ir al inicio</a></div></section>' });
const urls = ['', ...servicios.map(x => x.h), 'trabaja.html', 'privacidad.html'];
writeFileSync(join(SAL, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${URLB}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(SAL, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /fuente/\n\nSitemap: ${URLB}sitemap.xml\n`);
console.log('Páginas generadas');
