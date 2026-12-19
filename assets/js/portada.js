/* VOCERA · portada: los cuatro servicios cambian la formación de las barras. El scroll no se toca. */
(function () {
  'use strict';
  var s = document.querySelector('.porta'); if (!s) return;
  var bot = [].slice.call(s.querySelectorAll('.serv button')), dice = [].slice.call(s.querySelectorAll('.dice > div')), lienzo = s.querySelector('canvas'), img = s.querySelector('.porta__fija');
  var menos = matchMedia('(prefers-reduced-motion:reduce)').matches, fino = matchMedia('(hover:hover) and (pointer:fine)').matches, E = null, activo = -1, espera;
  function porSoftware() { try { var g = document.createElement('canvas').getContext('webgl'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return !g || /swiftshader|llvmpipe|software/i.test(x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''); } catch (e) { return true; } }
  if (!menos && (/[?&]3d=1/.test(location.search) || !porSoftware())) E = window.VoceraEscena(lienzo);

  function elige(i) {
    if (i === activo) return; activo = i;
    bot.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); }); dice.forEach(function (d, j) { d.hidden = j !== i + 1; });
    var f = i < 0 ? 'onda' : bot[i].dataset.forma; s.dataset.forma = f;
    if (E) { E.ve(f); despierta(); } else img.src = 'assets/img/senal-' + f + '.webp';
  }
  bot.forEach(function (b, i) {
    b.addEventListener('click', function () { clearTimeout(espera); elige(fino ? i : i === activo ? -1 : i); });
    if (fino) { b.addEventListener('pointerenter', function () { clearTimeout(espera); espera = setTimeout(function () { elige(i); }, 90); }); b.addEventListener('pointerleave', function () { clearTimeout(espera); }); }
  });

  /* Modo presentación: las flechas recorren los servicios y luego las secciones */
  document.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    var d = e.key === 'ArrowRight' ? 1 : -1, y = scrollY, p;
    if (y < 40 && activo + d >= -1 && activo + d < bot.length) { e.preventDefault(); elige(activo + d); return; }
    p = [0].concat([].map.call(document.querySelectorAll('main > section:not(.porta)'), function (x) { return Math.round(x.getBoundingClientRect().top + y); }));
    p = d > 0 ? p.filter(function (v) { return v > y + 12; })[0] : p.filter(function (v) { return v < y - 12; }).pop();
    if (p !== undefined) { e.preventDefault(); scrollTo({ top: p, behavior: menos ? 'auto' : 'smooth' }); }
  });
  if (!E) return;

  document.documentElement.classList.add('viva');
  var mx = 0, my = 0, rx = 0, ry = 0, t0 = performance.now(), prev = t0, dens = Math.min(devicePixelRatio || 1, 1.75), cerca = true, anda = false, lentos = 0, w = 0, h = 0;
  function talla() { var a = s.clientWidth, b = s.clientHeight; if (a === w && Math.abs(b - h) < 90 && w) return; w = a; h = b; lienzo.style.height = b + 'px'; E.talla(a, b, dens); }
  function cuadro(n) {
    if (!cerca || document.hidden) { anda = false; return; }
    var dt = n - prev; prev = n; rx += (mx - rx) * .06; ry += (my - ry) * .06;
    var sigue = E.pinta(Math.min(dt, 60), (n - t0) / 1000, rx, ry, (n - t0) / 1100);
    if (dt > 34 && dt < 250) lentos++; else if (lentos > 0) lentos -= .25; if (lentos > 40 && dens > .8) { dens *= .8; lentos = 0; w = 0; talla(); }
    if (sigue || Math.abs(mx - rx) + Math.abs(my - ry) > .002) requestAnimationFrame(cuadro); else anda = false;
  }
  function despierta() { if (anda || !cerca || document.hidden) return; anda = true; prev = performance.now(); requestAnimationFrame(cuadro); }
  talla(); despierta();
  addEventListener('resize', function () { talla(); despierta(); });
  if (fino) s.addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; despierta(); }, { passive: true });
  new IntersectionObserver(function (e) { cerca = e[0].isIntersecting; despierta(); }).observe(s);
  document.addEventListener('visibilitychange', despierta);
  lienzo.addEventListener('webglcontextlost', function (e) { e.preventDefault(); cerca = false; document.documentElement.classList.remove('viva'); E = null; img.src = 'assets/img/senal-' + (s.dataset.forma || 'onda') + '.webp'; });
  window.ESCENA = { elige: elige, foto: function (f, a, b) { cerca = false; E.talla(a, b, 1); E.ve(f); E.pinta(5000, .4, 0, 0, 1); return lienzo.toDataURL('image/png'); } };
})();
