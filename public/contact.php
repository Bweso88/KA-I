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

// Valeurs envoyées par le <select> (identiques en FR et EN) => libellé utilisé dans l'e-mail reçu.
const OBJETS_AUTORISES = [
    'devis'       => 'Demande de devis',
    'location'    => 'Location de matériel',
    'fourniture'  => "Fourniture d'équipements",
    'personnel'   => 'Mise à disposition de personnel',
    'genie-civil' => 'Travaux de génie civil',
    'autre'       => 'Autre demande',
];

// Réponses affichées au visiteur, dans la langue de la page (champ caché "lang").
const TEXTES = [
    'fr' => [
        'methode'  => 'Méthode non autorisée.',
        'merci'    => 'Merci, votre demande a bien été envoyée. Nous revenons vers vous rapidement.',
        'patience' => 'Veuillez patienter quelques secondes avant un nouvel envoi.',
        'verifier' => 'Merci de vérifier : ',
        'nom'      => 'le nom',
        'email'    => "l'e-mail",
        'objet'    => "l'objet",
        'message'  => 'le message (10 caractères minimum)',
        'echec'    => "L'envoi a échoué. Écrivez-nous directement à %s ou appelez le (+242) 06 985 15 80.",
    ],
    'en' => [
        'methode'  => 'Method not allowed.',
        'merci'    => 'Thank you, your request has been sent. We will get back to you shortly.',
        'patience' => 'Please wait a few seconds before sending again.',
        'verifier' => 'Please check: ',
        'nom'      => 'your name',
        'email'    => 'your email',
        'objet'    => 'the subject',
        'message'  => 'the message (10 characters minimum)',
        'echec'    => 'Sending failed. Please email us directly at %s or call +242 06 985 15 80.',
    ],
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
/** Texte dans la langue du visiteur. */
function t(string $cle): string
{
    $lang = ($_POST['lang'] ?? 'fr') === 'en' ? 'en' : 'fr';
    return TEXTES[$lang][$cle];
}

function ligne(string $cle, int $max = 150): string
{
    $v = trim((string) ($_POST[$cle] ?? ''));
    $v = preg_replace('/[\r\n\t]+/', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    repondre(false, t('methode'), 405);
}

// Robot : le champ piège est rempli => on fait semblant que tout va bien.
if (!empty($_POST['site_web'])) {
    repondre(true, t('merci'));
}

session_start();
if (isset($_SESSION['dernier_envoi']) && time() - $_SESSION['dernier_envoi'] < DELAI_ENTRE_ENVOIS) {
    repondre(false, t('patience'), 429);
}

// ---------- Validation ----------
$nom       = ligne('nom', 100);
$societe   = ligne('societe', 120);
$email     = ligne('email', 150);
$telephone = ligne('telephone', 40);
$objet     = ligne('objet', 60);
$message   = mb_substr(trim((string) ($_POST['message'] ?? '')), 0, 5000);

$erreurs = [];
if ($nom === '')                                   $erreurs[] = t('nom');
if (!filter_var($email, FILTER_VALIDATE_EMAIL))    $erreurs[] = t('email');
if (!isset(OBJETS_AUTORISES[$objet]))              $erreurs[] = t('objet');
if (mb_strlen($message) < 10)                      $erreurs[] = t('message');

if ($erreurs) {
    repondre(false, t('verifier') . implode(', ', $erreurs) . '.', 422);
}

$objet  = OBJETS_AUTORISES[$objet];                          // libellé lisible pour l'e-mail
$langue = ($_POST['lang'] ?? 'fr') === 'en' ? 'anglais' : 'français';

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
Langue    : {$langue}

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
    repondre(false, sprintf(t('echec'), DESTINATAIRE), 500);
}

$_SESSION['dernier_envoi'] = time();
repondre(true, t('merci'));
