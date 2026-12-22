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

    /** Langues de l'API : italien (par défaut, fait foi), français, anglais, espagnol, portugais du Brésil. */
    public const LINGUE = ['it', 'fr', 'en', 'es', 'pt'];

    /**
     * Langue de la réponse, lue dans ?lang= : it, fr, en, es ou pt.
     * On accepte aussi une variante régionale (« pt-BR », « en_US ») ; tout le reste → « it ».
     */
    public static function lingua(): string
    {
        $l = $_GET['lang'] ?? 'it';
        if (!is_string($l) || !preg_match('/^([a-z]{2})(?:[-_][a-z0-9]{2,8})?$/i', trim($l), $m)) {
            return 'it';
        }
        $l = strtolower($m[1]);
        return in_array($l, self::LINGUE, true) ? $l : 'it';
    }

    /**
     * Le message dans la langue demandée, repli sur l'italien s'il manque.
     * @param array<string,string> $m ['it' => …, 'fr' => …, 'en' => …, 'es' => …, 'pt' => …]
     */
    public static function t(array $m): string
    {
        return $m[self::lingua()] ?? $m['it'];
    }

    /** Paramètre texte, borné en longueur ; refuse les tableaux (?x[]=…) et l'UTF-8 invalide. */
    protected function param(string $nome, int $max): string
    {
        $v = $_GET[$nome] ?? '';
        if (!is_string($v) || !mb_check_encoding($v = trim($v), 'UTF-8')) {
            JsonVue::errore(self::t(self::nonValido($nome)));
        }
        if (mb_strlen($v, 'UTF-8') > $max) {
            JsonVue::errore(self::t([
                'it' => "Parametro troppo lungo: $nome",
                'fr' => "Paramètre trop long : $nome",
                'en' => "Parameter too long: $nome",
                'es' => "Parámetro demasiado largo: $nome",
                'pt' => "Parâmetro longo demais: $nome",
            ]));
        }
        return $v;
    }

    /** « Paramètre non valide » dans toutes les langues. */
    private static function nonValido(string $nome): array
    {
        return [
            'it' => "Parametro non valido: $nome",
            'fr' => "Paramètre non valide : $nome",
            'en' => "Invalid parameter: $nome",
            'es' => "Parámetro no válido: $nome",
            'pt' => "Parâmetro inválido: $nome",
        ];
    }

    /** Entier positif (chiffres seulement), ou $defaut si absent. */
    protected function paramInt(string $nome, int $defaut, int $max): int
    {
        $v = $this->param($nome, 10);
        if ($v === '') {
            return $defaut;
        }
        if (!ctype_digit($v) || (int) $v < 1 || (int) $v > $max) {
            JsonVue::errore(self::t(self::nonValido($nome)));
        }
        return (int) $v;
    }
}
