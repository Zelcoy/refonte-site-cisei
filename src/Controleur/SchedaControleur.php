<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Modele\FontiModele;
use Cisei\Modele\SchedaModele;
use Cisei\Vue\JsonVue;
use Cisei\Vue\SchedaVue;
use Cisei\Vue\Testi;

/**
 * GET api/scheda.php?fonte=bra&id=516278&lang=it|fr|en|es|pt
 * → {"ok":true,"fonte":{…},"titolo":{"cognome","nome"},"sezioni":[…],"famiglia":[…],"archivio":{…}|null}
 */
final class SchedaControleur extends Controleur
{
    public function gestisci(): never
    {
        $codice = strtolower($this->param('fonte', 10));
        if (!in_array($codice, FontiModele::CODICI, true)) {
            JsonVue::errore(self::t([
                'it' => 'Fonte non valida.',
                'fr' => 'Source non valide.',
                'en' => 'Invalid source.',
                'es' => 'Fuente no válida.',
                'pt' => 'Fonte inválida.',
            ]));
        }
        $id = $this->paramInt('id', 0, 2147483647);
        if ($id === 0) {
            JsonVue::errore(self::t([
                'it' => 'Identificativo mancante.',
                'fr' => 'Identifiant manquant.',
                'en' => 'Missing identifier.',
                'es' => 'Falta el identificador.',
                'pt' => 'Identificador ausente.',
            ]));
        }

        $modele = new SchedaModele();
        $row = $modele->trova($codice, $id);
        if ($row === null) {
            JsonVue::errore(self::t([
                'it' => 'Scheda non trovata.',
                'fr' => 'Fiche introuvable.',
                'en' => 'Record not found.',
                'es' => 'Ficha no encontrada.',
                'pt' => 'Ficha não encontrada.',
            ]), 404);
        }

        $lang = self::lingua();
        $vue = new SchedaVue($lang, [$modele, 'mestiere']);
        $conf = $vue->conf($codice);

        $fonte = (new FontiModele())->trova($codice)
            ?? ['code' => $codice, 'nome' => '', 'luogo_registrazione' => '', 'periodo' => '', 'fonte' => ''];
        // mention de source de l'ASP (traduite si la langue est disponible, sinon telle quelle)
        $fonte['fonte'] = $vue->menzione($conf) ?? $fonte['fonte'];
        $fonte['luogo_registrazione'] = Testi::luogo((string) $fonte['luogo_registrazione'], $lang);

        JsonVue::invia([
            'ok' => true,
            'fonte' => array_map('strval', $fonte),
            'titolo' => $vue->titolo($conf, $row),
            'sezioni' => $vue->sezioni($conf, $row),
            'famiglia' => $vue->famiglia($this->famiglia($modele, $conf['famiglia'] ?? null, $row, $id), $codice),
            'archivio' => $vue->archivio($conf),
        ]);
    }

    /** Lignes brutes de la famille selon la source (BRA, BRA2), sinon aucune. */
    private function famiglia(SchedaModele $modele, ?string $tipo, array $row, int $id): array
    {
        if ($tipo === 'bra') {
            $col = 'famiglia_norm';
            $fam = SchedaVue::cella($row, $col);
            if (SchedaVue::vuoto($fam)) {
                $col = 'familia';
                $fam = SchedaVue::cella($row, $col);
            }
            return SchedaVue::vuoto($fam) ? [] : $modele->famigliaBra($id, $col, $fam);
        }
        if ($tipo === 'bra2') {
            $fam = SchedaVue::cella($row, 'famiglia');
            return SchedaVue::vuoto($fam) ? [] : $modele->famigliaBra2($fam, SchedaVue::cella($row, 'data_partenza'));
        }
        return [];
    }
}
