<?php
/**
 * KA-I CONGO — Traitement du formulaire de contact.
 *
 * Appelé en AJAX par src/main.js (POST, réponse JSON).
 * Vite copie ce fichier tel quel dans dist/ : il suffit d'héberger dist/ sur un serveur PHP 8+.
 *
 * Envoi via mail() : fonctionne sur la plupart des hébergements mutualisés.
 * Pour un envoi SMTP authentifié (plus fiable), remplacer sendMail() par PHPMailer.
 */

declare(strict_types=1);

// ---------- Configuration ----------
const DESTINATAIRE = 'contact@ka-icongo.com';
const EXPEDITEUR   = 'no-reply@ka-icongo.com'; // adresse du domaine, sinon le mail risque le spam
const DELAI_ENTRE_ENVOIS = 30;                 // secondes, anti-flood par session

const OBJETS_AUTORISES = [
    'Demande de devis',
    'Location de matériel',
    "Fourniture d'équipements",
    'Mise à disposition de personnel',
    'Travaux de génie civil',
    'Autre demande',
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function repondre(bool $ok, string $message, int $code = 200): never
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Nettoie une valeur texte d'une ligne (supprime retours à la ligne => pas d'injection d'en-têtes). */
function ligne(string $cle, int $max = 150): string
{
    $v = trim((string) ($_POST[$cle] ?? ''));
    $v = preg_replace('/[\r\n\t]+/', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    repondre(false, 'Méthode non autorisée.', 405);
}

// Robot : le champ piège est rempli => on fait semblant que tout va bien.
if (!empty($_POST['site_web'])) {
    repondre(true, 'Merci, votre demande a bien été envoyée.');
}

session_start();
if (isset($_SESSION['dernier_envoi']) && time() - $_SESSION['dernier_envoi'] < DELAI_ENTRE_ENVOIS) {
    repondre(false, 'Veuillez patienter quelques secondes avant un nouvel envoi.', 429);
}

// ---------- Validation ----------
$nom       = ligne('nom', 100);
$societe   = ligne('societe', 120);
$email     = ligne('email', 150);
$telephone = ligne('telephone', 40);
$objet     = ligne('objet', 60);
$message   = mb_substr(trim((string) ($_POST['message'] ?? '')), 0, 5000);

$erreurs = [];
if ($nom === '')                                   $erreurs[] = 'le nom';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))    $erreurs[] = "l'e-mail";
if (!in_array($objet, OBJETS_AUTORISES, true))     $erreurs[] = "l'objet";
if (mb_strlen($message) < 10)                      $erreurs[] = 'le message (10 caractères minimum)';

if ($erreurs) {
    repondre(false, 'Merci de vérifier : ' . implode(', ', $erreurs) . '.', 422);
}

// ---------- Envoi ----------
$date  = date('d/m/Y à H:i');
$ip    = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';
$sujet = "[Site web] {$objet} — " . ($societe !== '' ? $societe : $nom);
$corps = <<<TXT
Nouvelle demande reçue depuis www.ka-icongo.com

Nom       : {$nom}
Société   : {$societe}
E-mail    : {$email}
Téléphone : {$telephone}
Objet     : {$objet}

Message :
{$message}

--
Envoyé le {$date} depuis l'IP {$ip}
TXT;

function sendMail(string $sujet, string $corps, string $replyTo): bool
{
    $entetes = [
        'From'                      => 'KA-I CONGO - Site web <' . EXPEDITEUR . '>',
        'Reply-To'                  => $replyTo,
        'MIME-Version'              => '1.0',
        'Content-Type'              => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit',
    ];
    $sujetEncode = '=?UTF-8?B?' . base64_encode($sujet) . '?=';
    return mail(DESTINATAIRE, $sujetEncode, $corps, $entetes);
}

if (!sendMail($sujet, $corps, $email)) {
    error_log('[contact.php] Échec de mail() pour ' . $email);
    repondre(false, "L'envoi a échoué. Écrivez-nous directement à " . DESTINATAIRE . ' ou appelez le (+242) 06 985 15 80.', 500);
}

$_SESSION['dernier_envoi'] = time();
repondre(true, 'Merci, votre demande a bien été envoyée. Nous revenons vers vous rapidement.');
