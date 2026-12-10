<?php
/**
 * KA-I CONGO — Envoi automatique des formulaires par e-mail.
 *
 * Reçoit en AJAX (POST, réponse JSON) les deux formulaires du site :
 *   - formulaire=devis    « Demande de devis »
 *   - formulaire=contact  « Écrivez-nous »
 *
 * Pour chaque envoi :
 *   1. un e-mail est envoyé à contact@ka-icongo.com (bouton « Répondre » = adresse du visiteur) ;
 *   2. un accusé de réception est envoyé au visiteur, dans sa langue (FR/EN).
 *
 * Envoi par SMTP authentifié (boîte IONOS) via PHPMailer si config.php contient le mot de passe,
 * sinon par mail() de PHP. Voir config.exemple.php.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailException;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/lib/PHPMailer/Exception.php';
require __DIR__ . '/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/lib/PHPMailer/SMTP.php';

// ---------- Configuration ----------
$config = array_replace_recursive(
    [
        'destinataire'     => 'contact@ka-icongo.com',
        'smtp'             => ['hote' => '', 'port' => 587, 'securite' => 'tls', 'utilisateur' => '', 'mot_de_passe' => ''],
        'accuse_reception' => true,
    ],
    is_file(__DIR__ . '/config.php') ? (array) require __DIR__ . '/config.php' : []
);

const DELAI_ENTRE_ENVOIS = 30; // secondes entre deux envois (par visiteur)
const ENVOIS_PAR_HEURE   = 6;  // maximum d'envois par heure et par adresse IP

const PRESTATIONS = [
    'location'    => 'Location de matériel',
    'fourniture'  => "Fourniture d'équipements",
    'personnel'   => 'Mise à disposition de personnel',
    'genie-civil' => 'Travaux de génie civil',
    'autre'       => 'Autre demande',
];
const DELAIS = [
    ''        => 'Non précisé',
    'urgent'  => 'Urgent (sous 48 h)',
    'semaine' => 'Sous une semaine',
    'mois'    => 'Sous un mois',
    'aucun'   => "Pas d'urgence",
];

// Textes affichés au visiteur et accusé de réception, dans la langue de la page.
const TEXTES = [
    'fr' => [
        'methode'       => 'Méthode non autorisée.',
        'merci_devis'   => 'Merci, votre demande de devis a bien été envoyée (référence %s). Un accusé de réception vient de vous être adressé par e-mail.',
        'merci_contact' => 'Merci, votre message a bien été envoyé (référence %s). Un accusé de réception vient de vous être adressé par e-mail.',
        'patience'      => 'Veuillez patienter quelques secondes avant un nouvel envoi.',
        'trop'          => 'Trop d’envois depuis votre connexion. Réessayez plus tard ou appelez-nous au (+242) 06 985 15 80.',
        'verifier'      => 'Merci de vérifier : ',
        'nom'           => 'le nom',
        'societe'       => 'la société',
        'email'         => "l'e-mail",
        'telephone'     => 'le téléphone',
        'prestation'    => 'la prestation',
        'sujet'         => 'le sujet',
        'message'       => 'le message (10 caractères minimum)',
        'echec'         => "L'envoi a échoué. Écrivez-nous directement à %s ou appelez le (+242) 06 985 15 80.",
        'ar_sujet'      => 'Nous avons bien reçu votre %s — KA-I CONGO (réf. %s)',
        'ar_devis'      => 'demande de devis',
        'ar_contact'    => 'message',
        'ar_bonjour'    => 'Bonjour,',
        'ar_texte'      => 'Nous vous remercions pour votre %s, enregistré(e) sous la référence <strong>%s</strong>. Notre équipe l’étudie et revient vers vous dans les meilleurs délais.',
        'ar_urgence'    => 'Pour toute urgence, appelez-nous au (+242) 06 985 15 80 (également sur WhatsApp).',
        'ar_signature'  => 'L’équipe KA-I CONGO',
        'ar_auto'       => 'Ceci est un message automatique : pour compléter votre demande, répondez simplement à cet e-mail.',
    ],
    'en' => [
        'methode'       => 'Method not allowed.',
        'merci_devis'   => 'Thank you, your quote request has been sent (reference %s). An acknowledgement has been emailed to you.',
        'merci_contact' => 'Thank you, your message has been sent (reference %s). An acknowledgement has been emailed to you.',
        'patience'      => 'Please wait a few seconds before sending again.',
        'trop'          => 'Too many messages from your connection. Please try again later or call us on +242 06 985 15 80.',
        'verifier'      => 'Please check: ',
        'nom'           => 'your name',
        'societe'       => 'your company',
        'email'         => 'your email',
        'telephone'     => 'your phone number',
        'prestation'    => 'the service',
        'sujet'         => 'the subject',
        'message'       => 'the message (10 characters minimum)',
        'echec'         => 'Sending failed. Please email us directly at %s or call +242 06 985 15 80.',
        'ar_sujet'      => 'We have received your %s — KA-I CONGO (ref. %s)',
        'ar_devis'      => 'quote request',
        'ar_contact'    => 'message',
        'ar_bonjour'    => 'Hello,',
        'ar_texte'      => 'Thank you for your %s, registered under reference <strong>%s</strong>. Our team is reviewing it and will get back to you as soon as possible.',
        'ar_urgence'    => 'For urgent matters, call us on +242 06 985 15 80 (also on WhatsApp).',
        'ar_signature'  => 'The KA-I CONGO team',
        'ar_auto'       => 'This is an automatic message: to add details to your request, simply reply to this email.',
    ],
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// ---------- Fonctions utilitaires ----------

function langue(): string
{
    return ($_POST['lang'] ?? 'fr') === 'en' ? 'en' : 'fr';
}

/** Texte dans la langue du visiteur. */
function t(string $cle): string
{
    return TEXTES[langue()][$cle];
}

