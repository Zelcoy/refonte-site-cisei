<?php
/**
 * CISEI — démarrage commun des points d'entrée de l'API (public/api/*.php).
 *
 * - charge automatiquement les classes de src/ (Cisei\Modele\…, Cisei\Vue\…, Cisei\Controleur\…) ;
 * - n'affiche jamais d'erreur PHP : tout part dans error_log, l'utilisateur reçoit un message générique.
 *
 * Ce dossier n'est pas dans la racine web : il n'est jamais servi directement.
 */
declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

const CISEI_SRC = __DIR__;
define('CISEI_CONFIG', dirname(__DIR__) . '/config/config.php');

// Cisei\Modele\Database → src/Modele/Database.php
spl_autoload_register(static function (string $classe): void {
    if (!str_starts_with($classe, 'Cisei\\')) {
        return;
    }
    $file = CISEI_SRC . '/' . str_replace('\\', '/', substr($classe, 6)) . '.php';
    if (is_file($file)) {
        require $file;
    }
});

// Une alerte PHP devient une exception, rattrapée ci-dessous.
set_error_handler(static function (int $no, string $msg, string $file, int $line): bool {
    if (!(error_reporting() & $no)) {
        return false;
    }
    throw new ErrorException($msg, 0, $no, $file, $line);
});

set_exception_handler(static function (Throwable $e): void {
    error_log('[CISEI API] ' . get_class($e) . ': ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    \Cisei\Vue\JsonVue::errore(\Cisei\Controleur\Controleur::t([
        'it' => 'Errore interno del server. Riprovare più tardi.',
        'fr' => 'Erreur interne du serveur. Veuillez réessayer plus tard.',
        'en' => 'Internal server error. Please try again later.',
        'es' => 'Error interno del servidor. Vuelva a intentarlo más tarde.',
        'pt' => 'Erro interno do servidor. Tente novamente mais tarde.',
    ]), 500);
});
