<?php
/* VOCERA · datos: base de datos, reglas y utilidades. La base vive fuera de la carpeta pública y del repositorio. */
declare(strict_types=1);
ini_set('display_errors', '0');
date_default_timezone_set('America/Lima');
umask(0077);

const ESTADOS = [
  'consulta' => ['Nuevo', 'Contactado', 'Reunión', 'Propuesta', 'Cliente', 'Descartado'],
  'postulacion' => ['Nuevo', 'Contactado', 'Entrevistado', 'Aprobado', 'Activo', 'Reserva', 'Cerrado'],
  'pedido' => ['Nuevo', 'Revisado'],
];
const TIPOS = ['consulta' => 'Consultas', 'postulacion' => 'Postulaciones', 'pedido' => 'Pedidos'];
const ETIQUETAS = [
  'web' => 'Web o redes', 'objetivo' => 'Objetivo', 'reunion' => 'Reunión', 'mensaje' => 'Mensaje', 'comision' => 'Solo comisión', 'experiencia' => 'Experiencia',
  'negocios' => 'Vende a negocios', 'contactos' => 'Negocios que conoce', 'rubros' => 'Rubros', 'venta' => 'Mejor venta', 'sabe' => 'Sabe de webs', 'horas' => 'Horas por semana',
  'factura' => 'Factura', 'canales' => 'Le compran por', 'falta' => 'Le falta', 'empezar' => 'Empezar por',
  'promos' => 'Acepta promociones', 'politica' => 'Versión de la política',
];

function privado(): string {
  $d = getenv('VOCERA_PRIVADO') ?: dirname(__DIR__, 2) . '/vocera-privado';
  if (!is_dir($d)) mkdir($d, 0700, true);
  return $d;
}
function bd(): PDO {
  static $b = null; if ($b) return $b;
  $b = new PDO('sqlite:' . privado() . '/vocera.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $b->exec('PRAGMA busy_timeout=8000; PRAGMA foreign_keys=ON; PRAGMA secure_delete=ON;');
  if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 1) {
    $b->exec('BEGIN IMMEDIATE');
    if ((int)$b->query('PRAGMA user_version')->fetchColumn() < 1) {
      $b->exec("CREATE TABLE registros(id INTEGER PRIMARY KEY, tipo TEXT NOT NULL, creado TEXT NOT NULL, estado TEXT NOT NULL DEFAULT 'Nuevo', nombre TEXT NOT NULL DEFAULT '', telefono TEXT NOT NULL DEFAULT '', correo TEXT NOT NULL DEFAULT '', ciudad TEXT NOT NULL DEFAULT '', canal TEXT NOT NULL DEFAULT '', datos TEXT NOT NULL DEFAULT '{}', notas TEXT NOT NULL DEFAULT '');
        CREATE INDEX r_tipo ON registros(tipo, creado);
        CREATE TABLE usuarios(id INTEGER PRIMARY KEY, correo TEXT NOT NULL UNIQUE, nombre TEXT NOT NULL, clave TEXT NOT NULL, creado TEXT NOT NULL);
        CREATE TABLE invitaciones(hash TEXT PRIMARY KEY, vence INTEGER NOT NULL);
        CREATE TABLE intentos(clave TEXT NOT NULL, cuando INTEGER NOT NULL);
        CREATE INDEX i_clave ON intentos(clave, cuando);
        CREATE TABLE historial(id INTEGER PRIMARY KEY, registro INTEGER NOT NULL, cuando TEXT NOT NULL, quien TEXT NOT NULL, que TEXT NOT NULL);
        PRAGMA user_version=1;");
      file_put_contents(privado() . '/codigo-inicial.txt', invita($b, 7 * 86400));
    }
    $b->exec('COMMIT');
  }
  return $b;
}
function invita(PDO $b, int $segundos): string {
  $t = bin2hex(random_bytes(20));
  $b->prepare('INSERT INTO invitaciones VALUES(?,?)')->execute([hash('sha256', $t), time() + $segundos]);
  return $t;
}
function pide(string $sql, array $p = []): PDOStatement { $s = bd()->prepare($sql); $s->execute($p); return $s; }
function ahora(): string { return date('Y-m-d H:i:s'); }
function h($v): string { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function limpia($v, int $max = 200): string {
  if (!is_scalar($v)) return '';
  return mb_substr(trim(preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u', '', (string)$v) ?? ''), 0, $max);
}
/* Límite por visitante. Guarda una huella con sal diaria, nunca la dirección IP, y la borra al día siguiente. */
function huella(string $uso): string {
  $f = privado() . '/sal'; if (!is_file($f)) file_put_contents($f, bin2hex(random_bytes(16)));
  return $uso . ':' . hash_hmac('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Ymd'), (string)file_get_contents($f));
}
function agotado(string $clave, int $max, int $seg): bool {
  pide('DELETE FROM intentos WHERE cuando < ?', [time() - 86400]);
  return (int)pide('SELECT COUNT(*) FROM intentos WHERE clave=? AND cuando>?', [$clave, time() - $seg])->fetchColumn() >= $max;
}
function anota(string $clave): void { pide('INSERT INTO intentos VALUES(?,?)', [$clave, time()]); }

/* El puntaje de postulantes se lee de puntaje.json en la carpeta privada: el repositorio es público. */
function prioridad(array $d): ?array {
  static $r = false; if ($r === false) { $f = privado() . '/puntaje.json'; $r = is_file($f) ? json_decode((string)file_get_contents($f), true) : null; }
  if (!$r) return null; $t = 0;
  foreach ($r['tabla'] as $k => $o) $t += $o[$d[$k] ?? ''] ?? 0;
  return [$t >= $r['A'] ? 'A' : ($t >= $r['B'] ? 'B' : 'C'), $t];
}
/* Copia diaria de la base. Borra las de más de 14 días. */
function respalda(): void {
  $d = privado() . '/respaldos'; if (!is_dir($d)) mkdir($d, 0700);
  $f = $d . '/vocera-' . date('Y-m-d') . '.sqlite'; if (is_file($f)) return;
  try { bd()->exec('VACUUM INTO ' . bd()->quote($f)); } catch (Throwable $e) { error_log('respaldo: ' . $e->getMessage()); return; }
  foreach (glob($d . '/vocera-*.sqlite') as $x) if (substr(basename($x), 7, 10) < date('Y-m-d', strtotime('-14 days'))) unlink($x);
}
