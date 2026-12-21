/* VOCERA · común a todas las páginas: menú, cabecera, aviso de medición, formulario de contacto y envíos. */
(function () {
  'use strict';
  var V = window.VOCERA, d = document, q = function (s, r) { return (r || d).querySelector(s); }, qa = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  d.documentElement.classList.add('js');
  V.wa = function (t) { return 'https://wa.me/' + V.whatsapp + '?text=' + encodeURIComponent(t); };
  V.evento = function (n, p) { try { if (window.fbq) window.fbq('track', n, p || {}); } catch (e) { /* medición bloqueada */ } };

  /* Envía a la base de datos. Resuelve 'guardado', 'previa' (fuera de vocera.lat no se guarda nada) o rechaza. */
  V.enviar = function (url, datos) {
    if (!V.produccion) return Promise.resolve('previa');
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 20000);
    return fetch(url, { method: 'POST', redirect: 'follow', body: JSON.stringify(datos), signal: c.signal })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (r) { if (!r || !r.success) throw new Error('rechazado'); return 'guardado'; })
      .finally(function () { clearTimeout(t); });
  };

  /* Canal de origen: el enlace de cada publicación lleva ?c=facebook, ?c=linkedin, etc. */
  V.canal = (/[?&]c=([\w-]{1,30})/.exec(location.search) || [])[1] || ''; try { V.canal = V.canal || sessionStorage.getItem('vocera-canal') || 'web'; sessionStorage.setItem('vocera-canal', V.canal); } catch (e) { V.canal = V.canal || 'web'; }

  /* Menú */
  var cab = q('.cab'), men = q('#menu'), bot = q('.cab__menu');
  function menu(a) { men.classList.toggle('abierto', a); bot.setAttribute('aria-expanded', a); bot.textContent = a ? 'Cerrar' : 'Menú'; d.body.classList.toggle('fijo', a); cab.classList.toggle('con-menu', a); }
  bot.addEventListener('click', function () { menu(!men.classList.contains('abierto')); });
  men.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && men.classList.contains('abierto')) { menu(false); bot.focus(); } });
  addEventListener('resize', function () { if (innerWidth > 980 && men.classList.contains('abierto')) menu(false); });

  /* Cabecera: se esconde al bajar, vuelve al subir y toma el color de lo que tiene debajo */
  var porta = q('.porta'), burb = q('.burbuja'), antes = scrollY, zonas = qa('[data-tema]'), tic = false;
  V.tema = function () {
    tic = false; var y = scrollY, i, r, t = null, z;
    for (i = zonas.length - 1; i >= 0; i--) { z = zonas[i]; r = z.getBoundingClientRect(); if (r.top <= 36 && r.bottom > 36) { t = z.dataset.tema; break; } }
    if (t) cab.dataset.sobre = t;
    cab.classList.toggle('solida', y > 40);
    if (porta) burb.classList.toggle('fuera', y < porta.offsetHeight * .35);
    if (Math.abs(y - antes) > 6) { cab.classList.toggle('oculta', y > antes && y > 400 && !('fija' in cab.dataset) && !men.classList.contains('abierto')); antes = y; }
  };
  addEventListener('scroll', function () { if (!tic) { tic = true; requestAnimationFrame(V.tema); } }, { passive: true }); V.tema();
  cab.addEventListener('focusin', function () { cab.classList.remove('oculta'); });

  /* Enlaces de WhatsApp */
  d.addEventListener('click', function (e) { var a = e.target.closest('a[href*="wa.me/"]'); if (a) V.evento('Contact', { content_name: 'whatsapp' }); });

  /* Aviso de medición: el píxel de Meta solo carga si la persona acepta */
  function pixel() {
    if (!V.produccion || window.fbq) return;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = d.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; d.head.appendChild(s);
    window.fbq('set', 'autoConfig', false, V.pixel); /* que no lea lo que se escribe en los formularios */
    window.fbq('init', V.pixel); window.fbq('track', 'PageView');
  }
  /* Retirar el permiso: borra las cookies de Meta y recarga para que el píxel deje de estar en la página */
  function olvida() {
    ['_fbp', '_fbc'].forEach(function (c) { ['', ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (x) { d.cookie = c + '=;path=/;max-age=0' + x; }); });
    if (window.fbq) location.reload();
  }
  var av = q('.aviso'), dec = null; try { dec = localStorage.getItem('vocera-medicion'); } catch (e) { /* sin almacenamiento */ }
  if (dec === 'si') pixel(); else if (!dec && av) av.hidden = false;
  if (av) av.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('vocera-medicion', b.value); } catch (x) { /* sin almacenamiento */ } av.hidden = true; if (b.value === 'si') pixel(); else olvida(); });
  d.addEventListener('click', function (e) { if (av && e.target.closest('[data-medicion]')) { av.hidden = false; q('button', av).focus(); } });

  /* Validación compartida */
  V.error = function (campo, msg) {
    var c = campo.closest('.campo'), o = q('.campo__error', c); c.classList.toggle('mal', !!msg); if (o) o.textContent = msg || '';
    qa('input,select,textarea', c).forEach(function (i) { if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); });
  };

  /* Formulario de contacto */
  var f = q('#form-contacto'); if (!f) return;
  var val = function (n) { var e = f.elements[n]; return e && e.value ? e.value.trim() : ''; };
  function revisa(n) {
    var e = f.elements[n], m = '';
    if (n === 'marca' && !val(n)) m = 'Escribe el nombre de tu empresa.';
    if (n === 'email') m = !val(n) ? 'Escribe un correo para poder responderte.' : e.validity.typeMismatch ? 'Revisa el correo: debe tener la forma nombre@empresa.com.' : '';
    if (n === 'telefono' && val(n) && !/^(\+?51)?9\d{8}$/.test(val(n).replace(/[\s-]/g, ''))) m = 'Escribe 9 dígitos, empezando con 9.';
    if (n === 'acepto' && !e.checked) m = 'Necesitamos tu autorización para responderte.';
    V.error(e, m); return m ? e : null;
  }
  ['marca', 'email', 'telefono', 'acepto'].forEach(function (n) { f.elements[n].addEventListener('change', function () { revisa(n); }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (f.elements.sitio.value) return;
    var malo = ['marca', 'email', 'telefono', 'acepto'].map(revisa).filter(Boolean)[0]; if (malo) { malo.focus(); return; }
    var b = q('[type=submit]', f), promos = f.elements.promos.checked ? 'Sí' : 'No', extra = [val('telefono') && 'WhatsApp: ' + val('telefono'), val('reunion') && 'Reunión: ' + val('reunion'), 'Autorizó respuesta, política ' + V.politica, 'Promociones: ' + promos].filter(Boolean).join(' | ');
    var txt = 'Hola, Vocera. Quiero conversar sobre mi empresa.\n\nEmpresa: ' + val('marca') + (val('objetivo') ? '\nObjetivo: ' + val('objetivo') : '') + (val('web') ? '\nWeb o redes: ' + val('web') : '') + (val('reunion') ? '\nReunión: ' + val('reunion') : '') + '\nCorreo: ' + val('email') + (val('mensaje') ? '\n\n' + val('mensaje') : '');
    b.disabled = true; b.textContent = 'Enviando…';
    V.enviar(V.api, { tipo: 'consulta', sitio: '', canal: V.canal, marca: val('marca'), email: val('email'), telefono: val('telefono'), web: val('web'), objetivo: val('objetivo'), reunion: val('reunion'), mensaje: '[Promociones: ' + promos + '. Política ' + V.politica + '] ' + val('mensaje'), acepto: true, promos: promos, politica: V.politica })
      .catch(function () { return V.enviar(V.reserva, { formType: 'marca', marca: val('marca'), sector: '', web: val('web'), objetivo: val('objetivo'), publico: '', email: val('email'), mensaje: [extra, val('mensaje')].filter(Boolean).join(' | ') }); })
      .then(function (r) { V.evento('Lead', { content_name: 'contacto' }); fin(r === 'previa' ? 'Vista previa: tus datos no se guardaron. En vocera.lat sí se guardan.' : 'Recibimos tu consulta.', 'Para avanzar más rápido, envíanos el mismo resumen por WhatsApp.'); },
        function () { fin('No pudimos guardar tu consulta.', 'Envíanosla por WhatsApp: ya está redactada.'); });
    function fin(a, c) { var p = q('#fin-contacto'); q('h3', p).textContent = a; q('p', p).textContent = c; q('a', p).href = V.wa(txt); f.hidden = true; p.hidden = false; p.focus(); b.disabled = false; b.textContent = 'Pedir reunión'; }
  });
})();
