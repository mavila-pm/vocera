/* VOCERA · bolsa de trabajo: buscador, detalle y postulación por pasos.
   Las vacantes están en el HTML (salen de fuente/vacantes.json). Aquí solo viven el filtro y las preguntas. */
(function () {
  'use strict';
  var V = window.VOCERA, d = document, q = function (s, r) { return (r || d).querySelector(s); }, qa = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var bolsa = q('.bolsa'); if (!bolsa) return;
  var filas = qa('.vac'), fichas = qa('.ficha'), texto = q('#b-texto'), area = q('#b-area'), cuenta = q('.bolsa__cuenta');
  function llano(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function abre(id, mueve) {
    if (!d.getElementById(id) || !d.getElementById(id).classList.contains('ficha')) return;
    fichas.forEach(function (f) { f.classList.toggle('activa', f.id === id); }); filas.forEach(function (f) { if (f.dataset.id === id) f.setAttribute('aria-current', 'true'); else f.removeAttribute('aria-current'); });
    if (mueve) { var f = d.getElementById(id); if (matchMedia('(max-width:900px)').matches) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); f.focus({ preventScroll: true }); }
  }
  function filtra() {
    var t = llano(texto.value.trim()), n = 0, primera = null;
    filas.forEach(function (f) { var ok = (!t || llano(f.dataset.busca).indexOf(t) > -1) && (!area.value || f.dataset.area === area.value); f.hidden = !ok; if (ok) { if (f.dataset.id !== 'talento') n++; primera = primera || f; } });
    cuenta.textContent = !n ? 'Sin vacantes abiertas con esa búsqueda' : n === 1 ? '1 oportunidad abierta' : n + ' oportunidades abiertas'; q('.bolsa__nada').hidden = !!primera;
    var act = filas.filter(function (f) { return f.getAttribute('aria-current'); })[0]; if (primera && (!act || act.hidden)) abre(primera.dataset.id);
  }
  texto.addEventListener('input', filtra); area.addEventListener('change', filtra);
  filas.forEach(function (f) { f.addEventListener('click', function (e) { e.preventDefault(); abre(f.dataset.id, true); try { history.replaceState(null, '', '#' + f.dataset.id); } catch (x) { /* marco aislado */ } }); });
  function delHash() { abre(location.hash.slice(1) || filas[0].dataset.id); } addEventListener('hashchange', delHash); delHash();

  /* ---------- Preguntas ---------- */
  var SOBRE = [
    { n: 'nombre', t: 'Nombre y apellido', tipo: 'texto', auto: 'name' },
    { n: 'whatsapp', t: 'WhatsApp', tipo: 'tel', ayuda: '9 dígitos, sin espacios' },
    { n: 'ciudad', t: 'Ciudad o distrito', tipo: 'texto', auto: 'address-level2' }
  ];
  var ACEPTO = { n: 'acepto', tipo: 'acepto', t: 'Soy mayor de 18 años y acepto que Vocera use estos datos solo para evaluar mi postulación y contactarme.' };
  var FORM = {
    ventas: { nombre: 'Freelance de ventas', pasos: [
      { t: 'Dos preguntas primero', c: [
        { n: 'comision', t: 'Se gana solo por comisión, sin sueldo fijo. ¿Te interesa?', tipo: 'una', op: ['Sí, me interesa', 'No, busco sueldo fijo'], corta: 'No, busco sueldo fijo', adios: 'Hoy esta oportunidad es solo por comisión. Si abrimos un puesto con sueldo, lo verás en esta página.' },
        { n: 'experiencia', t: '¿Cuánta experiencia tienes en ventas?', tipo: 'una', op: ['Menos de 1 año', '1 a 2 años', '3 a 5 años', 'Más de 5 años'], corta: 'Menos de 1 año', adios: 'Para esta búsqueda pedimos al menos un año en ventas. Vuelve cuando lo tengas: nos interesa la gente que vende.' }] },
      { t: 'Cómo vendes', c: [
        { n: 'negocios', t: '¿Le has vendido a negocios o empresas?', tipo: 'una', op: ['Sí', 'No, solo a público general'] },
        { n: 'contactos', t: '¿A cuántos negocios que ya te conocen podrías ofrecerles una web esta semana?', tipo: 'una', op: ['Ninguno todavía', '1 a 4', '5 a 10', 'Más de 10'] },
        { n: 'rubros', t: '¿De qué rubros son?', tipo: 'texto', opcional: true, ayuda: 'Por ejemplo: restaurantes, talleres, clínicas. No pongas nombres ni teléfonos.' },
        { n: 'venta', t: 'Cuéntanos tu mejor venta', tipo: 'area', ayuda: 'Qué vendiste, a quién, por cuánto y cómo lo lograste.', min: 40 },
        { n: 'web', t: '¿Cuánto sabes de páginas web?', tipo: 'una', op: ['Puedo explicar para qué sirven', 'Lo básico', 'Casi nada'] }] },
      { t: 'Tu tiempo y tus datos', c: [
        { n: 'horas', t: '¿Cuántas horas a la semana le darías?', tipo: 'una', op: ['Menos de 10', '10 a 20', 'Más de 20'] },
        { n: 'factura', t: '¿Puedes emitir factura?', tipo: 'una', op: ['Sí', 'Tengo RUC, pero no facturo', 'No tengo RUC'] }].concat(SOBRE, [ACEPTO]) }] },
    creador: { nombre: 'Creador de contenido', pasos: [
      { t: 'Sobre ti', c: SOBRE },
      { t: 'Tu contenido', c: [
        { n: 'perfil', t: 'Enlace a tu red principal', tipo: 'texto', ayuda: 'TikTok, Instagram o YouTube' },
        { n: 'formato', t: '¿Qué haces mejor?', tipo: 'varias', op: ['Video corto', 'Fotografía', 'Video largo', 'Locución'] },
        { n: 'temas', t: '¿Sobre qué temas creas?', tipo: 'texto' },
        { n: 'venta', t: 'Cuéntanos de una pieza que te haya funcionado', tipo: 'area', ayuda: 'Puedes pegar el enlace.', min: 20 }, ACEPTO] }] },
    talento: { nombre: 'Banco de talento', pasos: [
      { t: 'Sobre ti', c: SOBRE },
      { t: 'Qué sabes hacer', c: [
        { n: 'area', t: 'Área', tipo: 'una', op: ['Ventas', 'Diseño', 'Contenido y redes', 'Desarrollo web', 'Trade marketing'] },
        { n: 'venta', t: 'Cuéntanos un trabajo del que estés orgulloso', tipo: 'area', ayuda: 'Qué hiciste y qué resultado tuvo.', min: 30 },
        { n: 'perfil', t: 'Portafolio o LinkedIn', tipo: 'texto', opcional: true }, ACEPTO] }] }
  };

  /* Canal de origen: el enlace de cada publicación lleva ?c=facebook, ?c=linkedin, etc. */
  var canal = (/[?&]c=([\w-]{1,30})/.exec(location.search) || [])[1] || ''; try { canal = canal || sessionStorage.getItem('vocera-canal') || 'web'; sessionStorage.setItem('vocera-canal', canal); } catch (e) { canal = canal || 'web'; }

  /* ---------- Ventana de postulación ---------- */
  var dlg = q('#postula'), cuerpo = q('.postula__cuerpo', dlg), actual, paso, datos, guardado = {};
  function el(t, a, h) { var e = d.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'class') e.className = a[k]; else e.setAttribute(k, a[k]); }); [].concat(h || []).forEach(function (x) { e.append(x); }); return e; }
  function campo(c) {
    var id = 'p-' + c.n, err = el('p', { class: 'campo__error', id: id + '-e', role: 'alert' }), v = datos[c.n], w;
    if (c.tipo === 'acepto') { w = el('div', { class: 'campo acepto', 'data-n': c.n }, el('label', {}, [el('input', { type: 'checkbox', id: id, name: c.n }), el('span', {}, c.t)])); if (v) q('input', w).checked = true; w.append(err); return w; }
    if (c.op) {
      w = el('fieldset', { class: 'campo', 'data-n': c.n }, el('legend', {}, c.t)); if (c.tipo === 'varias') w.append(el('p', { class: 'campo__ayuda' }, 'Puedes elegir varias.'));
      w.append(el('div', { class: 'opciones' }, c.op.map(function (o) { var i = el('input', { type: c.tipo === 'una' ? 'radio' : 'checkbox', name: c.n, value: o }); i.checked = [].concat(v || []).indexOf(o) > -1; return el('label', { class: 'opcion' }, [i, el('span', {}, o)]); })));
      if (c.solo) w.addEventListener('change', function (e) { if (!e.target.checked) return; qa('input', w).forEach(function (i) { if ((e.target.value === c.solo) !== (i.value === c.solo)) i.checked = false; }); });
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
    q('.postula__puesto', dlg).textContent = FORM[actual].nombre; q('.postula__avance', dlg).hidden = false;
    q('.postula__avance', dlg).replaceChildren.apply(q('.postula__avance', dlg), P.map(function (_, i) { return el('i', { class: i <= paso ? 'ya' : '' }); }));
    var f = el('form', { novalidate: '' }, [el('p', { class: 'postula__paso' }, 'Paso ' + (paso + 1) + ' de ' + P.length), el('h2', { tabindex: '-1', id: 'postula-t' }, p.t)].concat(p.c.map(campo)));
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
    var porWa = V.wa(resumen()), ventas = actual === 'ventas';
    if (!V.postulaciones) return cierre('Te falta un paso.', 'Envíanos tu postulación por WhatsApp: ya está redactada.', porWa, 'Enviar por WhatsApp');
    var t = b.textContent; b.disabled = true; b.textContent = 'Enviando…'; var env = { tipo: actual, sitio: '', canal: canal }; Object.keys(datos).forEach(function (k) { env[k] = Array.isArray(datos[k]) ? datos[k].join(', ') : datos[k]; });
    V.enviar(V.postulaciones, env).then(function (r) {
      V.evento('SubmitApplication', { content_name: actual }); guardado[actual] = null;
      cierre(r === 'previa' ? 'Vista previa: no se guardó nada.' : 'Recibimos tu postulación.', ventas ? 'Si encajas, te escribimos por WhatsApp en un máximo de 48 horas. Ve pensando en tu mejor venta: te la vamos a preguntar.' : 'Si hay un proyecto para ti, te escribimos por WhatsApp.');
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
