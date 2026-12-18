<?php
declare(strict_types=1);

namespace Cisei\Controleur;

use Cisei\Modele\FontiModele;
use Cisei\Vue\JsonVue;

/**
 * GET api/stato.php
 * → {"ok":true,"totale":N,"fonti":[{"code","nome","luogo_registrazione","periodo","fonte","righe"}]}
 * Sert aussi aux pages à savoir si la base est disponible (sinon elles restent en mode démo).
 */
final class StatoControleur extends Controleur
{
    public function gestisci(): never
    {
        $modele = new FontiModele();
        $fonti = $modele->elenco();
        JsonVue::invia(['ok' => true, 'totale' => $modele->totale($fonti), 'fonti' => $fonti]);
    }
}
