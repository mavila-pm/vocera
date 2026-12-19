/* VOCERA · recorrido de la portada. El scroll mueve T; T decide formación, fondo y texto. */
(function () {
  'use strict';
  var s = document.querySelector('.senal'); if (!s) return;
  var caps = [].slice.call(s.querySelectorAll('.cap')), n = caps.length, lienzo = s.querySelector('canvas'), marco = s.querySelector('.senal__marco');
  var forzar = /[?&]3d=1/.test(location.search) || window.FORZAR_3D, menos = matchMedia('(prefers-reduced-motion:reduce)').matches, bajo = innerHeight < 460;
  function rgb(h) { var x = parseInt(h.slice(1), 16); return [x >> 16, x >> 8 & 255, x & 255]; }
  var fondos = caps.map(function (c) { return rgb(c.dataset.fondo); }), E = null;
  function porSoftware() { try { var g = document.createElement('canvas').getContext('webgl'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return !g || /swiftshader|llvmpipe|software/i.test(x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''); } catch (e) { return true; } }
  if (!menos && !bajo && (forzar || !porSoftware())) E = window.VoceraEscena(lienzo, caps.map(function (c) { return c.dataset.forma; }));

  /* Con las flechas se avanza por capítulos: modo presentación para las llamadas */
  function paradas() {
    var b = s.getBoundingClientRect().top + scrollY, p = E ? caps.map(function (_, i) { return b + i / (n - 1) * (s.offsetHeight - innerHeight); }) : caps.map(function (c) { return c.getBoundingClientRect().top + scrollY; });
    return p.concat([].map.call(document.querySelectorAll('main > section:not(.senal), .pie'), function (x) { return x.getBoundingClientRect().top + scrollY; }));
  }
  document.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) return;
    var p = paradas(), y = scrollY, d = e.key === 'ArrowRight' ? p.filter(function (v) { return v > y + 12; })[0] : p.filter(function (v) { return v < y - 12; }).pop();
    if (d !== undefined) { e.preventDefault(); scrollTo({ top: d, behavior: menos ? 'auto' : 'smooth' }); }
  });
  if (!E) return;

  document.documentElement.classList.add('viva');
  s.style.setProperty('--n', n);
  var T = 0, meta = 0, mx = 0, my = 0, rx = 0, ry = 0, t0 = performance.now(), dens = Math.min(devicePixelRatio || 1, 1.75), ve = true, activo = -1, lentos = 0, prev = t0, ultimo = '';
  function talla() { E.talla(marco.clientWidth, marco.clientHeight, dens); }
  function lee() { var r = s.getBoundingClientRect(); meta = Math.max(0, Math.min(n - 1, -r.top / Math.max(1, s.offsetHeight - innerHeight) * (n - 1))); }
  function textos() {
    var i, a, k, act = Math.round(T);
    for (i = 0; i < n; i++) { a = Math.max(0, Math.min(1, (.46 - Math.abs(T - i)) / .14)); k = caps[i]; if (k._a !== a) { k._a = a; k.style.opacity = a; k.style.transform = 'translate3d(0,' + ((i - T) * 70).toFixed(1) + 'px,0)'; k.style.visibility = a > 0 ? 'visible' : 'hidden'; } }
    if (act !== activo) { activo = act; s.dataset.tema = caps[act].dataset.tema; window.VOCERA.tema(); }
    var i0 = Math.min(n - 2, Math.floor(T)), f = Math.max(0, Math.min(1, (T - i0 - .36) / .28)), A = fondos[i0], B = fondos[i0 + 1], c = 'rgb(' + [0, 1, 2].map(function (j) { return Math.round(A[j] + (B[j] - A[j]) * f); }).join(',') + ')';
    if (c !== ultimo) { ultimo = c; marco.style.backgroundColor = c; }
  }
  function cuadro(ahora) {
    if (!ve) return; var dt = ahora - prev; prev = ahora;
    T += (meta - T) * Math.min(1, dt / 110); if (Math.abs(meta - T) < .0005) T = meta;
    rx += (mx - rx) * .05; ry += (my - ry) * .05; textos(); E.pinta(T, (ahora - t0) / 1000, rx, ry, (ahora - t0) / 1500);
    /* Si el equipo se ahoga, baja la nitidez; nunca la fluidez */
    if (dt > 34 && dt < 250) lentos++; else if (lentos > 0) lentos -= .25; if (lentos > 40 && dens > .8) { dens *= .8; lentos = 0; talla(); }
    requestAnimationFrame(cuadro);
  }
  talla(); lee(); T = meta;
  addEventListener('scroll', lee, { passive: true }); addEventListener('resize', function () { talla(); lee(); });
  if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  function prende(x) { if (x === ve) return; ve = x; if (x) { prev = performance.now(); requestAnimationFrame(cuadro); } }
  var cerca = true; new IntersectionObserver(function (e) { cerca = e[0].isIntersecting; prende(cerca && !document.hidden); }).observe(s);
  document.addEventListener('visibilitychange', function () { prende(cerca && !document.hidden); });
  lienzo.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ve = false; document.documentElement.classList.remove('viva'); caps.forEach(function (c) { c.removeAttribute('style'); }); });
  window.ESCENA = { n: n, E: E, ir: function (t) { T = meta = t; }, foto: function (i, w, h) { ve = false; E.talla(w, h, 1); E.pinta(i, .4, 0, 0, 1); return lienzo.toDataURL('image/png'); } };
  requestAnimationFrame(cuadro);
})();
