<?php

// endpoint del formulario de contacto para hosting compartido con php.
// configurar FORM_TO y FORM_FROM (casilla del propio dominio para evitar spam) antes de publicar.
// responde siempre json: { "ok": true } solo cuando mail() aceptó el mensaje.

declare(strict_types=1);

const FORM_TO = 'marcetodesco@gmail.com';
const FORM_FROM = 'web@planosyproyectos.com.ar';
const MIN_SECONDS = 3;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean(string $key, int $max): string
{
    $value = trim((string) ($_POST[$key] ?? ''));
    $value = str_replace(["\r", "\0"], '', $value);
    return mb_substr($value, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

// honeypot y tiempo mínimo de llenado: los bots reciben un ok falso y no se envía nada
$started = (int) ($_POST['inicio'] ?? 0);
if (clean('empresa', 200) !== '' || ($started > 0 && (time() * 1000 - $started) < MIN_SECONDS * 1000)) {
    respond(200, ['ok' => true]);
}

$nombre = clean('nombre', 120);
$telefono = clean('telefono', 40);
$email = clean('email', 160);
$localidad = clean('localidad', 120);
$tipo = clean('tipo', 60);
$mensaje = clean('mensaje', 3000);

$errors = [];
if (mb_strlen($nombre) < 3) {
    $errors[] = 'nombre';
}
if (!preg_match('/^[+\d][\d\s().-]{5,}$/', $telefono)) {
    $errors[] = 'telefono';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if ($tipo === '') {
    $errors[] = 'tipo';
}
if (mb_strlen($mensaje) < 10) {
    $errors[] = 'mensaje';
}

if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Revisá los campos marcados.', 'fields' => $errors]);
}

$oneLine = static fn (string $value): string => preg_replace('/[\n\t]+/', ' ', $value) ?? '';

$subject = 'Consulta web: ' . $oneLine($tipo) . ' — ' . $oneLine($nombre);
$body = implode("\n", [
    'Nombre: ' . $nombre,
    'Teléfono: ' . $telefono,
    'Correo: ' . ($email !== '' ? $email : '(no indicado)'),
    'Localidad: ' . ($localidad !== '' ? $localidad : '(no indicada)'),
    'Tipo de proyecto: ' . $tipo,
    '',
    $mensaje,
    '',
    '— Enviado desde el formulario de planosyproyectos.com.ar',
]);

$headers = [
    'From: Planos y Proyectos <' . FORM_FROM . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'MIME-Version: 1.0',
];
if ($email !== '') {
    $headers[] = 'Reply-To: ' . $oneLine($email);
}

$sent = mail(FORM_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
    respond(502, ['ok' => false, 'error' => 'El servidor no pudo enviar el correo.']);
}

respond(200, ['ok' => true]);
