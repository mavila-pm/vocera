/* VOCERA · Arma tu plan. Tres respuestas, un orden de prioridades y un mensaje listo para WhatsApp. */
(function () {
  'use strict';
  var r = document.getElementById('plan'); if (!r) return;
  var pdv = r.dataset.pdv === '1', est = { objetivo: null, canal: [], falta: [] };
  var PESO = {
    objetivo: { 'Recibir más consultas': { web: 3, contenido: 1 }, 'Lanzar un producto o servicio': { contenido: 3, web: 2, pdv: 2 }, 'Que me elijan y no a otro': { contenido: 3, web: 1, pdv: 1 }, 'Vender más en tiendas': { pdv: 4, contenido: 1 } },
    canal: { 'Internet o redes': { web: 2, contenido: 1 }, 'WhatsApp': { web: 2 }, 'Local propio': { contenido: 1, web: 1, pdv: 1 }, 'Tiendas o distribuidores': { pdv: 3 }, 'Vendedores': { web: 1, contenido: 1 } },
    falta: { 'Página web': { web: 3 }, 'Logo e identidad': { contenido: 3 }, 'Contenido para redes': { contenido: 2 }, 'Presencia en tiendas': { pdv: 3 } }
  };
  var F = {
    web: { n: 'Web', t: 'Empieza por la web', p: 'Es donde una persona interesada se convierte en consulta. Sin eso, lo que inviertas en difusión se pierde.', pasos: ['Definir la consulta que quieres recibir', 'Diseñar la página alrededor de esa acción', 'Conectarla con tu WhatsApp y medirla'] },
    contenido: { n: 'Contenido', t: 'Empieza por el mensaje', p: 'Antes de difundir, tu cliente tiene que entender por qué elegirte. El contenido se encarga de eso.', pasos: ['Ordenar el mensaje y la identidad', 'Producir las primeras piezas', 'Publicar, medir y repetir lo que funciona'] },
    pdv: { n: 'Punto de venta', t: 'Empieza por el punto de venta', p: 'Tu venta se decide frente al producto. Ahí tiene que verse, entenderse y estar disponible.', pasos: ['Priorizar canales y tiendas', 'Definir visibilidad y material por tienda', 'Ejecutar un piloto y medir rotación'] }
  };
  var claves = pdv ? ['web', 'contenido', 'pdv'] : ['web', 'contenido'];
  r.addEventListener('change', function (e) {
    var i = e.target; if (!i.name) return;
    if (i.type === 'radio') est[i.name] = i.value; else est[i.name] = [].filter.call(r.querySelectorAll('[name="' + i.name + '"]'), function (x) { return x.checked; }).map(function (x) { return x.value; });
    pinta();
  });
  function pinta() {
    var p = { web: 0, contenido: 0, pdv: 0 }, suma = function (o) { Object.keys(o || {}).forEach(function (k) { p[k] += o[k]; }); };
    suma(PESO.objetivo[est.objetivo]); est.canal.forEach(function (c) { suma(PESO.canal[c]); }); est.falta.forEach(function (c) { suma(PESO.falta[c]); });
    var orden = claves.slice().sort(function (a, b) { return p[b] - p[a]; }), max = Math.max(1, p[orden[0]]), listo = !!est.objetivo;
    claves.forEach(function (k) { var b = r.querySelector('[data-frente="' + k + '"]'); b.style.setProperty('--v', listo ? Math.max(.12, p[k] / max) : .12); b.classList.toggle('gana', listo && k === orden[0]); });
    r.querySelector('.plan__vacio').hidden = listo; var o = r.querySelector('.plan__listo'); o.hidden = !listo; if (!listo) return;
    var g = F[orden[0]], s = F[orden[1]];
    o.querySelector('h3').textContent = g.t; o.querySelector('p').textContent = g.p;
    o.querySelector('ol').replaceChildren.apply(o.querySelector('ol'), g.pasos.map(function (x) { var l = document.createElement('li'); l.textContent = x; return l; }));
    o.querySelector('.plan__luego').textContent = p[orden[1]] ? 'Después: ' + s.n.toLowerCase() + '.' : '';
    o.querySelector('a').href = window.VOCERA.wa('Hola, Vocera. Armé mi plan en la web:\n\nObjetivo: ' + est.objetivo + (est.canal.length ? '\nMe compran por: ' + est.canal.join(', ') : '') + (est.falta.length ? '\nMe falta: ' + est.falta.join(', ') : '') + '\nPor dónde empezar: ' + g.n + '\n\n¿Conversamos?');
  }
})();
