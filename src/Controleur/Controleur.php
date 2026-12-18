<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Vue\JsonVue;

/**
 * Contrôleur de base : lit et vérifie les paramètres de la requête, choisit la langue.
 * Chaque point d'entrée (public/api/*.php) appelle un contrôleur, qui interroge un Modèle
 * puis confie la réponse à une Vue.
 */
abstract class Controleur
{
    public function __construct()
    {
        if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', ['GET', 'HEAD'], true)) {
            header('Allow: GET, HEAD');
            JsonVue::errore('Method not allowed', 405);
        }
    }

    /** Traite la requête et envoie la réponse. */
    abstract public function gestisci(): never;

    /** Langue de la réponse : « fr » ou « it » (par défaut). */
    public static function lingua(): string
    {
        $l = $_GET['lang'] ?? 'it';
        return (is_string($l) && strtolower($l) === 'fr') ? 'fr' : 'it';
    }

    /** Le message dans la langue demandée. */
    public static function t(string $it, string $fr): string
    {
        return self::lingua() === 'fr' ? $fr : $it;
    }

    /** Paramètre texte, borné en longueur ; refuse les tableaux (?x[]=…) et l'UTF-8 invalide. */
    protected function param(string $nome, int $max): string
    {
        $v = $_GET[$nome] ?? '';
        if (!is_string($v) || !mb_check_encoding($v = trim($v), 'UTF-8')) {
            JsonVue::errore(self::t("Parametro non valido: $nome", "Paramètre non valide : $nome"));
        }
        if (mb_strlen($v, 'UTF-8') > $max) {
            JsonVue::errore(self::t("Parametro troppo lungo: $nome", "Paramètre trop long : $nome"));
        }
        return $v;
    }

    /** Entier positif (chiffres seulement), ou $defaut si absent. */
    protected function paramInt(string $nome, int $defaut, int $max): int
    {
        $v = $this->param($nome, 10);
        if ($v === '') {
            return $defaut;
        }
        if (!ctype_digit($v) || (int) $v < 1 || (int) $v > $max) {
            JsonVue::errore(self::t("Parametro non valido: $nome", "Paramètre non valide : $nome"));
        }
        return (int) $v;
    }
}
