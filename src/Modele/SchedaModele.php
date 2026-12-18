<?php
declare(strict_types=1);

namespace Cisei\Modele;

use Throwable;

/**
 * Modèle — une fiche complète (table scheda_<source>), sa famille et les codes de profession.
 */
final class SchedaModele
{
    /** La ligne d'origine, colonnes en minuscules, ou null. $codice doit être en liste blanche. */
    public function trova(string $codice, int $id): ?array
    {
        $st = Database::pdo()->prepare('SELECT * FROM ' . Database::id('scheda_' . $codice) . ' WHERE src_id = ?');
        $st->execute([$id]);
        $row = $st->fetch();
        return $row ? array_change_key_case($row, CASE_LOWER) : null;
    }

    /**
     * Famille BRA (São Paulo) : même numéro de famille parmi les fiches voisines,
     * comme l'ASP d'origine (50 fiches, de id-19 à id+30).
     */
    public function famigliaBra(int $id, string $colonna, string $famiglia): array
    {
        $q = [Database::class, 'id'];
        $st = Database::pdo()->prepare('SELECT src_id, ' . $q('sobrenome') . ' AS c, ' . $q('nome') . ' AS n, '
            . $q('idade') . ' AS e, ' . $q('parentesco') . ' AS p FROM ' . $q('scheda_bra')
            . ' WHERE src_id BETWEEN ? AND ? AND ' . $q($colonna) . ' = ? ORDER BY src_id');
        $st->execute([$id - 19, $id + 30, $famiglia]);
        return $st->fetchAll();
    }

    /** Famille BRA2 (Santos) : même numéro de famille et même date de départ. */
    public function famigliaBra2(string $famiglia, string $data): array
    {
        $q = [Database::class, 'id'];
        $condData = $data === ''
            ? '(' . $q('data_partenza') . ' IS NULL OR ' . $q('data_partenza') . " = '')"
            : $q('data_partenza') . ' = ?';
        $st = Database::pdo()->prepare('SELECT src_id, ' . $q('cognome') . ' AS c, ' . $q('nome') . ' AS n, '
            . $q('eta') . ' AS e, ' . $q('parentela') . ' AS p FROM ' . $q('scheda_bra2')
            . ' WHERE ' . $q('famiglia') . " = ? AND $condData ORDER BY src_id LIMIT 60");
        $st->execute($data === '' ? [$famiglia] : [$famiglia, $data]);
        return $st->fetchAll();
    }

    /** Profession USA : table « mestieri » (codici.mdb) si elle a été importée, sinon le code brut. */
    public function mestiere(string $codice): string
    {
        foreach (['mestieri', 'codici_mestieri'] as $tab) {
            if (!Database::tabellaEsiste($tab)) {
                continue;
            }
            try {
                $st = Database::pdo()->prepare('SELECT mestiere, traduzione FROM ' . Database::id($tab) . ' WHERE codice = ?');
                $st->execute([ctype_digit($codice) ? (int) $codice : $codice]);
                if ($m = $st->fetch()) {
                    $m = array_change_key_case($m, CASE_LOWER);
                    $mest = trim((string) $m['mestiere']);
                    $trad = trim((string) $m['traduzione']);
                    if ($mest !== '') {
                        return $trad !== '' ? "$mest ($trad)" : $mest;
                    }
                }
            } catch (Throwable $e) {
                error_log('[CISEI API] mestieri : ' . $e->getMessage());
            }
            break;
        }
        return $codice;
    }
}
