<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
$english = ($_POST['lang'] ?? '') === 'en';

function result_page(string $title, string $message, int $code): void {
    global $english;

    $translations = [
        'Consulta no enviada' => 'Enquiry not sent',
        'Utiliza el formulario para enviar tu consulta.' => 'Please use the form to send your enquiry.',
        'El mensaje es demasiado largo.' => 'Your message is too long.',
        'Revisa los datos' => 'Check your details',
        'Comprueba los campos del formulario.' => 'Please check the form fields.',
        'No se ha podido procesar la consulta.' => 'We couldn’t process your enquiry.',
        'Revisa el teléfono' => 'Check your phone number',
        'Introduce un número de teléfono válido.' => 'Please enter a valid phone number.',
        'Comprueba los campos y que la fecha de salida sea posterior a la de entrada.' => 'Check the form fields and make sure your check-out date is after your check-in date.',
        'Consulta enviada' => 'Enquiry sent',
        'Gracias por escribirme. Revisaré tu consulta y te responderé personalmente.' => 'Thanks for getting in touch. I’ll look at your enquiry and reply personally.',
        'No se ha podido enviar' => 'We couldn’t send your enquiry',
        'Inténtalo de nuevo o utiliza el botón de WhatsApp o el enlace de correo.' => 'Try again, or contact me via WhatsApp or email.',
    ];

    $lang = $english ? 'en' : 'es';
    $backUrl = $english ? '/en/book-direct/' : '/reserva-directa/';
    $backLabel = $english ? 'Back to the enquiry form' : 'Volver a la consulta';
    if ($english) {
        $title = $translations[$title];
        $message = $translations[$message];
    }

    http_response_code($code);
    echo '<!doctype html><html lang="'.$lang.'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>'.htmlspecialchars($title,ENT_QUOTES,'UTF-8').'</title><link rel="stylesheet" href="/assets/site.css"></head><body><main class="wrap detail-page"><h1>'.htmlspecialchars($title,ENT_QUOTES,'UTF-8').'</h1><p>'.htmlspecialchars($message,ENT_QUOTES,'UTF-8').'</p><p><a href="'.$backUrl.'">'.$backLabel.'</a></p></main></body></html>';
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') result_page('Consulta no enviada','Utiliza el formulario para enviar tu consulta.',405);
if (strlen($_SERVER['CONTENT_LENGTH'] ?? '') > 6 || (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 10000) result_page('Consulta no enviada','El mensaje es demasiado largo.',413);

foreach (['nombre','email','entrada','salida','personas','telefono','mensaje','web'] as $field) {
    if (isset($_POST[$field]) && !is_string($_POST[$field])) result_page('Revisa los datos','Comprueba los campos del formulario.',400);
}
if (trim($_POST['web'] ?? '') !== '') result_page('Consulta no enviada','No se ha podido procesar la consulta.',400);
$phone=trim($_POST['telefono'] ?? '');
if (!preg_match('/^\+?[0-9 ().-]{7,32}$/D',$phone) || strlen(preg_replace('/\D/','',$phone)) < 7) result_page('Revisa el teléfono','Introduce un número de teléfono válido.',400);
$name=trim((string)($_POST['nombre'] ?? ''));
$email=trim((string)($_POST['email'] ?? ''));
$start=trim((string)($_POST['entrada'] ?? ''));
$end=trim((string)($_POST['salida'] ?? ''));
$guests=filter_var($_POST['personas'] ?? null,FILTER_VALIDATE_INT);
$message=trim((string)($_POST['mensaje'] ?? ''));
$datePattern='/^\d{4}-\d{2}-\d{2}$/D';
$startDate=DateTimeImmutable::createFromFormat('!Y-m-d',$start);
$endDate=DateTimeImmutable::createFromFormat('!Y-m-d',$end);
if ($name === '' || strlen($name)>200 || preg_match('/[\r\n]/',$name) || strlen($email)>254 || !filter_var($email,FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/',$email) || !preg_match($datePattern,$start) || !preg_match($datePattern,$end) || !$startDate || !$endDate || $startDate->format('Y-m-d')!==$start || $endDate->format('Y-m-d')!==$end || $endDate<=$startDate || $guests===false || $guests<1 || $guests>20 || strlen($message)>6000) result_page('Revisa los datos','Comprueba los campos y que la fecha de salida sea posterior a la de entrada.',400);
$body="Nueva consulta de disponibilidad\n\nNombre: $name\nCorreo: $email\nTeléfono: $phone\nEntrada: $start\nSalida: $end\nPersonas: $guests\n\nObservaciones:\n$message\n";
$headers="From: consultas@apartamentoburgos.es\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if (mail('loscastanosdeburgos@gmail.com','Consulta de disponibilidad - Los Castanos de Burgos',$body,$headers)) result_page('Consulta enviada','Gracias por escribirme. Revisaré tu consulta y te responderé personalmente.',200);
result_page('No se ha podido enviar','Inténtalo de nuevo o utiliza el botón de WhatsApp o el enlace de correo.',503);