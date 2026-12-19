/* VOCERA · Arma tu pedido: lo que marcas se imprime en el ticket y sale por WhatsApp. */
(function () {
  'use strict';
  var r = document.getElementById('plan'), t = document.querySelector('.ticket'); if (!r || !t) return;
  var lin = t.querySelector('.ticket__lin'), env = t.querySelector('a'), vacio = lin.firstElementChild, antes = {};
  /* m = marketing, p = punto de venta, c = creatividad, w = web */
  var PESO = {
    objetivo: { 'Recibir más consultas': { w: 3, m: 1 }, 'Lanzar algo nuevo': { c: 3, m: 2, p: 1, w: 1 }, 'Que me elijan a mí': { c: 3, m: 1 }, 'Vender más en tiendas': { p: 4, c: 1 } },
    canal: { 'Redes': { c: 1, w: 1 }, 'WhatsApp': { w: 2 }, 'Mi local': { c: 1, p: 1 }, 'Bodegas o distribuidores': { p: 3 }, 'Vendedores': { m: 1, w: 1 } },
    falta: { 'Página web': { w: 3 }, 'Logo y marca': { c: 3 }, 'Contenido': { c: 2 }, 'Presencia en tiendas': { p: 3 }, 'Un plan': { m: 4 } }
  };
  var F = {
    w: ['Tecnología', 'Una página que convierta la visita en conversación.'],
    c: ['Creatividad', 'Una idea clara de por qué elegirte a ti.'],
    p: ['Trade marketing', 'Que tu producto se vea y rote donde ya está.'],
    m: ['Marketing', 'Un plan que ponga orden antes de gastar.']
  };
  function marcados(n) { return [].map.call(r.querySelectorAll('[name="' + n + '"]:checked'), function (x) { return x.value; }); }
  function fila(a, b, c) { var d = document.createElement('p'), k = a + b; d.className = 'fila' + (c || '') + (antes[k] ? '' : ' nueva'); [a, b].forEach(function (x) { var s = document.createElement('span'); s.textContent = x; d.append(s); }); ahora[k] = 1; return d; }
  var ahora = {}, pedido = null, enviado = '';
  /* Guarda el pedido sin datos personales cuando la persona pasa a WhatsApp */
  env.addEventListener('click', function () { var k = JSON.stringify(pedido); if (!pedido || k === enviado) return; enviado = k; if (window.VOCERA.produccion && navigator.sendBeacon) navigator.sendBeacon(window.VOCERA.api, k); });
  r.addEventListener('change', function () {
    var o = marcados('objetivo')[0], ca = marcados('canal'), fa = marcados('falta'), s = { w: 0, c: 0, p: 0, m: .5 }, hay = o || ca.length || fa.length;
    if (!hay) { lin.replaceChildren(vacio); env.hidden = true; antes = {}; return; }
    [[PESO.objetivo, o ? [o] : []], [PESO.canal, ca], [PESO.falta, fa]].forEach(function (g) { g[1].forEach(function (v) { Object.keys(g[0][v]).forEach(function (k) { s[k] += g[0][v][k]; }); }); });
    var or = Object.keys(s).sort(function (a, b) { return s[b] - s[a]; }), l = []; ahora = {};
    if (o) l.push(fila('Quiero', o)); if (ca.length) l.push(fila('Me compran por', ca.join(', '))); if (fa.length) l.push(fila('Me falta', fa.join(', ')));
    l.push(fila('Empezar por', F[or[0]][0], ' fila--total')); l.push(fila('', F[or[0]][1], ' fila--nota')); if (s[or[1]] >= 1) l.push(fila('Después', F[or[1]][0]));
    lin.replaceChildren.apply(lin, l); antes = ahora; env.hidden = false;
    pedido = { tipo: 'pedido', sitio: '', canal: window.VOCERA.canal, objetivo: o || '', canales: ca.join(', '), falta: fa.join(', '), empezar: F[or[0]][0] };
    env.href = window.VOCERA.wa('Hola, Vocera. Este es mi pedido:\n' + (o ? '\nQuiero: ' + o : '') + (ca.length ? '\nMe compran por: ' + ca.join(', ') : '') + (fa.length ? '\nMe falta: ' + fa.join(', ') : '') + '\nEmpezar por: ' + F[or[0]][0] + '\n\n¿Conversamos?');
  });
})();
