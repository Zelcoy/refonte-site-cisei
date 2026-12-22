<?php
declare(strict_types=1);

namespace Cisei\Vue;

use LogicException;

/**
 * Vue — met en forme une fiche comme les pages d'origine Dettagli_*.asp :
 * champs, ordre, libellés (etichette.php) et décodages des valeurs.
 * Seuls les champs non vides sont gardés.
 */
final class SchedaVue
{
    private array $E;

    /**
     * @param string                  $lang     it, fr, en, es ou pt (déjà vérifiée par le contrôleur)
     * @param callable(string):string $mestiere traduction d'un code de profession USA
     */
    public function __construct(private string $lang, private $mestiere)
    {
        $this->E = Testi::tutte();
    }

    /** Libellé d'un champ : italien, français (dans la conf), sinon table « etichette » ; repli sur l'italien. */
    private function etichetta(string $it, string $fr): string
    {
        return match ($this->lang) {
            'it' => $it,
            'fr' => $fr,
            default => $this->E['etichette'][$it][$this->lang] ?? $it,
        };
    }

    /** Mention de source de l'ASP dans la langue demandée, ou null si la source n'en a pas. */
    public function menzione(array $conf): ?string
    {
        $m = $conf['menzione'] ?? null;
        if (is_string($m) && isset($this->E['menzioni'][$m])) {
            $m = $this->E['menzioni'][$m];
        }
        return Testi::testo($m, $this->lang);
    }

    /** Configuration d'une source (colonnes, titre, famille, archive). */
    public function conf(string $codice): array
    {
        return $this->E['fonti'][$codice];
    }

    /** Valeur absente : vide, ou « nd » / « n.d. » comme l'affichait l'original. */
    public static function vuoto(?string $v): bool
    {
        $t = trim((string) $v);
        return $t === '' || in_array(strtolower($t), ['nd', 'n.d.', 'n.d', 'n. d.', 'n/d', '?', '??', '???', '-', '--', '_', '/'], true);
    }

    public static function cella(array $row, ?string $col): string
    {
        return $col === null ? '' : trim((string) ($row[$col] ?? ''));
    }

    /** Nom et prénom affichés en titre. */
    public function titolo(array $conf, array $row): array
    {
        $t = $conf['titolo'];
        $titolo = ['cognome' => self::cella($row, $t[0]), 'nome' => self::cella($row, $t[1])];
        // « nd » (non disponible dans le registre) ne fait pas partie du nom
        $titolo = array_map(static fn($s) => self::vuoto($s) ? '' : $s, $titolo);
        if (($t[2] ?? '') === 'maiuscolo') {
            $titolo = array_map(static fn($s) => mb_strtoupper($s, 'UTF-8'), $titolo);
        }
        return $titolo;
    }

    /** Les deux sections : « Scheda dell'emigrante » puis « Altre informazioni disponibili ». */
    public function sezioni(array $conf, array $row): array
    {
        $sezioni = [];
        foreach ($conf['sezioni'] as $i => $campiConf) {
            $campi = [];
            foreach ($campiConf as $c) {
                [$col, $it, $fr] = $c;
                $fn = $c[3] ?? null;
                $val = $fn === null ? self::cella($row, $col) : $this->trasforma($fn, $col, $row);
                if (self::vuoto($val)) {
                    continue;
                }
                // seules les valeurs décodées par l'ASP se traduisent, jamais les valeurs du registre
                if ($fn !== null && isset($this->E['valori'][$this->lang][$val])) {
                    $val = $this->E['valori'][$this->lang][$val];
                }
                $campi[] = ['etichetta' => $this->etichetta($it, $fr), 'valore' => $val];
            }
            if ($campi) {
                $titoli = $this->E['sezioni'][$this->lang] ?? $this->E['sezioni']['it'];
                $sezioni[] = ['titolo' => $titoli[$i] ?? $this->E['sezioni']['it'][$i], 'campi' => $campi];
            }
        }
        return $sezioni;
    }

    /** Membres de la famille ; une « famille » d'une seule personne n'est pas affichée. */
    public function famiglia(array $righe, string $codice): array
    {
        if (count($righe) < 2) {
            return [];
        }
        return array_map(static fn($r) => [
            'cognome' => trim((string) $r['c']),
            'nome' => trim((string) $r['n']),
            'eta' => trim((string) $r['e']),
            'parentela' => trim((string) $r['p']),
            'fonte' => $codice,
            'src_id' => (int) $r['src_id'],
        ], $righe);
    }

    /** Description d'archive (texte de l'ASP), ou null. */
    public function archivio(array $conf): ?array
    {
        $a = $conf['archivio'] ?? null;
        if (is_string($a)) {
            $a = $this->E['archivi'][$a];
        }
        if (!is_array($a)) {
            return null;
        }
        $voci = [];
        foreach ($this->E['archivio_voci'] as $k => $lab) {
            if (isset($a[$k])) {
                $voci[] = ['etichetta' => Testi::testo($lab, $this->lang), 'valore' => Testi::testo($a[$k], $this->lang)];
            }
        }
        return ['titolo' => $a['titolo'], 'voci' => $voci];
    }

    /** Décodages repris des ASP. Retourne '' pour « ne pas afficher ». */
    private function trasforma(string $fn, ?string $col, array $row): string
    {
        $v = self::cella($row, $col);
        $up = mb_strtoupper($v, 'UTF-8');
        switch ($fn) {
            case 'sesso':
                return ['M' => 'MASCHILE', 'F' => 'FEMMINILE'][$up] ?? $v;
            case 'eta_1_99':
                return (is_numeric($v) && (float) $v >= 1 && (float) $v <= 99) ? $v : '';
            case 'usa_origine':
                return $up === 'U' ? '' : $v;
            case 'usa_mestiere':
                return ($v === '' || $v === '0') ? '' : ($this->mestiere)($v);
            case 'usa_rotta':
                return $this->E['usa_rotta'][$v] ?? $v;
            case 'usa_stato_civile':
                return ['M' => 'SPOSATO', 'Y' => 'SPOSATO', 'S' => 'NON SPOSATO', 'W' => 'VEDOVO'][$up] ?? $up;
            case 'si_no':
                return ['N' => 'NO', 'Y' => 'SI'][$up] ?? $v;
            case 'usa_relation':
                return $this->E['usa_relation'][$v] ?? $v;
            case 'usa_transcode':
                return $this->E['usa_transcode'][$up] ?? $v;
            case 'min2':
                return mb_strlen($v, 'UTF-8') < 2 ? '' : $v;
            case 'bra_nazionalita':
                return (str_contains($up, 'IT') || str_contains($up, '16')) ? 'ITALIANA' : $up;
            case 'bra_stato_civile':
                if (mb_strlen($up, 'UTF-8') < 2) {
                    return '';
                }
                return ['C' => 'SPOSATO', 'S' => 'NON SPOSATO', 'V' => 'VEDOVO', 'N' => ''][$up[0]] ?? $up;
            case 'maiuscolo':
                return $up;
            case 'ge_data_evento':
                $g = self::cella($row, 'giorno');
                $m = self::cella($row, 'mese');
                $a = self::cella($row, 'anno');
                return ($g !== '' && $m !== '' && $a !== '') ? "$g/$m/$a" : '';
            case 'ge_luogo_nascita':
                $orig = self::cella($row, 'luogo_nascita');
                if (self::vuoto($v)) {
                    return $orig;
                }
                return (!self::vuoto($orig) && $orig !== $v) ? "$v [ $orig ]" : $v;
        }
        throw new LogicException("Transformation inconnue : $fn");
    }
}
