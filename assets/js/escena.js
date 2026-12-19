/* VOCERA · «La señal»
   48 barras, las del logotipo, que cambian de formación: onda, web, video, góndola y ventas.
   WebGL directo, sin librerías. Cambian cuando la persona elige un servicio; nunca dependen del scroll.
   Si el equipo no puede con 3D o el visitante pidió menos movimiento, no se enciende y la página
   muestra las imágenes fijas de assets/img/senal-*.webp. */
(function () {
  'use strict';
  var N = 48, INC = Math.tan(19.8 * Math.PI / 180);
  var C = { senal: '1F4BD8', cielo: '86A1F7', cielo2: 'B9C8FB', tinta: '12161C', tinta2: '2A3342', papel: 'ECEEF0', blanco: 'FFFFFF', gris: 'C9D0DA', noche: '16389F' };
  function rgb(h) { var n = parseInt(h, 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }

  /* Cada formación devuelve 48 piezas: [x, y, z, ancho, alto, fondo, inclinación, color] */
  function completa(p) { while (p.length < N) { p.push([0, 0, 0, .01, .01, .01, 0, C.senal]); } return p.slice(0, N); }

  function onda(asp, t, vert) {
    var W = 10 * asp, paso = Math.max(vert ? .24 : .31, W * 1.08 / N), eje = vert ? 26 : 37, p = [], i, u, a, h, c;
    for (i = 0; i < N; i++) {
      u = i - eje; a = Math.abs(u) / (u < 0 ? eje : N - eje);
      h = .5 + 2.7 * Math.pow(1 - a, 1.25) * (.6 + .4 * Math.sin(u * .62 + t * 1.5)) + .6 * Math.abs(Math.sin(u * .21 - t * .7)) * (1 - a * .5);
      c = a < .3 ? C.cielo2 : C.cielo;
      if (i === eje || i === eje + 1) { h = (vert ? 4 : 6.5) + .14 * Math.sin(t * 1.5); c = C.blanco; }
      p.push([(i - (N - 1) / 2) * paso, i === eje || i === eje + 1 ? (vert ? .3 : 1.15) : 0, .2, paso * .56, h, .62, INC, c]);
      if (i === eje || i === eje + 1) p[i][0] += p[i][1] * INC;
    }
    return p;
  }
  function web() {
    var p = [[0, 0, 0, 9.6, 6.2, .22, 0, C.blanco], [0, 2.82, .16, 9.6, .56, .16, 0, C.tinta]], i, j;
    for (i = 0; i < 3; i++) p.push([-4.4 + i * .3, 2.82, .3, .14, .14, .1, 0, C.cielo]);
    p.push([3.9, 2.82, .3, 1.2, .24, .1, 0, C.cielo]);
    p.push([-2.65, 1.75, .24, 3.5, .42, .24, 0, C.tinta], [-3.05, 1.15, .24, 2.7, .42, .24, 0, C.tinta]);
    p.push([-2.75, .55, .2, 3.3, .13, .1, 0, C.gris], [-2.95, .28, .2, 2.9, .13, .1, 0, C.gris]);
    p.push([-3.5, -.35, .42, 1.8, .56, .5, 0, C.senal]);
    p.push([2.15, .85, .3, 4.3, 2.95, .4, 0, C.senal]);
    for (i = 0; i < 17; i++) { j = Math.abs(i - 8); p.push([2.15 + (i - 8) * .21, .85, .62, .1, i === 8 || i === 7 ? 2 : .3 + (8 - j) * .13 * (1 + .5 * Math.sin(i * 2)), .22, INC, i === 8 || i === 7 ? C.blanco : C.cielo]); }
    for (i = 0; i < 3; i++) { p.push([-3.05 + i * 3.05, -2, .26, 2.8, 1.45, .28, 0, i === 1 ? C.cielo2 : C.papel]); p.push([-3.5 + i * 3.05, -1.65, .46, 1.5, .2, .12, 0, C.tinta2]); p.push([-3.3 + i * 3.05, -2.1, .44, 1.9, .1, .1, 0, C.gris]); }
    p.push([5.2, -1.35, 1.1, 2.6, .95, .35, 0, C.tinta], [4.85, -1.2, 1.34, 1.5, .13, .1, 0, C.blanco], [4.65, -1.5, 1.34, 1.1, .13, .1, 0, C.cielo]);
    return completa(p);
  }
  function video() {
    var p = [], i, j, k;
    [[-3.5, -.35, -1.2, C.tinta, 2.5, 4.5], [0, 0, 0, C.blanco, 3.3, 6.1], [3.5, -.35, -1.2, C.tinta, 2.5, 4.5]].forEach(function (f, n) {
      p.push([f[0], f[1], f[2], f[4], f[5], .3, 0, f[3]]);
      if (n !== 1) {
        p.push([f[0], f[1] + .55, f[2] + .24, 1.5, 1.9, .16, 0, C.cielo]);
        p.push([f[0] - .3, f[1] - 1.1, f[2] + .24, 1.3, .16, .1, 0, C.papel], [f[0] - .45, f[1] - 1.45, f[2] + .24, 1, .12, .1, 0, C.gris]);
      }
    });
    p.push([-.42, .85, .45, .5, 1.75, .45, INC, C.senal], [.42, .85, .45, .5, 1.75, .45, INC, C.senal]);
    for (i = 0; i < 19; i++) { j = Math.abs(i - 9); p.push([(i - 9) * .14, -1.2, .35, .075, .16 + (9 - j) * .07 * (1.2 + Math.sin(i * 1.9)), .2, INC, i < 9 ? C.senal : C.cielo]); }
    p.push([-.45, -2.1, .3, 1.8, .2, .12, 0, C.tinta], [-.7, -2.45, .3, 1.3, .14, .1, 0, C.gris]);
    for (k = 0; k < 4; k++) p.push([1.95, .6 - k * .75, .5, .42, .42, .3, 0, k ? C.cielo : C.blanco]);
    return completa(p);
  }
  function gondola() {
    var p = [[-4.5, -.3, -.3, .26, 6.2, 1.5, 0, C.tinta], [4.5, -.3, -.3, .26, 6.2, 1.5, 0, C.tinta]], f, i, y, d, h;
    for (f = 0; f < 4; f++) p.push([0, 1.35 - f * 1.5, 0, 8.9, .17, 1.7, 0, C.tinta2]);
    p.push([0, 2.95, .15, 9.3, 1.05, .5, 0, C.blanco], [-.2, 2.95, .5, .2, .6, .2, INC, C.senal], [.2, 2.95, .5, .2, .6, .2, INC, C.senal]);
    for (f = 0; f < 3; f++) for (i = 0; i < 9; i++) {
      y = -.15 - f * 1.5 + .085; d = f === 1 && i > 2 && i < 6; h = d ? 1.18 : .62 + .3 * Math.abs(Math.sin(i * 2.3 + f * 1.7));
      p.push([(i - 4) * .94, y + h / 2, d ? .55 : .3, d ? .72 : .58, h, .55, 0, d ? C.blanco : [C.cielo, C.cielo2, C.cielo][(i + f) % 3]]);
    }
    for (i = 0; i < 9; i++) p.push([(i - 4) * .94, -1.65, .9, .5, .2, .06, 0, C.blanco]);
    return completa(p);
  }
  function venta() {
    var p = [], i, s, h, a, c;
    for (i = 0; i < 12; i++) { h = .7 + Math.pow(i / 11, 1.55) * 5.3; for (s = 0; s < 4; s++) {
      a = h / 4; c = i > 9 ? C.blanco : [C.cielo, C.cielo, C.cielo2, C.cielo2][s];
      var y = -3 + a * (s + .5); p.push([(i - 5.5) * .86 + y * INC, y, 0, .52, a * .94, .75, INC, c]);
    } }
    return p;
  }
  var FORMA = { onda: onda, web: web, video: video, gondola: gondola, venta: venta };

  /* Encuadre de cada formación: [x, y, escala, giroX, giroY] en horizontal y en vertical.
     x e y son fracciones de la pantalla medidas desde el centro. */
  var VISTA = {
    onda:    { h: [0, -.2, 1, 0, 0], v: [0, -.17, 1, 0, 0] },
    web:     { h: [.225, -.135, .7, .1, -.36], v: [0, -.15, .37, .1, -.32] },
    video:   { h: [.235, -.135, .7, .05, -.32], v: [0, -.15, .4, .05, -.3] },
    gondola: { h: [.23, -.13, .61, .15, -.36], v: [0, -.15, .36, .14, -.32] },
    venta:   { h: [.2, -.1, .72, .08, -.3], v: [-.02, -.15, .37, .06, -.24] }
  };
  function mezcla(a, b, t) { return a + (b - a) * t; }
  function suave(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * t * (t * (t * 6 - 15) + 10); }

  var VS = 'attribute vec3 p;attribute vec3 n;attribute vec3 o;attribute vec3 s;attribute float k;attribute vec3 c;' +
    'uniform mat4 M;uniform mat4 P;varying vec3 v;void main(){vec3 q=p*s;q.x+=q.y*k;vec4 w=M*vec4(q+o,1.);gl_Position=P*w;' +
    'vec3 m=normalize(mat3(M)*n);float l=n.z>.5?1.:n.y>.5?1.14:n.y<-.5?.5:n.x<-.5?.8:.64;l*=.94+.06*m.z;' +
    'v=l>1.?mix(c,vec3(1.),(l-1.)*2.2):c*l;}';
  var FS = 'precision mediump float;varying vec3 v;uniform float A;void main(){gl_FragColor=vec4(v*A,A);}';

  function Escena(lienzo) {
    var op = { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' };
    var gl = lienzo.getContext('webgl', op); if (!gl) return null;
    var ext = gl.getExtension('ANGLE_instanced_arrays'); if (!ext) return null;
    function sh(tp, src) { var x = gl.createShader(tp); gl.shaderSource(x, src); gl.compileShader(x); return x; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var v = [], caras = [[0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0]];
    caras.forEach(function (f) {
      var a = [f[1], f[2], f[0]], b = [f[1] * a[2] - f[2] * a[1], f[2] * a[0] - f[0] * a[2], f[0] * a[1] - f[1] * a[0]];
      [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        for (var i = 0; i < 3; i++) v.push((f[i] + a[i] * q[0] + b[i] * q[1]) / 2); v.push(f[0], f[1], f[2]);
      });
    });
    function at(n, t, st, of, d) { var l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, t, gl.FLOAT, false, st, of); ext.vertexAttribDivisorANGLE(l, d); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); at('p', 3, 24, 0, 0); at('n', 3, 24, 12, 0);
    var datos = new Float32Array(N * 10); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, datos, gl.DYNAMIC_DRAW);
    at('o', 3, 40, 0, 1); at('s', 3, 40, 12, 1); at('k', 1, 40, 24, 1); at('c', 3, 40, 28, 1);
    var uM = gl.getUniformLocation(pr, 'M'), uP = gl.getUniformLocation(pr, 'P'), uA = gl.getUniformLocation(pr, 'A');
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    var asp = 1, vert = false, fijas = {}, D = 22, col = {};
    Object.keys(C).forEach(function (k) { col[C[k]] = rgb(C[k]); });
    function talla(w, h, d) {
      lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); gl.viewport(0, 0, lienzo.width, lienzo.height);
      asp = w / h; vert = asp < .9 || w <= 760;
      var f = D / 5, nr = 1, fr = 80; gl.uniformMatrix4fv(uP, false, [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0]);
    }
    function forma(n, t) { if (n === 'onda') return onda(asp, t, vert); return fijas[n] || (fijas[n] = FORMA[n]()); }
    /* Cambia de formación desde donde estén las barras, aunque el cambio anterior no haya terminado */
    var actual = 'onda', desde = null, gd = null, g = [], k0 = 1;
    function ve(n) { desde = new Float32Array(datos); gd = g.slice(); actual = n; k0 = 0; }
    function pinta(dt, t, mx, my, intro) {
      var b = forma(actual, t), i, j, u, B, cb, al, k, vv = VISTA[actual][vert ? 'v' : 'h'], q;
      if (k0 < 1) k0 = Math.min(1, k0 + dt / 950);
      for (i = 0; i < N; i++) {
        B = b[i]; k = i * 10; cb = col[B[7]]; u = k0 < 1 ? suave(k0 * 1.5 - (i / N) * .5) : 1; al = Math.sin(u * Math.PI);
        for (j = 0; j < 7; j++) datos[k + j] = u < 1 ? mezcla(desde[k + j], B[j], u) : B[j];
        for (j = 0; j < 3; j++) datos[k + 7 + j] = u < 1 ? mezcla(desde[k + 7 + j], cb[j], u) : cb[j];
        if (u < 1) { datos[k + 1] += al * .4 * Math.sin(i * 2.4); datos[k + 2] += al * (1 + (i % 5) * .4); }
        if (intro < 1) datos[k + 4] *= suave(intro * 1.8 - i / N * .8);
      }
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, datos); q = suave(k0);
      var enc = actual === 'onda' ? 1 : vert ? Math.min(1, asp / .5) : Math.min(1, asp / 1.6);
      for (j = 0; j < 5; j++) g[j] = k0 < 1 && gd.length ? mezcla(gd[j], vv[j] * (j === 2 ? enc : 1), q) : vv[j] * (j === 2 ? enc : 1);
      var s = g[2], m = actual === 'onda' ? .35 : 1, rx = g[3] + my * .05 * m, ry = g[4] + mx * .1 * m, cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      gl.uniformMatrix4fv(uM, false, [cy * s, sx * sy * s, -cx * sy * s, 0, 0, cx * s, sx * s, 0, sy * s, -sx * cy * s, cx * cy * s, 0, g[0] * 10 * asp, g[1] * 10, -D, 1]);
      gl.uniform1f(uA, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 36, N);
      return k0 < 1 || actual === 'onda';
    }
    return { talla: talla, pinta: pinta, ve: ve, gl: gl };
  }
  window.VoceraEscena = Escena;
})();
