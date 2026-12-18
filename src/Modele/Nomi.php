<?php
declare(strict_types=1);

namespace Cisei\Modele;

use Normalizer;

/**
 * Modèle — normalisation des noms, identique à celle de l'index (cognome_norm, nome_norm) :
 * majuscules, sans accents, espaces réduits. « d'Angelò » → « D'ANGELO ».
 */
final class Nomi
{
    public static function norm(string $s): string
    {
        static $mappa = [
            'À' => 'A', 'Á' => 'A', 'Â' => 'A', 'Ã' => 'A', 'Ä' => 'A', 'Å' => 'A', 'Ā' => 'A', 'Ă' => 'A', 'Ą' => 'A',
            'Ç' => 'C', 'Ć' => 'C', 'Č' => 'C', 'Ĉ' => 'C', 'Ċ' => 'C', 'Ď' => 'D',
            'È' => 'E', 'É' => 'E', 'Ê' => 'E', 'Ë' => 'E', 'Ē' => 'E', 'Ė' => 'E', 'Ę' => 'E', 'Ě' => 'E',
            'Ĝ' => 'G', 'Ğ' => 'G', 'Ġ' => 'G', 'Ģ' => 'G', 'Ĥ' => 'H',
            'Ì' => 'I', 'Í' => 'I', 'Î' => 'I', 'Ï' => 'I', 'Ĩ' => 'I', 'Ī' => 'I', 'Į' => 'I', 'İ' => 'I', 'Ĵ' => 'J', 'Ķ' => 'K',
            'Ĺ' => 'L', 'Ļ' => 'L', 'Ľ' => 'L', 'Ñ' => 'N', 'Ń' => 'N', 'Ņ' => 'N', 'Ň' => 'N',
            'Ò' => 'O', 'Ó' => 'O', 'Ô' => 'O', 'Õ' => 'O', 'Ö' => 'O', 'Ō' => 'O', 'Ő' => 'O',
            'Ŕ' => 'R', 'Ř' => 'R', 'Ś' => 'S', 'Ş' => 'S', 'Š' => 'S', 'Ŝ' => 'S', 'Ţ' => 'T', 'Ť' => 'T',
            'Ù' => 'U', 'Ú' => 'U', 'Û' => 'U', 'Ü' => 'U', 'Ũ' => 'U', 'Ū' => 'U', 'Ů' => 'U', 'Ű' => 'U', 'Ų' => 'U',
            'Ŵ' => 'W', 'Ý' => 'Y', 'Ÿ' => 'Y', 'Ŷ' => 'Y', 'Ź' => 'Z', 'Ż' => 'Z', 'Ž' => 'Z',
        ];
        $s = mb_strtoupper($s, 'UTF-8');
        if (class_exists(Normalizer::class)) {
            $s = (string) preg_replace('/\p{Mn}+/u', '', (string) Normalizer::normalize($s, Normalizer::FORM_KD));
        } else {
            $s = strtr($s, $mappa);
            $s = (string) preg_replace('/\p{Mn}+/u', '', $s); // accents combinants éventuels
        }
        return trim((string) preg_replace('/\s+/u', ' ', $s));
    }
}
