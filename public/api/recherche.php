<?php
// Point d'entrée public. Tout le code est dans src/ (hors de la racine web) : voir docs/api.md.
declare(strict_types=1);
require dirname(__DIR__, 2) . '/src/bootstrap.php';
(new Cisei\Controleur\RicercaControleur())->gestisci();
