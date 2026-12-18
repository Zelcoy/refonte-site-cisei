<?php
declare(strict_types=1);

namespace Cisei\Modele;

use InvalidArgumentException;
use PDO;
use RuntimeException;

/**
 * Modèle — connexion à la base (SQLite en local, MySQL en production).
 * Le choix se fait dans config/config.php ; le reste du code ne change pas.
 */
final class Database
{
    private static ?PDO $pdo = null;
    private static ?array $config = null;
    /** @var array<string,bool> */
    private static array $tabelle = [];

    /** Lit config/config.php (une seule fois). */
    public static function config(): array
    {
        if (self::$config === null) {
            if (!is_file(CISEI_CONFIG)) {
                throw new RuntimeException('config/config.php manquant : copier config/config.example.php');
            }
            $cfg = require CISEI_CONFIG;
            if (!is_array($cfg)) {
                throw new RuntimeException('config/config.php doit retourner un tableau');
            }
            self::$config = $cfg;
        }
        return self::$config;
    }

    /** Connexion PDO partagée. SQLite est ouvert en lecture seule : l'API n'écrit jamais. */
    public static function pdo(): PDO
    {
        if (self::$pdo !== null) {
            return self::$pdo;
        }
        $cfg = self::config();
        $opt = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_TIMEOUT => 5,
        ];
        $driver = $cfg['driver'] ?? 'sqlite';
        if ($driver === 'sqlite') {
            $path = (string) ($cfg['sqlite']['path'] ?? '');
            if ($path === '' || !is_file($path)) {
                throw new RuntimeException("Base SQLite introuvable : $path");
            }
            $nuovo = class_exists('Pdo\Sqlite');
            $opt[$nuovo ? \Pdo\Sqlite::ATTR_OPEN_FLAGS : PDO::SQLITE_ATTR_OPEN_FLAGS]
                = $nuovo ? \Pdo\Sqlite::OPEN_READONLY : PDO::SQLITE_OPEN_READONLY;
            self::$pdo = new PDO('sqlite:' . $path, null, null, $opt);
        } elseif ($driver === 'mysql') {
            $m = $cfg['mysql'] ?? [];
            $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s',
                $m['host'] ?? 'localhost', (int) ($m['port'] ?? 3306), $m['dbname'] ?? '', $m['charset'] ?? 'utf8mb4');
            self::$pdo = new PDO($dsn, $m['user'] ?? '', $m['password'] ?? '', $opt);
        } else {
            throw new RuntimeException("Driver inconnu : $driver");
        }
        return self::$pdo;
    }

    public static function driver(): string
    {
        return self::pdo()->getAttribute(PDO::ATTR_DRIVER_NAME);
    }

    /** Cite un nom de table ou de colonne. Uniquement pour des noms contrôlés (liste blanche). */
    public static function id(string $nome): string
    {
        if (!preg_match('/^[A-Za-z_][A-Za-z0-9_]*$/', $nome)) {
            throw new InvalidArgumentException("Identifiant refusé : $nome");
        }
        return self::driver() === 'mysql' ? "`$nome`" : "\"$nome\"";
    }

    /** La table existe-t-elle ? (ex. « mestieri », facultative) */
    public static function tabellaEsiste(string $nome): bool
    {
        if (!array_key_exists($nome, self::$tabelle)) {
            $sql = self::driver() === 'mysql'
                ? 'SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?'
                : "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?";
            $st = self::pdo()->prepare($sql);
            $st->execute([$nome]);
            self::$tabelle[$nome] = (bool) $st->fetchColumn();
        }
        return self::$tabelle[$nome];
    }
}
