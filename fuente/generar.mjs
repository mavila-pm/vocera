// Genera las páginas HTML del sitio. Uso: node fuente/generar.mjs   (punto de venta visible: PDV=1 node fuente/generar.mjs)
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..'), SAL = process.env.SALIDA || raiz;
const PDV = process.env.PDV === '1';   // false = el frente Punto de venta no se genera ni se menciona
const WA = readFileSync(join(raiz, 'assets/js/config.js'), 'utf8').match(/whatsapp: '(\d+)'/)[1], WAV = '+' + WA.replace(/^(51)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4'), CORREO = 'mavila@vocera.lat', URLB = 'https://vocera.lat/';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`, V = '20261219';
const vac = JSON.parse(readFileSync(join(raiz, 'fuente/vacantes.json'), 'utf8'));
const marca = '<svg viewBox="0 0 121 100" aria-hidden="true"><path d="M36 0H68L32 100H0ZM89 0H121L85 100H53Z"/></svg>';
const redes = [['Instagram', 'https://www.instagram.com/vocera.peru'], ['TikTok', 'https://www.tiktok.com/@vocera.peru'], ['Facebook', 'https://www.facebook.com/profile.php?id=100091700103082'], ['LinkedIn', 'https://www.linkedin.com/company/vocera-peru/']];
const menu = [['web.html', 'Web'], ['contenido.html', 'Contenido'], ...(PDV ? [['punto-de-venta.html', 'Punto de venta']] : []), ['index.html#arma-tu-plan', 'Arma tu plan'], ['trabaja.html', 'Trabaja con nosotros']];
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
<meta name="theme-color" content="#1F4BD8">
<meta name="facebook-domain-verification" content="slpookir15smqrfronl8h87bgja7x6">
<link rel="icon" href="assets/favicon.ico" sizes="any"><link rel="icon" type="image/svg+xml" href="assets/favicon.svg"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="es_PE"><meta property="og:site_name" content="Vocera">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${u}">
<meta property="og:image" content="${URLB}assets/og-vocera.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Vocera: marketing que llega hasta la venta">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/vocera.css?v=${V}">
${[org, ...ld].map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body>
<a class="salta" href="#contenido">Saltar al contenido</a>
<header class="cab" data-sobre="${tema}">
<a class="marca" href="index.html" aria-label="Vocera, inicio">${marca}<span>VOCERA</span></a>
<nav id="menu" aria-label="Principal">${enlaces}<a class="btn btn--cab" href="index.html#contacto">Hablemos</a></nav>
<button class="cab__menu" type="button" aria-expanded="false" aria-controls="menu">Menú</button>
</header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie" data-tema="tinta">
<p class="pie__lema">Conectar<br>para crecer.</p>
<div class="pie__cols">
<div><h2>Vocera</h2>${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="privacidad.html">Privacidad</a></div>
<div><h2>Contacto</h2><a href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener">WhatsApp ${WAV}</a><a href="mailto:${CORREO}">${CORREO}</a></div>
<div><h2>Redes</h2>${redes.map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
</div>
<p class="pie__fin">© 2026 Vocera, Perú</p>
</footer>
<a class="burbuja" href="${wa(archivo === 'trabaja.html' ? 'Hola, Vocera. Tengo una consulta sobre las oportunidades de trabajo.' : 'Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.100s.9 2.500 1 2.600c.1.2 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3Z"/></svg></a>
<div class="aviso" role="region" aria-label="Medición de visitas" hidden><p>¿Nos permites medir tu visita con Meta? <a href="privacidad.html#medicion">Saber más</a></p><button value="no">No</button><button value="si">Aceptar</button></div>
${['config', 'sitio', ...js].map(x => `<script src="assets/js/${x}.js?v=${V}"></script>`).join('\n')}
</body>
</html>
`;
  mkdirSync(SAL, { recursive: true }); writeFileSync(join(SAL, archivo), html);
}

/* ---------- Inicio ---------- */
const caps = [
  { f: 'onda', fondo: '#1F4BD8', tema: 'senal', h: `<h1>Marketing que llega <br>hasta la venta.</h1><p>Hacemos que tu marca se entienda, se encuentre y se compre.</p><div class="acciones"><a class="btn btn--claro" href="#arma-tu-plan">Arma tu plan</a><a class="btn btn--borde" href="#contacto">Hablemos</a></div>` },
  { f: 'web', fondo: '#ECEEF0', tema: 'papel', h: `<h2>Tu web, lista para vender.</h2><p>Páginas y cotizadores que llevan cada visita a una conversación contigo.</p><a class="enlace" href="web.html">Ver cómo lo hacemos</a>` },
  { f: 'video', fondo: '#12161C', tema: 'tinta', h: `<h2>Contenido que da razones para comprar.</h2><p>Identidad, campañas y piezas con creadores que explican por qué elegirte.</p><a class="enlace" href="contenido.html">Ver cómo lo hacemos</a>` },
  ...(PDV ? [{ f: 'gondola', fondo: '#DCE4FB', tema: 'papel', h: `<h2>Presencia donde se decide.</h2><p>Canales, visibilidad y material POP para que tu producto se vea y rote.</p><a class="enlace" href="punto-de-venta.html">Ver cómo lo hacemos</a>` }] : []),
  { f: 'venta', fondo: '#1F4BD8', tema: 'senal', h: `<h2>Todo apunta a la venta.</h2><p>Cada acción nace de un objetivo comercial y se mide contra él.</p><a class="btn btn--claro" href="#arma-tu-plan">Arma tu plan</a>` }
];
const opc = (n, tipo, l) => `<div class="opciones">${l.map(o => `<label class="opcion"><input type="${tipo}" name="${n}" value="${o}"><span>${o}</span></label>`).join('')}</div>`;
const contacto = `<section class="contacto" id="contacto" data-tema="papel">
<div class="contacto__txt"><h2>Cuéntanos qué quieres lograr.</h2><p>Te respondemos por WhatsApp o correo para coordinar una reunión.</p>
<p class="directo"><a href="${wa('Hola, Vocera. Quiero conversar sobre mi empresa.')}" target="_blank" rel="noopener">${WAV}</a><a href="mailto:${CORREO}">${CORREO}</a></p></div>
<div><form id="form-contacto" novalidate>
<div class="campo"><label for="c-marca">Empresa</label><input id="c-marca" name="marca" autocomplete="organization" maxlength="200" aria-describedby="c-marca-e"><p class="campo__error" id="c-marca-e" role="alert"></p></div>
<div class="campo"><label for="c-email">Correo</label><input id="c-email" name="email" type="email" autocomplete="email" maxlength="200" aria-describedby="c-email-e"><p class="campo__error" id="c-email-e" role="alert"></p></div>
<div class="campo"><label for="c-telefono">WhatsApp (opcional)</label><input id="c-telefono" name="telefono" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" aria-describedby="c-telefono-e"><p class="campo__error" id="c-telefono-e" role="alert"></p></div>
<div class="campo"><label for="c-reunion">¿Cuándo te viene bien reunirnos?</label><select id="c-reunion" name="reunion"><option value="">Lo coordinamos</option><option>Esta semana, por la mañana</option><option>Esta semana, por la tarde</option><option>La próxima semana</option></select></div>
<div class="campo"><label for="c-objetivo">Objetivo (opcional)</label><select id="c-objetivo" name="objetivo"><option value="">Elige uno</option>${['Recibir más consultas', 'Lanzar un producto o servicio', 'Diferenciar mi marca', ...(PDV ? ['Vender más en tiendas'] : []), 'Otro'].map(o => `<option>${o}</option>`).join('')}</select></div>
<div class="campo"><label for="c-web">Web o redes (opcional)</label><input id="c-web" name="web" maxlength="200"></div>
<div class="campo ancho"><label for="c-mensaje">Mensaje (opcional)</label><textarea id="c-mensaje" name="mensaje" rows="4" maxlength="1500"></textarea></div>
<div class="trampa" aria-hidden="true"><label>No llenar<input name="sitio" tabindex="-1" autocomplete="off"></label></div>
<div class="campo acepto ancho"><label><input type="checkbox" name="acepto" id="c-acepto" aria-describedby="c-acepto-e"><span>Autorizo a Vocera a usar estos datos para responderme, según su <a href="privacidad.html">política de privacidad</a>.</span></label><p class="campo__error" id="c-acepto-e" role="alert"></p></div>
<button class="btn ancho" type="submit">Enviar consulta</button></form>
<div class="listo" id="fin-contacto" tabindex="-1" role="status" hidden><h3></h3><p></p><a class="btn" href="#" target="_blank" rel="noopener">Continuar en WhatsApp</a></div></div>
</section>`;
pagina({
  archivo: 'index.html', titulo: 'Vocera | Marketing que llega hasta la venta', js: ['escena', 'portada', 'plan'],
  desc: `Agencia de marketing en Perú. ${PDV ? 'Webs que venden, contenido y punto de venta' : 'Webs que venden, identidad, campañas y contenido'} con un solo objetivo: que tu marca se entienda, se encuentre y se compre.`,
  cuerpo: `<section class="senal" data-tema="senal" aria-label="Qué hacemos"><div class="senal__marco"><canvas aria-hidden="true"></canvas>
${caps.map((c, i) => `<article class="cap cap--${c.f}" data-forma="${c.f}" data-fondo="${c.fondo}" data-tema="${c.tema}" style="--f:${c.fondo}"><div class="cap__txt">${c.h}</div><img src="assets/img/senal-${c.f}.webp" alt="" width="1400" height="900"${i ? ' loading="lazy"' : ''}></article>`).join('\n')}
</div></section>
<section class="metodo" data-tema="papel"><h2>Tres verbos, siempre en este orden.</h2>
${[['Comunica', 'Que te entiendan.', 'Ordenamos qué ofreces, a quién y por qué elegirte. Si el mensaje no se entiende en segundos, lo demás no funciona.'], ['Conecta', 'Que te encuentren.', `Llevamos ese mensaje a donde está tu cliente: ${PDV ? 'tu web, sus redes o la tienda' : 'tu web, sus redes y tu WhatsApp'}.`], ['Crece', 'Que te compren.', 'Medimos consultas y ventas, no solo vistas. Lo que funciona se repite; lo que no, se corrige.']].map(([a, b, c]) => `<div class="verbo" data-entra><h3>${a}</h3><div><p class="verbo__b">${b}</p><p>${c}</p></div></div>`).join('')}
</section>
<section class="plan" id="arma-tu-plan" data-tema="tinta"><div class="plan__cab"><h2>Arma tu plan.</h2><p>Responde tres preguntas y mira por dónde conviene empezar.</p></div>
<div class="plan__caja" id="plan" data-pdv="${PDV ? 1 : 0}"><div class="plan__preg">
<fieldset><legend>¿Qué quieres lograr primero?</legend>${opc('objetivo', 'radio', ['Recibir más consultas', 'Lanzar un producto o servicio', 'Que me elijan y no a otro', ...(PDV ? ['Vender más en tiendas'] : [])])}</fieldset>
<fieldset><legend>¿Por dónde te compran hoy?</legend>${opc('canal', 'checkbox', ['Internet o redes', 'WhatsApp', 'Local propio', 'Tiendas o distribuidores', 'Vendedores'])}</fieldset>
<fieldset><legend>¿Qué te falta?</legend>${opc('falta', 'checkbox', ['Página web', 'Logo e identidad', 'Contenido para redes', ...(PDV ? ['Presencia en tiendas'] : [])])}</fieldset></div>
<div class="plan__res" aria-live="polite"><div class="plan__barras" aria-hidden="true">${['web:Web', 'contenido:Contenido', ...(PDV ? ['pdv:Punto de venta'] : [])].map(x => { const [k, n] = x.split(':'); return `<div data-frente="${k}"><div class="barras">${'<i></i>'.repeat(PDV ? 6 : 9)}</div><span>${n}</span></div>`; }).join('')}</div>
<p class="plan__vacio">Elige tu objetivo y aquí aparecerá tu punto de partida.</p>
<div class="plan__listo" hidden><h3></h3><p></p><ol></ol><p class="plan__luego"></p><a class="btn btn--claro" href="#" target="_blank" rel="noopener">Enviar mi plan por WhatsApp</a><small>Es una orientación inicial. El plan final se define contigo en la reunión.</small></div></div></div>
</section>
<section class="sumate" data-tema="papel"><h2>Buscamos setters.</h2><div><p>Consigue reuniones y gana de 20 % a 30 % por cada venta. A tu horario y sin exclusividad.</p><a class="btn" href="trabaja.html">Ver oportunidades</a></div></section>
${contacto}`
});

/* ---------- Frentes ---------- */
const frente = ({ archivo, titulo, desc, h1, sub, foto, alt, dolor, incluye, pasos, pide, nota }) => pagina({
  archivo, titulo, desc,
  ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: h1.replace(/<[^>]+>/g, ''), description: desc, provider: { '@type': 'Organization', name: 'Vocera', url: URLB }, areaServed: { '@type': 'Country', name: 'Perú' } }],
  cuerpo: `<section class="ftop" data-tema="senal"><h1>${h1}</h1><div class="ftop__sub"><p>${sub}</p><a class="btn btn--claro" href="${wa(pide)}" target="_blank" rel="noopener">Conversar por WhatsApp</a></div></section>
<figure class="ffoto" data-tema="senal"><img src="assets/img/${foto}.webp" alt="${alt}" width="1600" height="900"></figure>
<section class="fdolor" data-tema="papel"><h2>${dolor[0]}</h2><p>${dolor[1]}</p></section>
<section class="finc" data-tema="papel"><h2>Qué incluye</h2><dl>${incluye.map(([a, b]) => `<div data-entra><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${nota ? `<p class="finc__nota">${nota}</p>` : ''}</section>
<section class="fpasos" data-tema="tinta"><h2>Cómo trabajamos</h2><ol>${pasos.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></section>
<section class="fcta" data-tema="senal"><h2>¿Empezamos por aquí?</h2><div class="acciones"><a class="btn btn--claro" href="${wa(pide)}" target="_blank" rel="noopener">Escribir por WhatsApp</a><a class="btn btn--borde" href="index.html#contacto">Pedir una reunión</a></div></section>`
});
frente({
  archivo: 'web.html', titulo: 'Páginas web que venden en Perú | Vocera', desc: 'Diseño y desarrollo de páginas web, landing pages y cotizadores para empresas en Perú, conectados a tu WhatsApp.',
  h1: 'Tu web, lista<br>para vender.', sub: 'Diseñamos páginas que explican rápido lo que haces y convierten la visita en una conversación.', foto: 'web', alt: 'Cuaderno con bocetos de una página web junto a un celular',
  dolor: ['Una web bonita que no recibe consultas es un folleto caro.', 'Partimos de la acción que quieres provocar: una cotización, una cita o un pedido. El diseño, los textos y las animaciones trabajan para llegar ahí.'],
  incluye: [['Página web', 'Para presentar tu empresa y tus servicios con claridad, en celular y computadora.'], ['Landing page', 'Una sola página para una campaña, un producto o un lanzamiento.'], ['Cotizadores y simuladores', 'Tu cliente arma lo que necesita y tú recibes el pedido ordenado.'], ['Conexión con WhatsApp', 'Cada consulta llega con los datos que necesitas para responder.'], ['Automatización comercial', 'Registro y seguimiento de consultas para que ninguna se pierda.']],
  pasos: [['Conversamos', 'Entendemos tu negocio y qué consulta quieres recibir.'], ['Ves una propuesta', 'Te mostramos un diseño navegable en una reunión, para que decidas viendo.'], ['La terminamos', 'Ajustamos textos, fotos y datos contigo, la probamos y la publicamos.']],
  pide: 'Hola, Vocera. Quiero una página web para mi empresa.'
});
frente({
  archivo: 'contenido.html', titulo: 'Branding, campañas y contenido en Perú | Vocera', desc: 'Identidad visual, campañas, redes sociales y contenido con creadores para empresas en Perú.',
  h1: 'Contenido que da<br>razones para comprar.', sub: 'Ordenamos tu marca y producimos piezas que explican por qué elegirte.', foto: 'contenido', alt: 'Persona eligiendo ropa en una tienda',
  dolor: ['Publicar más no arregla un mensaje que no se entiende.', 'Primero definimos qué debe recordar tu cliente. Después creamos las piezas, las publicamos y miramos cuáles generan consultas.'],
  incluye: [['Marca e identidad', 'Posicionamiento, mensaje, logotipo y sistema visual.'], ['Campañas', 'Una idea clara para un lanzamiento, una temporada o una promoción.'], ['Redes sociales', 'Calendario, textos y diseño con un objetivo por pieza.'], ['Sistema Voice', 'Contenido con creadores elegidos por afinidad con tu público. Se convocan para cada proyecto.']],
  pasos: [['Ordenamos el mensaje', 'Qué ofreces, a quién y por qué a ti.'], ['Creamos las piezas', 'Apruebas la línea antes de producir todo.'], ['Medimos y repetimos', 'Nos quedamos con lo que genera respuesta.']],
  pide: 'Hola, Vocera. Quiero trabajar la marca y el contenido de mi empresa.'
});
if (PDV) frente({
  archivo: 'punto-de-venta.html', titulo: 'Trade marketing y punto de venta en Perú | Vocera', desc: 'Estrategia de canales, visibilidad, material POP y diseño de activaciones para marcas que venden en tiendas en Perú.',
  h1: 'Presencia donde<br>se decide.', sub: 'Hacemos que tu producto se vea, se entienda y rote en la tienda.', foto: 'tienda', alt: 'Exhibición de frutas en un supermercado',
  dolor: ['Estar en la tienda no es lo mismo que venderse en la tienda.', 'Definimos en qué canales y tiendas conviene invertir, qué debe ver el comprador y cómo saber si funcionó.'],
  incluye: [['Estrategia de canal', 'Prioridad por tipo de tienda, zona y oportunidad.'], ['Visibilidad y material POP', 'Piezas que el bodeguero acepta y el comprador entiende.'], ['Diseño de activaciones', 'Mecánica, materiales e indicadores listos para ejecutar.'], ['Medición', 'Visibilidad, disponibilidad y rotación, antes y después.']],
  nota: 'La ejecución en campo se cotiza por proyecto y con aliados.',
  pasos: [['Miramos la tienda', 'Cómo se exhibe, se recomienda y se compra hoy.'], ['Diseñamos y probamos', 'Un piloto acotado antes de invertir en todo el canal.'], ['Ampliamos lo que rota', 'Con datos de tienda, no con intuición.']],
  pide: 'Hola, Vocera. Quiero mejorar mi presencia en punto de venta.'
}); else rmSync(join(SAL, 'punto-de-venta.html'), { force: true });

/* ---------- Trabaja con nosotros ---------- */
const areas = [...new Set(vac.map(v => v.area))], lis = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
pagina({
  archivo: 'trabaja.html', titulo: 'Trabaja con nosotros: setters y creadores | Vocera', desc: 'Oportunidades en Vocera. Buscamos setters comerciales: de 20 % a 30 % por venta, horario libre y sin exclusividad.', js: ['trabaja'],
  cuerpo: `<section class="btop" data-tema="senal"><h1>Trabaja con Vocera.</h1><p>Elige una oportunidad y postula aquí mismo.</p>
<div class="buscador" role="search"><div><label for="b-texto">Puesto o palabra clave</label><input id="b-texto" type="search" placeholder="Por ejemplo: ventas" autocomplete="off"></div><div><label for="b-area">Área</label><select id="b-area"><option value="">Todas</option>${areas.map(a => `<option>${a}</option>`).join('')}</select></div></div></section>
<section class="bolsa" data-tema="papel"><div class="bolsa__lista"><p class="bolsa__cuenta" role="status">${vac.filter(v => v.id !== 'talento').length} oportunidades abiertas</p>
${vac.map(v => `<a class="vac" href="#${v.id}" data-id="${v.id}" data-area="${v.area}" data-busca="${[v.titulo, v.area, v.modalidad, v.resumen, v.busca].join(' ')}"><strong>${v.titulo}</strong><span class="vac__pago">${v.pago}</span><span>${v.resumen}</span><small>${v.area}, ${v.modalidad.charAt(0).toLowerCase() + v.modalidad.slice(1)}</small></a>`).join('\n')}
<p class="bolsa__nada" hidden>No hay oportunidades con esa búsqueda. Prueba con otra palabra o <button type="button" data-postula="talento">déjanos tu perfil</button>.</p></div>
<div class="bolsa__detalle">${vac.map(v => `<article class="ficha" id="${v.id}" tabindex="-1" aria-label="${v.titulo}"><div class="ficha__cab"><div><h2>${v.titulo}</h2><p>${v.area}, ${v.modalidad.charAt(0).toLowerCase() + v.modalidad.slice(1)}</p></div><button class="btn" type="button" data-postula="${v.id}">${v.id === 'talento' ? 'Dejar mi perfil' : 'Postular'}</button></div>
<dl class="ficha__datos">${v.datos.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
${v.bloques.map(([t, l]) => `<h3>${t}</h3>${lis(l)}`).join('')}<h3>Cómo sigue</h3><ol>${v.proceso.map(x => `<li>${x}</li>`).join('')}</ol>
<button class="btn" type="button" data-postula="${v.id}">${v.id === 'talento' ? 'Dejar mi perfil' : 'Postular a este puesto'}</button></article>`).join('\n')}</div></section>
<dialog class="postula" id="postula" aria-labelledby="postula-t"><div class="postula__cab"><p class="postula__puesto"></p><button class="postula__x" type="button">Cerrar</button></div><div class="postula__avance" aria-hidden="true"></div><div class="postula__cuerpo"></div></dialog>
<noscript><p class="sinjs">Para postular, escríbenos por WhatsApp al ${WAV}.</p></noscript>`
});

/* ---------- Privacidad y 404 ---------- */
pagina({
  archivo: 'privacidad.html', titulo: 'Política de privacidad | Vocera', desc: 'Cómo usa Vocera los datos que dejas en esta web.', tema: 'papel',
  cuerpo: `<section class="legal" data-tema="papel"><h1>Política de privacidad</h1><p>Actualizada el 19 de diciembre de 2026.</p>
<h2>Quién usa tus datos</h2><p>Vocera, agencia de marketing en Perú. Para cualquier pedido sobre tus datos, escribe a <a href="mailto:${CORREO}">${CORREO}</a>.</p>
<h2>Qué datos pedimos y para qué</h2><ul><li><strong>Consultas de empresas:</strong> empresa, correo, WhatsApp, objetivo y mensaje, para responderte y preparar una propuesta.</li><li><strong>Postulaciones:</strong> nombre, WhatsApp, ciudad, experiencia y enlaces que compartas, para evaluar tu perfil y contactarte.</li></ul><p>No vendemos tus datos ni los usamos para otro fin sin pedirte permiso.</p>
<h2>Dónde se guardan</h2><p>Los formularios se guardan en hojas de cálculo de Google con acceso restringido al equipo de Vocera. Si continúas por WhatsApp, también se aplica la política de ese servicio. Estos proveedores pueden procesar los datos fuera del Perú.</p>
<h2>Cuánto tiempo</h2><p>Conservamos consultas y postulaciones hasta 12 meses, salvo que empecemos a trabajar contigo o nos pidas eliminarlas antes.</p>
<h2 id="medicion">Medición de visitas</h2><p>Solo si lo aceptas, usamos el píxel de Meta para saber qué anuncios y páginas generan consultas. <button type="button" class="enlace-btn" onclick="try{localStorage.removeItem('vocera-medicion')}catch(e){}document.querySelector('.aviso').hidden=false">Cambiar mi decisión</button></p>
<h2>Tus derechos</h2><p>Puedes pedir acceso, rectificación, cancelación u oposición sobre tus datos, y retirar tu autorización, escribiendo al correo indicado. Si no quedas conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p></section>`
});
pagina({ archivo: '404.html', titulo: 'Página no encontrada | Vocera', desc: 'Esta página no existe.', indexa: false, cuerpo: '<section class="ftop perdida" data-tema="senal"><h1>Esta página<br>no existe.</h1><div class="ftop__sub"><p>Puede que el enlace haya cambiado.</p><a class="btn btn--claro" href="/">Ir al inicio</a></div></section>' });
const urls = ['', 'web.html', 'contenido.html', ...(PDV ? ['punto-de-venta.html'] : []), 'trabaja.html', 'privacidad.html'];
writeFileSync(join(SAL, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${URLB}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(SAL, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /fuente/\n\nSitemap: ${URLB}sitemap.xml\n`);
console.log('Páginas generadas. Punto de venta:', PDV ? 'visible' : 'oculto');
