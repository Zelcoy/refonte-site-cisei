<?php
declare(strict_types=1);

namespace Cisei\Vue;

/**
 * Vue — réponses JSON de l'API.
 * Toutes les réponses passent par ici : mêmes en-têtes, même encodage, même forme d'erreur.
 */
final class JsonVue
{
    /** Envoie la réponse et termine le script. */
    public static function invia(array $dati, int $status = 200): never
    {
        if (!headers_sent()) {
            http_response_code($status);
            header('Content-Type: application/json; charset=utf-8');
            header('X-Content-Type-Options: nosniff');
            header('Cache-Control: ' . ($status === 200 ? 'public, max-age=300' : 'no-store'));
        }
        echo json_encode($dati, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        exit;
    }

    /** Erreur : {"ok":false,"errore":"…"} avec le code HTTP voulu. */
    public static function errore(string $messaggio, int $status = 400): never
    {
        self::invia(['ok' => false, 'errore' => $messaggio], $status);
    }
}