function repondre(bool $ok, string $message, int $code = 200): never
{
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Valeur texte d'une ligne, sans retour à la ligne (=> pas d'injection d'en-têtes). */
function ligne(string $cle, int $max = 150): string
{
    $v = trim((string) ($_POST[$cle] ?? ''));
    $v = preg_replace('/[\r\n\t]+/', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
}

function e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

/** Limite par adresse IP (fichier dans le dossier temporaire du serveur). Renvoie false si elle est atteinte. */
function limiteIp(bool $enregistrer = false): bool
{
    $dossier = sys_get_temp_dir();
    if (!is_writable($dossier)) {
        return true; // impossible de compter : on ne bloque pas
    }
    $fichier = $dossier . '/kai-formulaires-' . sha1($_SERVER['REMOTE_ADDR'] ?? '') . '.json';
    $envois  = is_file($fichier) ? (array) json_decode((string) file_get_contents($fichier), true) : [];
    $envois  = array_values(array_filter($envois, fn ($ts) => is_int($ts) && $ts > time() - 3600));
    if ($enregistrer) {
        $envois[] = time();
        file_put_contents($fichier, json_encode($envois), LOCK_EX);
    }
    return count($envois) < ENVOIS_PAR_HEURE;
}

/** Gabarit HTML commun aux e-mails (tableaux + styles en ligne pour les messageries). */
function gabaritEmail(string $titre, string $contenu): string
{
    return <<<HTML
<!DOCTYPE html>
<html><body style="margin:0;background:#F2F3FA;font-family:Arial,Helvetica,sans-serif;color:#1A1B23">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2F3FA;padding:24px 12px">
<tr><td align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:10px;overflow:hidden">
    <tr><td style="background:#040B3F;padding:20px 28px;color:#ffffff">
      <div style="font-size:20px;font-weight:bold;letter-spacing:.5px">KA-I CONGO</div>
      <div style="font-size:14px;color:#FEBB30;margin-top:4px">{$titre}</div>
    </td></tr>
    <tr><td style="padding:24px 28px;font-size:15px;line-height:1.55">{$contenu}</td></tr>
    <tr><td style="padding:16px 28px;background:#F7F7FC;font-size:12px;color:#5B5D72">
      KA-I CONGO · Zone industrielle, avenue Clinique Mère et Enfant, rue Matsoula n° 19 — Pointe-Noire<br>
      (+242) 06 985 15 80 · contact@ka-icongo.com · www.ka-icongo.com
    </td></tr>
  </table>
</td></tr>
</table>
</body></html>
HTML;
}

/** Envoie un e-mail (SMTP si configuré, sinon mail()). Renvoie true si l'envoi est accepté. */
function envoyer(array $config, string $a, string $sujet, string $html, string $texte, ?string $repondreA = null): bool
{
    $mail = new PHPMailer(true);
    try {
        $mail->CharSet = PHPMailer::CHARSET_UTF8;
        $smtp = $config['smtp'];
        if ($smtp['hote'] !== '' && $smtp['mot_de_passe'] !== '') {
            $mail->isSMTP();
            $mail->Host        = $smtp['hote'];
            $mail->Port        = (int) $smtp['port'];
            $mail->SMTPAuth    = true;
            $mail->Username    = $smtp['utilisateur'];
            $mail->Password    = $smtp['mot_de_passe'];
            $mail->SMTPSecure  = match ($smtp['securite']) {
                'ssl'   => PHPMailer::ENCRYPTION_SMTPS,
                'tls'   => PHPMailer::ENCRYPTION_STARTTLS,
                default => '',
            };
            $mail->SMTPAutoTLS = $smtp['securite'] !== '';
            $mail->Timeout     = 15;
            $expediteur        = $smtp['utilisateur']; // IONOS exige l'adresse de la boîte authentifiée
        } else {
            $mail->isMail();
            $expediteur = 'no-reply@' . substr(strrchr($config['destinataire'], '@') ?: '@ka-icongo.com', 1);
        }
        $mail->setFrom($expediteur, 'KA-I CONGO - Site web');
        $mail->addAddress($a);
        if ($repondreA !== null) {
            $mail->addReplyTo($repondreA);
        }
        $mail->isHTML(true);
        $mail->Subject = $sujet;
        $mail->Body    = $html;
        $mail->AltBody = $texte;
        return $mail->send();
    } catch (MailException) {
        error_log('[contact.php] Envoi impossible vers ' . $a . ' : ' . $mail->ErrorInfo);
        return false;
    }
}

// ---------- Contrôles ----------

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    repondre(false, t('methode'), 405);
}

$formulaire = ($_POST['formulaire'] ?? '') === 'devis' ? 'devis' : 'contact';

// Robot : le champ piège est rempli => on fait semblant que tout va bien, sans rien envoyer.
if (!empty($_POST['site_web'])) {
    repondre(true, sprintf(t('merci_' . $formulaire), '—'));
}

session_start();
if (isset($_SESSION['dernier_envoi']) && time() - $_SESSION['dernier_envoi'] < DELAI_ENTRE_ENVOIS) {
    repondre(false, t('patience'), 429);
}
if (!limiteIp()) {
    repondre(false, t('trop'), 429);
}

// ---------- Lecture et validation ----------

$nom       = ligne('nom', 100);
$societe   = ligne('societe', 120);
$email     = ligne('email', 150);
$telephone = ligne('telephone', 40);
$message   = mb_substr(trim((string) ($_POST['message'] ?? '')), 0, 5000);

$erreurs = [];
if ($nom === '')                                $erreurs[] = t('nom');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $erreurs[] = t('email');

if ($formulaire === 'devis') {
    $prestation = ligne('prestation', 30);
    $delai      = ligne('delai', 30);
    $lieu       = ligne('lieu', 150);
    if ($societe === '')                  $erreurs[] = t('societe');
    if ($telephone === '')                $erreurs[] = t('telephone');
    if (!isset(PRESTATIONS[$prestation])) $erreurs[] = t('prestation');
    if (!isset(DELAIS[$delai]))           $delai = '';
} else {
    $sujetVisiteur = ligne('sujet', 120);
    if ($sujetVisiteur === '')            $erreurs[] = t('sujet');
}
if (mb_strlen($message) < 10)             $erreurs[] = t('message');

if ($erreurs) {
    repondre(false, t('verifier') . implode(', ', $erreurs) . '.', 422);
}

// ---------- E-mail à KA-I CONGO ----------

$reference = ($formulaire === 'devis' ? 'DEV' : 'MSG') . '-' . date('ymd') . '-' . strtoupper(bin2hex(random_bytes(2)));

$champs = ['Nom' => $nom, 'Société' => $societe ?: '—', 'E-mail' => $email, 'Téléphone' => $telephone ?: '—'];
if ($formulaire === 'devis') {
    $champs += ['Prestation' => PRESTATIONS[$prestation], 'Délai souhaité' => DELAIS[$delai], 'Lieu' => $lieu ?: '—'];
    $titre = 'Nouvelle demande de devis';
    $sujet = "[Devis {$reference}] " . PRESTATIONS[$prestation] . ' — ' . $societe;
} else {
    $champs += ['Sujet' => $sujetVisiteur];
    $titre = 'Nouveau message de contact';
    $sujet = "[Contact {$reference}] {$sujetVisiteur} — " . ($societe ?: $nom);
}
$champs += ['Langue du site' => langue() === 'en' ? 'Anglais' : 'Français', 'Référence' => $reference];

$lignesHtml = '';
$lignesTxt  = '';
foreach ($champs as $libelle => $valeur) {
    $lignesHtml .= '<tr><td style="padding:6px 14px 6px 0;color:#5B5D72;white-space:nowrap;vertical-align:top">' . e($libelle)
                 . '</td><td style="padding:6px 0;font-weight:bold">' . e($valeur) . '</td></tr>';
    $lignesTxt  .= str_pad($libelle, 16) . ': ' . $valeur . "\n";
}
$intitule = $formulaire === 'devis' ? 'Description du besoin' : 'Message';
$date     = date('d/m/Y à H:i');
$ip       = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';

$html = gabaritEmail(e($titre), '
  <table role="presentation" cellpadding="0" cellspacing="0" style="font-size:14px;margin-bottom:18px">' . $lignesHtml . '</table>
  <div style="font-size:13px;color:#5B5D72;margin-bottom:6px">' . $intitule . '</div>
  <div style="background:#F7F7FC;border-left:4px solid #FEBB30;padding:14px 16px;white-space:pre-wrap">' . e($message) . '</div>
  <p style="margin:20px 0 0;font-size:13px;color:#5B5D72">Pour répondre, cliquez simplement sur « Répondre » : la réponse ira à ' . e($email) . '.<br>
  Envoyé depuis www.ka-icongo.com le ' . e($date) . ' (IP ' . e($ip) . ').</p>');
$texte = "{$titre} — www.ka-icongo.com\n\n{$lignesTxt}\n{$intitule} :\n{$message}\n\n--\nEnvoyé le {$date} depuis l'IP {$ip}\n";

if (!envoyer($config, $config['destinataire'], $sujet, $html, $texte, $email)) {
    repondre(false, sprintf(t('echec'), $config['destinataire']), 500);
}

$_SESSION['dernier_envoi'] = time();
limiteIp(true);

// ---------- Accusé de réception au visiteur ----------
// Texte fixe : rien de ce que tape le visiteur n'y est repris (le formulaire ne peut pas servir à envoyer du spam).

if ($config['accuse_reception']) {
    $quoi    = t('ar_' . $formulaire);
    $arSujet = sprintf(t('ar_sujet'), $quoi, $reference);
    $arHtml  = gabaritEmail(e($arSujet), '
      <p style="margin:0 0 14px">' . t('ar_bonjour') . '</p>
      <p style="margin:0 0 14px">' . sprintf(t('ar_texte'), e($quoi), e($reference)) . '</p>
      <p style="margin:0 0 14px">' . t('ar_urgence') . '</p>
      <p style="margin:0 0 20px">' . t('ar_signature') . '</p>
      <p style="margin:0;font-size:12px;color:#5B5D72">' . t('ar_auto') . '</p>');
    $arTexte = t('ar_bonjour') . "\n\n" . strip_tags(sprintf(t('ar_texte'), $quoi, $reference)) . "\n\n"
             . t('ar_urgence') . "\n\n" . t('ar_signature') . "\n\n" . t('ar_auto') . "\n";
    // « Répondre » sur l'accusé => la réponse arrive chez KA-I CONGO.
    envoyer($config, $email, $arSujet, $arHtml, $arTexte, $config['destinataire']);
}

repondre(true, sprintf(t('merci_' . $formulaire), $reference));
