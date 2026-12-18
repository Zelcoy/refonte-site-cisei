<?php
declare(strict_types=1);

namespace Cisei\Modele;

/**
 * Modèle — les neuf sources (registres) de l'archive et le total des fiches.
 */
final class FontiModele
{
    /** Liste blanche des codes de source, dans l'ordre d'affichage. */
    public const CODICI = ['usa', 'arg', 'arg2', 'bra', 'bra2', 'can', 'aus', 'ge', 'ge2'];

    /** Toutes les sources connues, dans l'ordre de CODICI. */
    public function elenco(): array
    {
        $ordine = array_flip(self::CODICI);
        $fonti = [];
        foreach (Database::pdo()->query('SELECT code, nome, luogo_registrazione, periodo, fonte, righe FROM fonti') as $r) {
            if (!isset($ordine[$r['code']])) {
                continue;
            }
            $r['righe'] = $r['righe'] === null ? null : (int) $r['righe'];
            $fonti[] = $r;
        }
        usort($fonti, static fn($a, $b) => $ordine[$a['code']] <=> $ordine[$b['code']]);
        return $fonti;
    }

    /** Une source, ou null. */
    public function trova(string $codice): ?array
    {
        $st = Database::pdo()->prepare('SELECT code, nome, luogo_registrazione, periodo, fonte FROM fonti WHERE code = ?');
        $st->execute([$codice]);
        return $st->fetch() ?: null;
    }

    /** Total inscrit par l'import dans « meta », sinon la somme des sources. */
    public function totale(array $fonti): int
    {
        $st = Database::pdo()->prepare('SELECT valore FROM meta WHERE chiave = ?');
        foreach (['righe_totali', 'totale', 'total'] as $chiave) {
            $st->execute([$chiave]);
            $v = $st->fetchColumn();
            if ($v !== false && is_numeric($v)) {
                return (int) $v;
            }
        }
        return array_sum(array_map(static fn($f) => (int) $f['righe'], $fonti));
    }
}
