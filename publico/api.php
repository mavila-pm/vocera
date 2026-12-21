<?php
/* Recibe los formularios de vocera.lat. Solo escribe: desde aquí no se puede leer nada. */
declare(strict_types=1);
require dirname(__DIR__) . '/app.php';
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff'); header('Vary: Origin');
function sale(int $c, array $o): never { http_response_code($c); echo json_encode($o); exit; }
$o = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($o, ['https://vocera.lat', 'https://www.vocera.lat'], true)) sale(403, ['success' => false, 'error' => 'origen']);
header('Access-Control-Allow-Origin: ' . $o);
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { header('Access-Control-Allow-Methods: POST'); header('Access-Control-Allow-Headers: Content-Type'); sale(200, ['success' => true]); }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') sale(405, ['success' => false, 'error' => 'metodo']);
try {
  $crudo = (string)file_get_contents('php://input', false, null, 0, 12001);
  $r = strlen($crudo) > 12000 ? null : json_decode($crudo, true);
  if (!is_array($r)) sale(400, ['success' => false, 'error' => 'formato']);
  if (!empty($r['sitio'])) sale(200, ['success' => true]);               // robot: se ignora
  $k = huella('api'); if (agotado($k, 12, 3600)) sale(429, ['success' => false, 'error' => 'limite']);
  $x = fn(string $c, int $m = 200) => limpia($r[$c] ?? '', $m);
  $tipo = $x('tipo'); $f = ['nombre' => '', 'telefono' => '', 'correo' => '', 'ciudad' => '', 'canal' => $x('canal', 30)]; $campos = [];
  $tel = preg_replace('/^51(?=9\d{8}$)/', '', preg_replace('/\D/', '', $x($tipo === 'postulacion' ? 'whatsapp' : 'telefono', 20)));
  if ($tipo === 'consulta') {
    $f = ['nombre' => $x('marca'), 'telefono' => $tel, 'correo' => $x('email')] + $f; $campos = ['web', 'objetivo', 'reunion', 'mensaje', 'promos', 'politica'];
    if ($f['nombre'] === '' || !filter_var($f['correo'], FILTER_VALIDATE_EMAIL) || ($tel !== '' && !preg_match('/^9\d{8}$/', $tel)) || ($r['acepto'] ?? false) !== true) sale(422, ['success' => false, 'error' => 'datos']);
  } elseif ($tipo === 'postulacion') {
    $f = ['nombre' => $x('nombre'), 'telefono' => $tel, 'ciudad' => $x('ciudad')] + $f; $campos = ['comision', 'experiencia', 'negocios', 'contactos', 'rubros', 'venta', 'horas', 'factura', 'politica'];
    if ($f['nombre'] === '' || !preg_match('/^9\d{8}$/', $tel) || ($r['acepto'] ?? false) !== true) sale(422, ['success' => false, 'error' => 'datos']);
    if ($x('comision') !== 'Sí, me interesa' || $x('experiencia') === 'Menos de 1 año') sale(422, ['success' => false, 'error' => 'filtro']);
  } elseif ($tipo === 'pedido') {
    $campos = ['objetivo', 'canales', 'falta', 'empezar']; if ($x('empezar') === '') sale(422, ['success' => false, 'error' => 'datos']);
  } else sale(422, ['success' => false, 'error' => 'tipo']);
  $d = []; foreach ($campos as $c) if (($v = $x($c, in_array($c, ['venta', 'mensaje'], true) ? 1500 : 200)) !== '') $d[$c] = $v;
  if ($tipo === 'postulacion' && $x('web') !== '') $d['sabe'] = $x('web');
  if ($tipo !== 'pedido') $d['acepto_el'] = ahora();
  $j = json_encode($d, JSON_UNESCAPED_UNICODE);
  anota($k);
  $igual = pide('SELECT 1 FROM registros WHERE tipo=? AND nombre=? AND telefono=? AND correo=? AND creado>? AND json_remove(datos,\'$.acepto_el\')=json_remove(?,\'$.acepto_el\')', [$tipo, $f['nombre'], $f['telefono'], $f['correo'], date('Y-m-d H:i:s', time() - 600), $j])->fetchColumn();
  if (!$igual) pide('INSERT INTO registros(tipo,creado,nombre,telefono,correo,ciudad,canal,datos) VALUES(?,?,?,?,?,?,?,?)', [$tipo, ahora(), $f['nombre'], $f['telefono'], $f['correo'], $f['ciudad'], $f['canal'], $j]);
  respalda();
  sale(200, ['success' => true]);
} catch (Throwable $e) { error_log('api: ' . $e->getMessage()); sale(500, ['success' => false, 'error' => 'interno']); }
