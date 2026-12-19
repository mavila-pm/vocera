<?php
/* Panel privado de Vocera. Sin JavaScript. */
declare(strict_types=1);
require dirname(__DIR__) . '/app.php';
$https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
if (!$https && !getenv('VOCERA_PRIVADO')) { header('Location: https://' . preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? '') . '/', true, 301); exit; }
header("Content-Security-Policy: default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self' data:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
header('X-Frame-Options: DENY'); header('X-Content-Type-Options: nosniff'); header('Referrer-Policy: no-referrer'); header('X-Robots-Tag: noindex, nofollow'); header('Cache-Control: no-store');
if ($https) header('Strict-Transport-Security: max-age=31536000');
$ses = privado() . '/sesiones'; if (!is_dir($ses)) mkdir($ses, 0700);
session_save_path($ses); ini_set('session.gc_maxlifetime', '43200'); ini_set('session.use_strict_mode', '1');
session_name('vocera'); session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Lax']); session_start();
$_SESSION['csrf'] ??= bin2hex(random_bytes(16));
$post = $_SERVER['REQUEST_METHOD'] === 'POST'; $ac = limpia($_POST['ac'] ?? '', 20);
if ($post && !hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) { http_response_code(400); exit('La sesión venció. Vuelve a cargar la página.'); }
function ve(string $u): never { header('Location: ' . $u, true, 303); exit; }
function oculto(string $ac, array $m = []): string { $t = '<input type="hidden" name="csrf" value="' . h($_SESSION['csrf']) . '"><input type="hidden" name="ac" value="' . $ac . '">'; foreach ($m as $k => $v) $t .= '<input type="hidden" name="' . $k . '" value="' . h($v) . '">'; return $t; }
function marco(string $t, string $c, bool $solo = false): never {
  echo '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . h($t) . ' | Vocera</title><link rel="stylesheet" href="panel.css?v=1"></head><body' . ($solo ? ' class="solo"' : '') . '>' . $c . '</body></html>'; exit;
}
function fecha(string $f): string { static $m = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']; $t = strtotime($f); return date('j', $t) . ' ' . $m[(int)date('n', $t) - 1] . (date('Y', $t) === date('Y') ? '' : ' ' . date('Y', $t)) . ', ' . date('H:i', $t); }
$aviso = $_SESSION['aviso'] ?? ''; unset($_SESSION['aviso']);
$yo = isset($_SESSION['u']) ? pide('SELECT id,nombre,correo FROM usuarios WHERE id=?', [$_SESSION['u']])->fetch() : false;

/* Crear acceso con un enlace de un solo uso */
if (isset($_GET['acceso'])) {
  $hash = hash('sha256', (string)$_GET['acceso']); $k = huella('acceso'); $err = '';
  $vale = !agotado($k, 15, 3600) && pide('SELECT 1 FROM invitaciones WHERE hash=? AND vence>?', [$hash, time()])->fetchColumn();
  if (!$vale) { anota($k); http_response_code(404); marco('Enlace vencido', '<main class="caja"><h1>Este enlace ya no sirve</h1><p>Se usa una sola vez y vence. Pide uno nuevo a quien administra el panel.</p><a href="./">Ir al panel</a></main>', true); }
  if ($post && $ac === 'acceso') {
    $n = limpia($_POST['nombre'] ?? '', 80); $c = mb_strtolower(limpia($_POST['correo'] ?? '', 160)); $p = (string)($_POST['clave'] ?? '');
    if ($n === '' || !filter_var($c, FILTER_VALIDATE_EMAIL)) $err = 'Escribe tu nombre y un correo válido.';
    elseif (strlen($p) < 10 || strlen($p) > 72) $err = 'La contraseña debe tener entre 10 y 72 caracteres.';
    elseif ($p !== (string)($_POST['clave2'] ?? '')) $err = 'Las dos contraseñas no coinciden.';
    elseif (pide('SELECT 1 FROM usuarios WHERE correo=?', [$c])->fetchColumn()) $err = 'Ese correo ya tiene acceso.';
    else {
      if (pide('DELETE FROM invitaciones WHERE hash=?', [$hash])->rowCount() !== 1) ve('./');
      pide('INSERT INTO usuarios(correo,nombre,clave,creado) VALUES(?,?,?,?)', [$c, $n, password_hash($p, PASSWORD_DEFAULT), ahora()]);
      @unlink(privado() . '/codigo-inicial.txt'); $id = (int)bd()->lastInsertId(); session_regenerate_id(true); $_SESSION['u'] = $id; ve('./');
    }
  }
  marco('Crear acceso', '<main class="caja"><p class="marca">VOCERA</p><h1>Crea tu acceso</h1>' . ($err ? '<p class="mal" role="alert">' . h($err) . '</p>' : '') . '<form method="post">' . oculto('acceso') . '<label>Nombre<input name="nombre" required autocomplete="name" value="' . h($_POST['nombre'] ?? '') . '"></label><label>Correo<input type="email" name="correo" required autocomplete="username" value="' . h($_POST['correo'] ?? '') . '"></label><label>Contraseña<input type="password" name="clave" required minlength="10" maxlength="72" autocomplete="new-password"><small>Mínimo 10 caracteres. Que no sea la de otra cuenta.</small></label><label>Repite la contraseña<input type="password" name="clave2" required autocomplete="new-password"></label><button>Crear acceso</button></form></main>', true);
}
if (!$yo) {
  $err = '';
  if ($post && $ac === 'entra') {
    $c = mb_strtolower(limpia($_POST['correo'] ?? '', 160)); $k = huella('entra'); $k2 = 'cuenta:' . hash('sha256', $c);
    if (agotado($k, 8, 900) || agotado($k2, 20, 900)) $err = 'Demasiados intentos. Espera 15 minutos.';
    else {
      $u = pide('SELECT id,clave FROM usuarios WHERE correo=?', [$c])->fetch();
      if (password_verify((string)($_POST['clave'] ?? ''), $u['clave'] ?? '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG') && $u) { session_regenerate_id(true); $_SESSION['u'] = (int)$u['id']; ve('./'); }
      anota($k); anota($k2); $err = 'El correo o la contraseña no coinciden.';
    }
  }
  marco('Entrar', '<main class="caja"><p class="marca">VOCERA</p><h1>Panel de datos</h1>' . ($err ? '<p class="mal" role="alert">' . h($err) . '</p>' : '') . '<form method="post">' . oculto('entra') . '<label>Correo<input type="email" name="correo" required autocomplete="username"></label><label>Contraseña<input type="password" name="clave" required autocomplete="current-password"></label><button>Entrar</button></form></main>', true);
}

/* Acciones */
if ($post) {
  $id = (int)($_POST['id'] ?? 0);
  if ($ac === 'sale') { $_SESSION = []; session_destroy(); ve('./'); }
  if ($ac === 'invita') { $_SESSION['enlace'] = 'https://' . preg_replace('/[^a-z0-9.:\-]/i', '', $_SERVER['HTTP_HOST']) . '/?acceso=' . invita(bd(), 3 * 86400); ve('?v=equipo'); }
  if ($ac === 'quita' && $id !== (int)$yo['id']) { pide('DELETE FROM usuarios WHERE id=?', [$id]); $_SESSION['aviso'] = 'Acceso retirado.'; ve('?v=equipo'); }
  $r = pide('SELECT * FROM registros WHERE id=?', [$id])->fetch(); if (!$r) ve('./');
  if ($ac === 'guarda') {
    $e = limpia($_POST['estado'] ?? '', 30); $n = limpia(str_replace("\r", '', (string)($_POST['notas'] ?? '')), 4000);
    if (in_array($e, ESTADOS[$r['tipo']], true)) {
      pide('UPDATE registros SET estado=?, notas=? WHERE id=?', [$e, $n, $id]);
      if ($e !== $r['estado']) pide('INSERT INTO historial(registro,cuando,quien,que) VALUES(?,?,?,?)', [$id, ahora(), $yo['nombre'], $r['estado'] . ' → ' . $e]);
      $_SESSION['aviso'] = 'Cambios guardados.';
    }
    ve('?id=' . $id);
  }
  if ($ac === 'borra' && ($_POST['seguro'] ?? '') === '1') { pide('DELETE FROM historial WHERE registro=?', [$id]); pide('DELETE FROM registros WHERE id=?', [$id]); $_SESSION['aviso'] = 'Registro eliminado de la base. Las copias diarias lo conservan hasta 14 días.'; ve('?v=' . $r['tipo']); }
  ve('./');
}
respalda();
$v = limpia($_GET['v'] ?? 'consulta', 20); $r = isset($_GET['id']) ? pide('SELECT * FROM registros WHERE id=?', [(int)$_GET['id']])->fetch() : false;
if ($r) $v = $r['tipo']; if (!isset(TIPOS[$v]) && $v !== 'equipo') $v = 'consulta';
$b = limpia($_GET['b'] ?? '', 80); $es = limpia($_GET['e'] ?? '', 30);

function lista(string $v, string $b, string $es): array {
  $s = 'SELECT * FROM registros WHERE tipo=?'; $p = [$v];
  if ($es !== '') { $s .= ' AND estado=?'; $p[] = $es; }
  if ($b !== '') { $s .= " AND (nombre||' '||telefono||' '||correo||' '||ciudad||' '||canal||' '||datos||' '||notas) LIKE ? ESCAPE '\\'"; $p[] = '%' . addcslashes($b, '%_\\') . '%'; }
  return pide($s . ' ORDER BY creado DESC, id DESC', $p)->fetchAll();
}
if (isset($_GET['csv']) && isset(TIPOS[$v])) {
  header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="vocera-' . $v . '-' . date('Y-m-d') . '.csv"');
  $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF"); $cl = []; $f = lista($v, $b, $es);
  foreach ($f as $x) $cl += json_decode($x['datos'], true); unset($cl['acepto_el']); $cl = array_keys($cl);
  $seg = fn($t) => preg_match('/^[=+\-@\t\r]/', (string)$t) ? "'" . $t : (string)$t;
  fputcsv($o, array_merge(['Fecha', 'Estado', 'Nombre', 'WhatsApp', 'Correo', 'Ciudad', 'Canal', 'Prioridad', 'Notas'], array_map(fn($c) => ETIQUETAS[$c] ?? $c, $cl)), ';', '"', '');
  foreach ($f as $x) { $d = json_decode($x['datos'], true); $q = $v === 'postulacion' ? prioridad($d) : null; fputcsv($o, array_map($seg, array_merge([$x['creado'], $x['estado'], $x['nombre'], $x['telefono'], $x['correo'], $x['ciudad'], $x['canal'], $q ? $q[0] . ' ' . $q[1] : '', $x['notas']], array_map(fn($c) => $d[$c] ?? '', $cl))), ';', '"', ''); }
  exit;
}
$cuenta = pide("SELECT tipo, COUNT(*) n, SUM(estado='Nuevo') s FROM registros GROUP BY tipo")->fetchAll(PDO::FETCH_UNIQUE);
$nav = '<header><a class="marca" href="./">VOCERA</a><nav>'; foreach (TIPOS as $k => $t) { $s = (int)($cuenta[$k]['s'] ?? 0); $nav .= '<a href="?v=' . $k . '"' . ($v === $k ? ' aria-current="page"' : '') . '>' . $t . ($s ? ' <b>' . $s . '</b>' : '') . '</a>'; }
$nav .= '<a href="?v=equipo"' . ($v === 'equipo' ? ' aria-current="page"' : '') . '>Equipo</a></nav><form method="post">' . oculto('sale') . '<button class="llano">Salir</button></form></header>' . ($aviso ? '<p class="aviso" role="status">' . h($aviso) . '</p>' : '');
$wa = fn($t) => '<a href="https://wa.me/51' . h($t) . '" target="_blank" rel="noopener noreferrer">' . h(trim(chunk_split($t, 3, ' '))) . '</a>';

if ($v === 'equipo') {
  $en = $_SESSION['enlace'] ?? ''; unset($_SESSION['enlace']);
  $c = '<main><h1>Equipo</h1><p>Todas estas personas ven los datos y pueden editarlos, eliminarlos y descargarlos.</p><ul class="equipo">';
  foreach (pide('SELECT * FROM usuarios ORDER BY id')->fetchAll() as $u) $c .= '<li><span><strong>' . h($u['nombre']) . '</strong> ' . h($u['correo']) . '</span>' . ((int)$u['id'] === (int)$yo['id'] ? '<em>Tú</em>' : '<form method="post">' . oculto('quita', ['id' => $u['id']]) . '<button class="llano mal">Quitar acceso</button></form>') . '</li>';
  $c .= '</ul>' . ($en ? '<p class="enlace">Envía este enlace solo a la persona. Sirve una vez y vence en 3 días. No se volverá a mostrar.<input readonly value="' . h($en) . '" aria-label="Enlace de acceso"></p>' : '<form method="post">' . oculto('invita') . '<button>Crear enlace de acceso</button></form>') . '</main>';
  marco('Equipo', $nav . $c);
}
if ($r) {
  $d = json_decode($r['datos'], true); $q = $v === 'postulacion' ? prioridad($d) : null;
  $c = '<main class="detalle"><a class="volver" href="?v=' . $v . '">Volver a ' . mb_strtolower(TIPOS[$v]) . '</a><h1>' . h($r['nombre'] ?: 'Pedido sin nombre') . '</h1><p class="sub">' . fecha($r['creado']) . ($q ? '. Prioridad <span class="p p' . $q[0] . '">' . $q[0] . '</span> con ' . $q[1] . ' puntos' : '') . '</p><div class="dos"><dl>';
  if ($r['telefono']) $c .= '<div><dt>WhatsApp</dt><dd>' . $wa($r['telefono']) . '</dd></div>'; if ($r['correo']) $c .= '<div><dt>Correo</dt><dd><a href="mailto:' . h($r['correo']) . '">' . h($r['correo']) . '</a></dd></div>';
  if ($r['ciudad']) $c .= '<div><dt>Ciudad</dt><dd>' . h($r['ciudad']) . '</dd></div>'; foreach ($d as $k => $x) if (isset(ETIQUETAS[$k])) $c .= '<div><dt>' . ETIQUETAS[$k] . '</dt><dd>' . nl2br(h($x)) . '</dd></div>';
  if ($r['canal']) $c .= '<div><dt>Llegó por</dt><dd>' . h($r['canal']) . '</dd></div>'; if (isset($d['acepto_el'])) $c .= '<div><dt>Autorizó el uso de sus datos</dt><dd>' . fecha($d['acepto_el']) . '</dd></div>';
  $c .= '</dl><div><form method="post">' . oculto('guarda', ['id' => $r['id']]) . '<label>Estado<select name="estado">'; foreach (ESTADOS[$v] as $e) $c .= '<option' . ($e === $r['estado'] ? ' selected' : '') . '>' . $e . '</option>';
  $c .= '</select></label><label>Notas<textarea name="notas" rows="6" maxlength="4000">' . h($r['notas']) . '</textarea></label><button>Guardar cambios</button></form>';
  $hi = pide('SELECT * FROM historial WHERE registro=? ORDER BY id DESC', [$r['id']])->fetchAll(); if ($hi) { $c .= '<h2>Cambios</h2><ul class="hist">'; foreach ($hi as $x) $c .= '<li>' . h($x['que']) . '<small>' . h($x['quien']) . ', ' . fecha($x['cuando']) . '</small></li>'; $c .= '</ul>'; }
  $c .= '<details><summary>Eliminar registro</summary><form method="post">' . oculto('borra', ['id' => $r['id']]) . '<label class="check"><input type="checkbox" name="seguro" value="1" required> Sí, eliminarlo. No se puede deshacer.</label><button class="rojo">Eliminar registro</button></form></details></div></div></main>';
  marco($r['nombre'] ?: 'Pedido', $nav . $c);
}
$f = lista($v, $b, $es); $tot = (int)($cuenta[$v]['n'] ?? 0); $viejo = date('Y-m-d H:i:s', strtotime('-12 months'));
$c = '<main><h1>' . TIPOS[$v] . '</h1><form class="filtro" method="get"><input type="hidden" name="v" value="' . $v . '"><input type="search" name="b" value="' . h($b) . '" placeholder="Buscar" aria-label="Buscar"><select name="e" aria-label="Estado"><option value="">Todos los estados</option>';
foreach (ESTADOS[$v] as $e) $c .= '<option' . ($e === $es ? ' selected' : '') . '>' . $e . '</option>'; $c .= '</select><button>Filtrar</button>' . ($f ? '<a href="?' . h(http_build_query(['v' => $v, 'b' => $b, 'e' => $es, 'csv' => 1])) . '">Descargar para Excel</a>' : '') . '</form>';
if (!$f) $c .= '<p class="vacio">' . ($tot ? 'Nada coincide con esta búsqueda. <a href="?v=' . $v . '">Ver todo</a>' : 'Aún no llega nada. Lo que envíen desde vocera.lat aparecerá aquí.') . '</p>';
else {
  $c .= '<table><thead><tr><th>' . ($v === 'pedido' ? 'Pedido' : 'Nombre') . '</th><th>' . ['consulta' => 'Objetivo', 'postulacion' => 'Prioridad', 'pedido' => 'Le falta'][$v] . '</th><th>Contacto</th><th>Estado</th><th>Llegó</th></tr></thead><tbody>';
  foreach ($f as $x) { $d = json_decode($x['datos'], true); $q = $v === 'postulacion' ? prioridad($d) : null;
    $c .= '<tr><td><a href="?id=' . $x['id'] . '"><strong>' . h($v === 'pedido' ? ($d['empezar'] ?? 'Pedido') : $x['nombre']) . '</strong></a>' . ($x['ciudad'] ? '<small>' . h($x['ciudad']) . '</small>' : '') . '</td><td>' . ($v === 'postulacion' ? ($q ? '<span class="p p' . $q[0] . '">' . $q[0] . '</span> ' . $q[1] : 'Sin puntaje') : h($d[$v === 'pedido' ? 'falta' : 'objetivo'] ?? '')) . '</td><td>' . ($x['telefono'] ? $wa($x['telefono']) : h($x['correo'] ?: '')) . '</td><td>' . h($x['estado']) . '</td><td>' . fecha($x['creado']) . ($x['creado'] < $viejo ? '<small class="mal">Más de 12 meses</small>' : '') . '</td></tr>'; }
  $c .= '</tbody></table>';
}
marco(TIPOS[$v], $nav . $c . '</main>');
