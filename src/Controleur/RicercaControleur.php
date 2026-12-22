<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Modele\Nomi;
use Cisei\Modele\RicercaModele;
use Cisei\Vue\JsonVue;
use Cisei\Vue\Testi;

/**
 * GET api/recherche.php?cognome=ROSSI&nome=&dest=tutti&pagina=1[&lang=it|fr|en|es|pt]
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
            JsonVue::errore(self::t([
                'it' => 'Inserire il cognome (almeno 2 caratteri).',
                'fr' => 'Indiquez le nom de famille (au moins 2 caractères).',
                'en' => 'Enter the last name (at least 2 characters).',
                'es' => 'Ingrese el apellido (al menos 2 caracteres).',
                'pt' => 'Informe o sobrenome (pelo menos 2 caracteres).',
            ]));
        }
        if (!array_key_exists($dest, RicercaModele::DEST)) {
            JsonVue::errore(self::t([
                'it' => 'Destinazione non valida.',
                'fr' => 'Destination non valide.',
                'en' => 'Invalid destination.',
                'es' => 'Destino no válido.',
                'pt' => 'Destino inválido.',
            ]));
        }
        $lang = self::lingua();

        $r = (new RicercaModele())->cerca($cognome, $nome, RicercaModele::DEST[$dest], $pagina);

        JsonVue::invia([
            'ok' => true,
            'totale' => $r['totale'],
            'pagina' => $r['pagina'],
            'per_pagina' => RicercaModele::PER_PAGINA,
            'pagine' => $r['pagine'],
            'risultati' => array_map(static fn($x) => [ // seul le lieu d'enregistrement (libellé de la source) se traduit
                'fonte' => $x['fonte'],
                'src_id' => (int) $x['src_id'],
                'cognome' => (string) $x['cognome'],
                'nome' => (string) $x['nome'],
                'eta' => (string) $x['eta'],
                'data_viaggio' => (string) $x['data_viaggio'],
                'anno' => $x['anno'] === null ? null : (int) $x['anno'],
                'nave' => (string) $x['nave'],
                'luogo_registrazione' => Testi::luogo((string) $x['luogo_registrazione'], $lang),
            ], $r['risultati']),
        ]);
    }
}
