// =============================================================================
// COUCHE DONNEES — Codes de deverrouillage (controle par l'enseignant)
// =============================================================================
// Modele d'usage : l'enseignant explique une section en classe (seance de cours),
// puis donne ORALEMENT le code de cette section. Les eleves saisissent le code
// pour debloquer la section et s'entrainer. A la fin, l'enseignant donne le code
// du test final (epreuve notee).
//
// >>> L'ENSEIGNANT PEUT MODIFIER TOUS LES CODES CI-DESSOUS <<<
// Conseils : des codes faciles a dire a voix haute, et a changer d'une annee/classe
// a l'autre. Les codes sont insensibles a la casse, aux espaces et aux tirets
// (ex. "vocab 12", "Vocab-12" et "VOCAB12" fonctionnent tous).
//
// Limite honnete : l'application est 100% statique (pas de serveur). Les codes
// vivent donc cote navigateur ; ils servent a organiser la classe, pas a une
// securite forte. Le panneau enseignant qui les affiche est protege par le
// CODE_ENSEIGNANT pour ne pas les reveler aux eleves.

export const CODES = {
  vocabulaire: 'VOCAB12',
  cos_sin_tan: 'RATIO34',
  longueur: 'COTE56',
  angle: 'ANGLE78',
  relations: 'CERCLE21',
  valeurs_remarquables: 'EXACT43',
  complementaires: 'DUO65',
  test_final: 'EXAMEN90',
};

// Code maitre de l'enseignant (acces au panneau qui liste tous les codes).
export const CODE_ENSEIGNANT = 'PROF2026';
