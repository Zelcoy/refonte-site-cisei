<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Modele\FontiModele;
use Cisei\Modele\SchedaModele;
use Cisei\Vue\JsonVue;
use Cisei\Vue\SchedaVue;

/**
 * GET api/scheda.php?fonte=bra&id=516278&lang=it|fr
 * → {"ok":true,"fonte":{…},"titolo":{"cognome","nome"},"sezioni":[…],"famiglia":[…],"archivio":{…}|null}
 */
final class SchedaControleur extends Controleur
{
    public function gestisci(): never
    {
        $codice = strtolower($this->param('fonte', 10));
        if (!in_array($codice, FontiModele::CODICI, true)) {
            JsonVue::errore(self::t('Fonte non valida.', 'Source non valide.'));
        }
        $id = $this->paramInt('id', 0, 2147483647);
        if ($id === 0) {
            JsonVue::errore(self::t('Identificativo mancante.', 'Identifiant manquant.'));
        }

        $modele = new SchedaModele();
        $row = $modele->trova($codice, $id);
        if ($row === null) {
            JsonVue::errore(self::t('Scheda non trovata.', 'Fiche introuvable.'), 404);
        }

        $vue = new SchedaVue(self::lingua(), [$modele, 'mestiere']);
        $conf = $vue->conf($codice);

        $fonte = (new FontiModele())->trova($codice)
            ?? ['code' => $codice, 'nome' => '', 'luogo_registrazione' => '', 'periodo' => '', 'fonte' => ''];
        $fonte['fonte'] = $conf['menzione'] ?? $fonte['fonte']; // mention de source de l'ASP, telle quelle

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
