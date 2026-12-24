/* Portada: medición de Meta con permiso y origen del anuncio hacia la reserva. Usa la misma respuesta guardada que el resto del sitio (sitio.js). */
(function () {
  'use strict';
  var V = window.VOCERA, d = document, av = d.querySelector('.aviso'), dec = null;
  function evento(n, p) { try { if (window.fbq) window.fbq('track', n, p || {}); } catch (e) { /* medición bloqueada */ } }
  function pixel() {
    if (!V.produccion || window.fbq) return;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = d.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; d.head.appendChild(s);
    window.fbq('set', 'autoConfig', false, V.pixel); /* que no lea lo que se escribe en la página */
    window.fbq('init', V.pixel); window.fbq('track', 'PageView');
  }
  function olvida() {
    ['_fbp', '_fbc'].forEach(function (c) { ['', ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (x) { d.cookie = c + '=;path=/;max-age=0' + x; }); });
    if (window.fbq) location.reload();
  }
  try { dec = localStorage.getItem('vocera-medicion'); } catch (e) { /* sin almacenamiento */ }
  if (dec === 'si') pixel(); else if (!dec) av.hidden = false;
  av.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('vocera-medicion', b.value); } catch (x) { /* sin almacenamiento */ } av.hidden = true; if (b.value === 'si') pixel(); else olvida(); });
  d.addEventListener('click', function (e) {
    if (e.target.closest('[data-medicion]')) { av.hidden = false; av.querySelector('button').focus(); return; }
    var a = e.target.closest('a[href*="wa.me/"]'); if (a) evento('Contact', { content_name: 'whatsapp' });
  });

  /* Quien llega desde un anuncio o un VoceLink conserva su origen al pasar a /reservar */
  var q = new URLSearchParams(location.search), llega = ['utm_source', 'ttclid', 'fbclid', 'vl'].some(function (k) { return q.has(k); });
  if (llega) d.querySelectorAll('a[href*="/reservar"]').forEach(function (a) {
    var u = new URL(a.href); if (q.get('utm_medium') !== 'organico') u.searchParams.delete('utm_medium');
    q.forEach(function (v, k) { if (/^(utm_\w+|ttclid|fbclid|vl|k)$/.test(k)) u.searchParams.set(k, v); }); a.href = u;
  });
})();
