<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Modele\Nomi;
use Cisei\Modele\RicercaModele;
use Cisei\Vue\JsonVue;

/**
 * GET api/recherche.php?cognome=ROSSI&nome=&dest=tutti&pagina=1[&lang=fr]
 * → {"ok":true,"totale":N,"pagina":1,"per_pagina":15,"pagine":P,"risultati":[…]}
 * Nom de famille obligatoire (2 caractères minimum), comme sur le site d'origine.
 */
final class RicercaControleur extends Controleur
{
    public function gestisci(): never
    {
        $cognome = Nomi::norm($this->param('cognome', 60));
        $nome = Nomi::norm($this->param('nome', 60));
        $dest = strtolower($this->param('dest', 20));
        $pagina = $this->paramInt('pagina', 1, 100000);

        if (mb_strlen($cognome, 'UTF-8') < 2) {
            JsonVue::errore(self::t(
                'Inserire il cognome (almeno 2 caratteri).',
                'Indiquez le nom de famille (au moins 2 caractères).'
            ));
        }
        if (!array_key_exists($dest, RicercaModele::DEST)) {
            JsonVue::errore(self::t('Destinazione non valida.', 'Destination non valide.'));
        }

        $r = (new RicercaModele())->cerca($cognome, $nome, RicercaModele::DEST[$dest], $pagina);

        JsonVue::invia([
            'ok' => true,
            'totale' => $r['totale'],
            'pagina' => $r['pagina'],
            'per_pagina' => RicercaModele::PER_PAGINA,
            'pagine' => $r['pagine'],
            'risultati' => array_map(static fn($x) => [
                'fonte' => $x['fonte'],
                'src_id' => (int) $x['src_id'],
                'cognome' => (string) $x['cognome'],
                'nome' => (string) $x['nome'],
                'eta' => (string) $x['eta'],
                'data_viaggio' => (string) $x['data_viaggio'],
                'anno' => $x['anno'] === null ? null : (int) $x['anno'],
                'nave' => (string) $x['nave'],
                'luogo_registrazione' => (string) $x['luogo_registrazione'],
            ], $r['risultati']),
        ]);
    }
}
