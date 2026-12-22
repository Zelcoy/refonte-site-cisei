<?php
declare(strict_types=1);

namespace Cisei\Vue;

/**
 * Vue — accès aux libellés de etichette.php (chargés une seule fois par requête).
 * Partout : si un texte manque dans la langue demandée, on rend le texte italien.
 * (Pas de classe « Etichette » : sous Windows, Etichette.php et etichette.php sont le même fichier.)
 */
final class Testi
{
    private static ?array $E = null;

    /** Tout le fichier etichette.php. */
    public static function tutte(): array
    {
        return self::$E ??= require __DIR__ . '/etichette.php';
    }

    /**
     * Texte multilingue : soit une chaîne (identique dans toutes les langues),
     * soit ['it' => …, 'fr' => …, …] ; repli sur l'italien.
     */
    public static function testo(string|array|null $t, string $lang): ?string
    {
        if ($t === null || is_string($t)) {
            return $t;
        }
        return $t[$lang] ?? $t['it'] ?? null;
    }

    /** Lieu d'enregistrement d'une source (« Stati Uniti », « Genova »…) dans la langue demandée. */
    public static function luogo(string $v, string $lang): string
    {
        return self::tutte()['luoghi'][trim($v)][$lang] ?? $v;
    }
}
