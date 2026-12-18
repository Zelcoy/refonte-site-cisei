<?php
/**
 * CISEI — configuration de l'API (modèle).
 *
 * Copier ce fichier en « config/config.php » puis l'adapter.
 * config.php n'est jamais commité (voir .gitignore) ; le dossier config/ est hors de la racine web.
 */
return [
    // 'sqlite' (fichier local, lecture seule) ou 'mysql'
    'driver' => 'sqlite',

    'sqlite' => [
        // Base complète (≈ 4 millions de fiches), produite par outils/import_mdb.py.
        // Exemple Windows : 'C:/Users/<vous>/cisei-base/cisei.sqlite'
        // En production, placer le fichier HORS de la racine web.
        'path' => '/chemin/vers/cisei-base/cisei.sqlite',
    ],

    // Exemple MySQL / MariaDB (mêmes tables : fonti, indice, scheda_<code>, meta)
    // 'driver' => 'mysql',
    // 'mysql' => [
    //     'host'     => 'localhost',
    //     'port'     => 3306,
    //     'dbname'   => 'cisei',
    //     'user'     => 'cisei_lecture',   // un compte qui n'a que le droit SELECT
    //     'password' => 'à-remplir',
    //     'charset'  => 'utf8mb4',
    // ],
];
