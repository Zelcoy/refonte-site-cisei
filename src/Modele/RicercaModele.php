<?php
declare(strict_types=1);

namespace Cisei\Modele;

/**
 * Modèle — recherche dans l'index des émigrants (table « indice »).
 *
 * Règles du site d'origine : correspondance exacte sur le nom de famille normalisé,
 * prénom facultatif (ici : début du prénom), 15 résultats par page, tri nom, prénom, année.
 */
final class RicercaModele
{
    public const PER_PAGINA = 15;

    /** Valeurs « dest » du site d'origine (et quelques alias) → sources concernées ; null = toutes. */
    public const DEST = [
        'tutti' => null, 'al' => null, 'tous' => null, '' => null,
        'br' => ['bra', 'bra2'], 'brasile' => ['bra', 'bra2'],
        'cg' => ['usa'], 'us' => ['usa'], 'usa' => ['usa'], 'stati-uniti' => ['usa'],
        'ar' => ['arg', 'arg2'], 'argentina' => ['arg', 'arg2'],
        'ca' => ['can'], 'canada' => ['can'],
        'au' => ['aus'], 'australia' => ['aus'],
        'ge' => ['ge', 'ge2'], 'genova' => ['ge', 'ge2'],
    ];

    /**
     * @param string     $cognome déjà normalisé (Nomi::norm)
     * @param string     $nome    déjà normalisé, '' = tous
     * @param array|null $fonti   codes de source, null = toutes
     * @return array{totale:int,pagina:int,pagine:int,risultati:array}
     */
    public function cerca(string $cognome, string $nome, ?array $fonti, int $pagina): array
    {
        $where = ['i.cognome_norm = ?'];
        $par = [$cognome];

        if ($nome !== '') {
            if (Database::driver() === 'mysql') {
                $where[] = "i.nome_norm LIKE ? ESCAPE '!'";
                $par[] = strtr($nome, ['!' => '!!', '%' => '!%', '_' => '!_']) . '%';
            } else {
                // préfixe sous forme d'intervalle : SQLite utilise l'index (cognome_norm, nome_norm)
                $where[] = 'i.nome_norm >= ? AND i.nome_norm < ?';
                $par[] = $nome;
                $par[] = $nome . "\u{10FFFF}";
            }
        }
        if ($fonti !== null) {
            $where[] = 'i.fonte IN (' . implode(',', array_fill(0, count($fonti), '?')) . ')';
            array_push($par, ...$fonti);
        }
        $whereSql = implode(' AND ', $where);
        $db = Database::pdo();

        $st = $db->prepare("SELECT COUNT(*) FROM indice i WHERE $whereSql");
        $st->execute($par);
        $totale = (int) $st->fetchColumn();

        $per = self::PER_PAGINA;
        $pagine = max(1, (int) ceil($totale / $per));
        $pagina = min($pagina, $pagine);
        $offset = ($pagina - 1) * $per;

        $risultati = [];
        if ($totale > 0) {
            // les fiches sans année passent après les fiches datées
            $st = $db->prepare("SELECT i.fonte, i.src_id, i.cognome, i.nome, i.eta, i.data_viaggio, i.anno, i.nave, f.luogo_registrazione
                FROM indice i LEFT JOIN fonti f ON f.code = i.fonte
                WHERE $whereSql
                ORDER BY i.cognome_norm, i.nome_norm, (i.anno IS NULL), i.anno, i.id
                LIMIT $per OFFSET $offset");
            $st->execute($par);
            $risultati = $st->fetchAll();
        }
        return ['totale' => $totale, 'pagina' => $pagina, 'pagine' => $pagine, 'risultati' => $risultati];
    }
}
