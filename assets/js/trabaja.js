/* VOCERA · Trabaja con nosotros: lista, detalle y postulación por pasos.
   Los puestos están en el HTML (salen de fuente/vacantes.json). En celular, #puesto abre el detalle y «atrás» vuelve a la lista. */
(function () {
  'use strict';
  var V = window.VOCERA, d = document, q = function (s, r) { return (r || d).querySelector(s); }, qa = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var portal = q('.portal'); if (!portal) return;
  var filas = qa('.puesto'), fichas = qa('.ficha'), texto = q('#b-texto'), modo = q('#b-modo'), cuenta = q('.portal__cuenta'), barra = q('.postbar'), chica = matchMedia('(max-width:900px)'), vista = null;
  function llano(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function existe(id) { return fichas.some(function (f) { return f.id === id; }); }

  function muestra(inicio) {
    var h = location.hash.slice(1), id = existe(h) ? h : filas[0].dataset.id, abierta = chica.matches && existe(h), antes = vista; vista = abierta ? id : null;
    fichas.forEach(function (f) { f.classList.toggle('activa', f.id === id); });
    filas.forEach(function (f) { if (f.dataset.id === id && !chica.matches) f.setAttribute('aria-current', 'true'); else f.removeAttribute('aria-current'); });
    d.body.classList.toggle('viendo', abierta); barra.hidden = !abierta; q('[data-postula]', barra).dataset.postula = id;
    if (chica.matches && (abierta || antes)) { scrollTo(0, 0); if (!inicio) { if (abierta) q('h2', d.getElementById(id)).focus({ preventScroll: true }); else filas.filter(function (f) { return f.dataset.id === antes; })[0].focus(); } }
  }
  addEventListener('hashchange', function () { muestra(); }); chica.addEventListener('change', function () { muestra(true); }); muestra(true);

  function filtra() {
    var t = llano(texto.value.trim()), n = 0;
    filas.forEach(function (f) { var ok = (!t || llano(f.dataset.busca).indexOf(t) > -1) && (!modo || !modo.value || f.dataset.modo === modo.value); f.hidden = !ok; if (ok) n++; });
    cuenta.textContent = !n ? 'Sin resultados' : n === 1 ? '1 puesto abierto' : n + ' puestos abiertos'; q('.portal__nada').hidden = n > 0; var nota = q('.portal__nota'); if (nota) nota.hidden = !n;
  }
  texto.addEventListener('input', filtra); if (modo) modo.addEventListener('change', filtra);
  q('[data-limpia]').addEventListener('click', function () { texto.value = ''; if (modo) modo.value = ''; filtra(); texto.focus(); });

  /* «Publicado hace 3 días», calculado con la fecha real del aviso */
  qa('[data-hace]').forEach(function (e) {
    var p = e.dateTime.split('-'), h = new Date(), n = Math.round((new Date(h.getFullYear(), h.getMonth(), h.getDate()) - new Date(p[0], p[1] - 1, p[2])) / 864e5);
    if (n >= 0 && n <= 30) e.textContent = n === 0 ? 'Publicado hoy' : n === 1 ? 'Publicado ayer' : 'Publicado hace ' + n + ' días';
  });

  /* ---------- Preguntas ---------- */
  var FORM = {
    setter: { nombre: 'Setter freelance de ventas', pasos: [
      { t: 'Dos preguntas primero', c: [
        { n: 'comision', t: 'Se gana solo por comisión, sin sueldo fijo. ¿Te interesa?', tipo: 'una', op: ['Sí, me interesa', 'No, busco sueldo fijo'], corta: 'No, busco sueldo fijo', adios: 'Hoy este puesto es solo por comisión. Si abrimos uno con sueldo, lo verás en esta página.' },
        { n: 'experiencia', t: '¿Cuánta experiencia tienes en ventas?', tipo: 'una', op: ['Menos de 1 año', '1 a 2 años', '3 a 5 años', 'Más de 5 años'], corta: 'Menos de 1 año', adios: 'Para esta búsqueda pedimos al menos un año en ventas. Vuelve cuando lo tengas.' }] },
      { t: 'A quién le vendes', c: [
        { n: 'negocios', t: '¿Le has vendido a negocios o empresas?', tipo: 'una', op: ['Sí', 'No, solo a público general'] },
        { n: 'contactos', t: '¿A cuántos negocios que ya te conocen podrías ofrecerles una web esta semana?', tipo: 'una', op: ['Ninguno todavía', '1 a 4', '5 a 10', 'Más de 10'] },
        { n: 'rubros', t: '¿De qué rubros son?', tipo: 'texto', opcional: true, ayuda: 'Por ejemplo: restaurantes, talleres, clínicas. No pongas nombres ni teléfonos.' }] },
      { t: 'Cómo vendes', c: [
        { n: 'venta', t: 'Cuéntanos tu mejor venta', tipo: 'area', ayuda: 'Qué vendiste, a quién, por cuánto y cómo lo lograste.', min: 40 },
        { n: 'web', t: '¿Cuánto sabes de páginas web?', tipo: 'una', op: ['Puedo explicar para qué sirven', 'Lo básico', 'Casi nada'] }] },
      { t: 'Tu tiempo y tu factura', c: [
        { n: 'horas', t: '¿Cuántas horas a la semana le darías?', tipo: 'una', op: ['Menos de 10', '10 a 20', 'Más de 20'] },
        { n: 'factura', t: '¿Puedes emitir factura?', tipo: 'una', op: ['Sí', 'Tengo RUC, pero no facturo', 'No tengo RUC'], ayuda: 'No tenerla no te descarta: puedes habilitarla antes de tu primer pago.' }] },
      { t: 'Tus datos', c: [
        { n: 'nombre', t: 'Nombre y apellido', tipo: 'texto', auto: 'name' },
        { n: 'whatsapp', t: 'WhatsApp', tipo: 'tel', ayuda: '9 dígitos, sin espacios' },
        { n: 'ciudad', t: 'Ciudad o distrito', tipo: 'texto', auto: 'address-level2' },
        { n: 'acepto', tipo: 'acepto', t: 'Soy mayor de 18 años y acepto que Vocera use estos datos solo para evaluar mi postulación y contactarme.' }] }] }
  };

  /* Canal de origen: el enlace de cada publicación lleva ?c=facebook, ?c=linkedin, etc. */
  var canal = (/[?&]c=([\w-]{1,30})/.exec(location.search) || [])[1] || ''; try { canal = canal || sessionStorage.getItem('vocera-canal') || 'web'; sessionStorage.setItem('vocera-canal', canal); } catch (e) { canal = canal || 'web'; }

  /* ---------- Ventana de postulación ---------- */
  var dlg = q('#postula'), cuerpo = q('.postula__cuerpo', dlg), actual, paso, datos, guardado = {};
  function el(t, a, h) { var e = d.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'class') e.className = a[k]; else e.setAttribute(k, a[k]); }); [].concat(h || []).forEach(function (x) { e.append(x); }); return e; }
  function campo(c) {
    var id = 'p-' + c.n, err = el('p', { class: 'campo__error', id: id + '-e', role: 'alert' }), v = datos[c.n], w;
    if (c.tipo === 'acepto') { w = el('div', { class: 'campo acepto', 'data-n': c.n }, el('label', {}, [el('input', { type: 'checkbox', id: id, name: c.n }), el('span', {}, c.t)])); w.append(el('p', { class: 'campo__ayuda' }, ['Los guardamos hasta 12 meses y puedes pedir que los eliminemos. ', el('a', { href: 'privacidad.html#postulantes', target: '_blank', rel: 'noopener' }, 'Política de privacidad')])); if (v) q('input', w).checked = true; w.append(err); return w; }
    if (c.op) {
      w = el('fieldset', { class: 'campo', 'data-n': c.n }, el('legend', {}, c.t)); if (c.ayuda) w.append(el('p', { class: 'campo__ayuda' }, c.ayuda));
      w.append(el('div', { class: 'opciones' }, c.op.map(function (o) { var i = el('input', { type: c.tipo === 'una' ? 'radio' : 'checkbox', name: c.n, value: o }); i.checked = [].concat(v || []).indexOf(o) > -1; return el('label', { class: 'opcion' }, [i, el('span', {}, o)]); })));
      w.append(err); return w;
    }
    var i = el(c.tipo === 'area' ? 'textarea' : 'input', { id: id, name: c.n, maxlength: c.tipo === 'area' ? 900 : 160, 'aria-describedby': id + '-e' + (c.ayuda ? ' ' + id + '-h' : '') });
    if (c.tipo === 'area') i.rows = 4; if (c.tipo === 'tel') { i.type = 'tel'; i.inputMode = 'numeric'; i.autocomplete = 'tel-national'; i.maxLength = 15; } if (c.auto) i.autocomplete = c.auto; i.value = v || '';
    w = el('div', { class: 'campo', 'data-n': c.n }, [el('label', { for: id }, c.t + (c.opcional ? ' (opcional)' : ''))]); if (c.ayuda) w.append(el('p', { class: 'campo__ayuda', id: id + '-h' }, c.ayuda)); w.append(i, err); return w;
  }
  function lee() { FORM[actual].pasos[paso].c.forEach(function (c) { var w = q('[data-n="' + c.n + '"]', cuerpo); if (!w) return; if (c.tipo === 'acepto') datos[c.n] = q('input', w).checked; else if (c.tipo === 'una') { var r = q('input:checked', w); datos[c.n] = r ? r.value : ''; } else if (c.tipo === 'varias') datos[c.n] = qa('input:checked', w).map(function (x) { return x.value; }); else datos[c.n] = q('input,textarea', w).value.trim(); }); }
  function falla(c) {
    var v = datos[c.n];
    if (c.tipo === 'acepto') return v ? '' : 'Marca esta casilla para enviar tu postulación.';
    if (c.op) return v && v.length ? '' : c.tipo === 'una' ? 'Elige una opción.' : 'Elige al menos una opción.';
    if (c.tipo === 'tel') { v = datos[c.n] = v.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, ''); return /^9\d{8}$/.test(v) ? '' : 'Escribe 9 dígitos, empezando con 9.'; }
    if (!v) return c.opcional ? '' : 'Completa este campo.';
    return c.min && v.length < c.min ? 'Cuéntanos un poco más: al menos ' + c.min + ' caracteres.' : '';
  }
  function dibuja(foco) {
    var P = FORM[actual].pasos, p = P[paso], ult = paso === P.length - 1;
    var av = q('.postula__avance', dlg), pb = q('[role=progressbar]', av); av.hidden = false; q('.postula__puesto', dlg).textContent = FORM[actual].nombre;
    q('p', av).textContent = 'Paso ' + (paso + 1) + ' de ' + P.length; pb.setAttribute('aria-valuemax', P.length); pb.setAttribute('aria-valuenow', paso + 1); q('i', pb).style.width = (paso + 1) / P.length * 100 + '%';
    var f = el('form', { novalidate: '' }, [el('h2', { tabindex: '-1', id: 'postula-t' }, p.t)].concat(p.c.map(campo)));
    var pie = el('div', { class: 'postula__pie' }); if (paso) { var a = el('button', { type: 'button', class: 'btn btn--linea' }, 'Atrás'); a.addEventListener('click', function () { lee(); paso--; dibuja(true); }); pie.append(a); }
    pie.append(el('button', { type: 'submit', class: 'btn' }, ult ? 'Enviar postulación' : 'Continuar')); f.append(pie);
    f.addEventListener('change', function (e) { var w = e.target.closest('.campo'); if (w && w.classList.contains('mal')) { lee(); var c = p.c.filter(function (x) { return x.n === w.dataset.n; })[0]; V.error(q('input,textarea', w), falla(c)); } });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); lee(); var malo = null;
      p.c.forEach(function (c) { var w = q('[data-n="' + c.n + '"]', f), m = falla(c); V.error(q('input,textarea', w), m); if (m && !malo) malo = q('input,textarea', w); });
      if (malo) { malo.focus(); return; }
      var no = p.c.filter(function (c) { return c.corta && datos[c.n] === c.corta; })[0]; if (no) return cierre('Esta vez no es para ti.', no.adios + ' No guardamos ningún dato tuyo.');
      if (!ult) { paso++; dibuja(true); return; } envia(q('[type=submit]', f));
    });
    cuerpo.replaceChildren(f); dlg.scrollTop = 0; cuerpo.scrollTop = 0; if (foco) q('h2', f).focus();
  }
  function resumen() {
    var t = 'Hola, Vocera. Postulo a ' + FORM[actual].nombre + '.\n';
    FORM[actual].pasos.forEach(function (p) { p.c.forEach(function (c) { if (c.tipo === 'acepto' || !datos[c.n] || !datos[c.n].length) return; t += '\n*' + c.t.replace(/\*/g, '') + '*\n' + [].concat(datos[c.n]).join(', ') + '\n'; }); }); return t;
  }
  function envia(b) {
    var porWa = V.wa(resumen());
    if (!V.postulaciones) return cierre('Te falta un paso.', 'Envíanos tu postulación por WhatsApp: ya está redactada.', porWa, 'Enviar por WhatsApp');
    var t = b.textContent; b.disabled = true; b.textContent = 'Enviando…'; var env = { tipo: 'ventas', sitio: '', canal: canal }; Object.keys(datos).forEach(function (k) { env[k] = Array.isArray(datos[k]) ? datos[k].join(', ') : datos[k]; });
    V.enviar(V.postulaciones, env).then(function (r) {
      V.evento('SubmitApplication', { content_name: actual }); guardado[actual] = null;
      cierre(r === 'previa' ? 'Vista previa: no se guardó nada.' : 'Recibimos tu postulación.', 'Si encajas, te escribimos por WhatsApp en un máximo de 48 horas. Ve pensando en tu mejor venta: te pediremos un audio de 60 segundos.');
    }, function () { b.disabled = false; b.textContent = t; var e = q('.postula__falla', cuerpo) || el('p', { class: 'postula__falla', role: 'alert' }); e.textContent = 'No se pudo enviar. Lo que escribiste sigue aquí: revisa tu conexión y vuelve a intentarlo.'; b.parentNode.before(e); });
  }
  function cierre(t, p, url, boton) {
    q('.postula__avance', dlg).hidden = true; var c = el('div', { class: 'postula__fin' }, [el('h2', { tabindex: '-1', id: 'postula-t' }, t), el('p', {}, p)]);
    if (url) c.append(el('a', { class: 'btn', href: url, target: '_blank', rel: 'noopener' }, boton)); cuerpo.replaceChildren(c); q('h2', c).focus();
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-postula]'); if (b) { actual = b.dataset.postula; var g = guardado[actual]; datos = g ? g.datos : {}; paso = g ? g.paso : 0; dibuja(); dlg.showModal(); d.body.classList.add('fijo'); q('h2', cuerpo).focus(); }
    if (e.target.closest('.postula__x')) dlg.close();
  });
  dlg.addEventListener('close', function () { if (q('form', cuerpo)) { lee(); guardado[actual] = { datos: datos, paso: paso }; } d.body.classList.remove('fijo'); });
})();
