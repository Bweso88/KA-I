<?php
/**
 * KA-I CONGO — Configuration de l'envoi des e-mails des formulaires.
 *
 * MODE D'EMPLOI
 *   1. Copier ce fichier sous le nom  config.php  (dans le même dossier, sur le serveur).
 *   2. Renseigner le mot de passe de la boîte contact@ka-icongo.com (celui défini dans IONOS > E-mail).
 *   3. Envoyer config.php sur le serveur, à côté de contact.php.
 *
 * config.php n'est jamais enregistré dans Git (.gitignore) : le mot de passe ne quitte pas le serveur.
 * Sans config.php (ou sans mot de passe), le site envoie quand même via mail() de PHP, mais les
 * e-mails ont alors plus de risques d'arriver dans les indésirables.
 */

return [
    // Adresse qui reçoit les demandes de devis et les messages de contact.
    'destinataire' => 'contact@ka-icongo.com',

    // Envoi SMTP authentifié via la boîte e-mail IONOS (recommandé).
    'smtp' => [
        'hote'         => 'smtp.ionos.fr',          // IONOS France. Autres pays : smtp.ionos.com, smtp.ionos.de…
        'port'         => 587,                      // 587 + 'tls'  (ou 465 + 'ssl')
        'securite'     => 'tls',
        'utilisateur'  => 'contact@ka-icongo.com',  // adresse e-mail complète
        'mot_de_passe' => '',                       // <-- à compléter dans config.php
    ],

    // Envoyer un accusé de réception automatique au visiteur (true / false).
    'accuse_reception' => true,
];
