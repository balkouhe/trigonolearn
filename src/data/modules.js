// =============================================================================
// COUCHE DONNEES — Metadonnees des modules + contenu des cours
// =============================================================================
// Les 7 modules de cours (dans l'ordre pedagogique) + le test final.
// `cours` decrit le contenu sous forme de "blocs" rendus par <CoursBlocs/>.
//   Types de blocs : paragraphe | formulesSombres | memo | note | exemple | liste
//   `interactif` : nom du schema SVG manipulable affiche dans le cours.

export const MODULES = [
  // -------------------------------------------------------------------- 1
  {
    cle: 'vocabulaire',
    n: 1,
    titre: 'Vocabulaire du triangle',
    desc: 'Hypoténuse, côté opposé, adjacent.',
    interactif: 'triangleVocabulaire',
    cours: {
      titre: 'Le vocabulaire du triangle rectangle',
      intro:
        'Avant de calculer quoi que ce soit, il faut savoir **nommer les côtés**. Dans un triangle rectangle, chaque côté a un nom précis — et ce nom dépend de l’angle que l’on regarde.',
      blocs: [
        {
          type: 'liste',
          items: [
            "**L’hypoténuse** : le plus grand côté, toujours en face de l’angle droit. Elle ne change jamais.",
            "**Le côté opposé** à un angle : le côté situé *en face* de cet angle.",
            "**Le côté adjacent** à un angle : le côté qui *touche* cet angle (avec l’hypoténuse).",
          ],
        },
        {
          type: 'note',
          ton: 'brand',
          titre: 'À retenir',
          texte:
            "L’hypoténuse est fixe. Mais opposé et adjacent **s’échangent** selon l’angle aigu que l’on choisit. Clique sur un angle du schéma pour le voir.",
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 2
  {
    cle: 'cos_sin_tan',
    n: 2,
    titre: 'Cosinus, sinus, tangente',
    desc: 'Découvre SOH-CAH-TOA.',
    interactif: 'triangleCurseur',
    cours: {
      titre: 'Cosinus, sinus, tangente',
      intro:
        'Dans un triangle rectangle, ces trois rapports relient un angle aigu à deux de ses côtés. Pour t’en souvenir, un seul mot magique : **SOH-CAH-TOA**.',
      blocs: [
        {
          type: 'formulesSombres',
          titre: 'Les trois rapports',
          lignes: [
            { nom: 'cos x', nomCouleur: '#A5B4FC', num: 'adjacent', numCouleur: '#C7D2FE', den: 'hypoténuse', denCouleur: '#ffffff' },
            { nom: 'sin x', nomCouleur: '#6EE7B7', num: 'opposé', numCouleur: '#A7F3D0', den: 'hypoténuse', denCouleur: '#ffffff' },
            { nom: 'tan x', nomCouleur: '#FDA4AF', num: 'opposé', numCouleur: '#A7F3D0', den: 'adjacent', denCouleur: '#C7D2FE' },
          ],
        },
        {
          type: 'memo',
          items: [
            { sigle: 'SOH', sous: 'Sin = Opp ⁄ Hyp', ton: 'ok' },
            { sigle: 'CAH', sous: 'Cos = Adj ⁄ Hyp', ton: 'brand' },
            { sigle: 'TOA', sous: 'Tan = Opp ⁄ Adj', ton: 'bad' },
          ],
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 3
  {
    cle: 'longueur',
    n: 3,
    titre: 'Calculer une longueur',
    desc: 'Trouve un côté manquant.',
    interactif: 'triangleCurseur',
    cours: {
      titre: 'Calculer une longueur',
      intro:
        'Quand on connaît **un angle et un côté**, on peut retrouver un autre côté. Tout l’art est de **choisir le bon rapport** (cos, sin ou tan) selon les côtés en jeu.',
      blocs: [
        {
          type: 'liste',
          items: [
            'Tu connais **adjacent + hypoténuse** → utilise **cosinus**.',
            'Tu connais **opposé + hypoténuse** → utilise **sinus**.',
            'Tu connais **opposé + adjacent** → utilise **tangente**.',
          ],
        },
        {
          type: 'exemple',
          titre: 'Exemple',
          texte:
            'Angle = 30°, hypoténuse = 8 cm, on cherche l’adjacent.\ncos(30°) = adjacent ⁄ 8, donc adjacent = 8 × cos(30°) ≈ **6,9 cm**.',
        },
        {
          type: 'note',
          ton: 'brand',
          titre: 'Calculatrice',
          texte:
            'Vérifie que ta calculatrice est en mode **DEG** (degrés), pas en radians, avant tout calcul de trigonométrie.',
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 4
  {
    cle: 'angle',
    n: 4,
    titre: 'Calculer un angle',
    desc: 'Utilise les fonctions inverses.',
    interactif: 'triangleCurseur',
    cours: {
      titre: 'Calculer un angle',
      intro:
        'Cette fois on connaît **deux côtés** et on cherche l’angle. On utilise les **fonctions inverses** : arccos, arcsin, arctan (touches cos⁻¹, sin⁻¹, tan⁻¹).',
      blocs: [
        {
          type: 'liste',
          items: [
            'À partir de **adjacent ⁄ hypoténuse** → angle = **arccos**(…).',
            'À partir de **opposé ⁄ hypoténuse** → angle = **arcsin**(…).',
            'À partir de **opposé ⁄ adjacent** → angle = **arctan**(…).',
          ],
        },
        {
          type: 'exemple',
          titre: 'Exemple',
          texte:
            'opposé = 3, adjacent = 7, on cherche l’angle.\ntan(angle) = 3 ⁄ 7, donc angle = arctan(3⁄7) ≈ **23°**.',
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 5
  {
    cle: 'relations',
    n: 5,
    titre: 'Les relations',
    desc: 'cos²x + sin²x = 1 sur le cercle.',
    interactif: 'cercleTrigo',
    cours: {
      titre: 'La relation cos²x + sin²x = 1',
      intro:
        'Sur un cercle de rayon 1, déplace le point. Le cosinus et le sinus changent sans arrêt… mais leur carré additionné donne **toujours 1**. C’est le théorème de Pythagore caché dans le cercle.',
      blocs: [
        {
          type: 'note',
          ton: 'ok',
          titre: 'Deux relations à connaître',
          texte:
            'Pour tout angle aigu x : **cos²x + sin²x = 1** et **tan x = sin x ⁄ cos x**.',
        },
        {
          type: 'exemple',
          titre: 'Exemple',
          texte:
            'Si cos(x) = 0,6, alors sin²x = 1 − 0,36 = 0,64, donc sin(x) = **0,8**.',
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 6
  {
    cle: 'valeurs_remarquables',
    n: 6,
    titre: 'Valeurs remarquables',
    desc: '30°, 45°, 60° par cœur.',
    interactif: 'tableauRemarquable',
    cours: {
      titre: 'Les valeurs remarquables',
      intro:
        'Certains angles reviennent tout le temps : **0°, 30°, 45°, 60°, 90°**. Leurs cos, sin et tan ont des valeurs exactes qu’il faut connaître par cœur. Clique sur une case du tableau pour voir le triangle correspondant.',
      blocs: [
        {
          type: 'liste',
          items: [
            'Le triangle **30°-60°-90°** vient d’un triangle équilatéral coupé en deux.',
            'Le triangle **45°-45°-90°** est un demi-carré : opposé = adjacent, donc tan(45°) = 1.',
          ],
        },
      ],
    },
  },

  // -------------------------------------------------------------------- 7
  {
    cle: 'complementaires',
    n: 7,
    titre: 'Angles complémentaires',
    desc: 'cos(90°−x) = sin(x).',
    interactif: 'triangleCurseur',
    cours: {
      titre: 'Les angles complémentaires',
      intro:
        'Deux angles sont **complémentaires** quand leur somme vaut **90°**. Dans un triangle rectangle, les deux angles aigus sont toujours complémentaires : si l’un vaut x, l’autre vaut 90°−x.',
      blocs: [
        {
          type: 'note',
          ton: 'brand',
          titre: 'La règle',
          texte:
            'Si a + b = 90°, alors **cos(a) = sin(b)** et **sin(a) = cos(b)**. Autrement dit cos(x) = sin(90°−x).',
        },
        {
          type: 'exemple',
          titre: 'Exemple',
          texte:
            '30° et 60° sont complémentaires, donc cos(30°) = sin(60°). De même, si cos(x) = sin(15°), alors x = **75°**.',
        },
      ],
    },
  },
];

/** Metadonnees du test final (8e tuile du parcours). */
export const TEST_FINAL_META = {
  cle: 'test_final',
  n: 8,
  titre: 'Test final',
  desc: 'Valide tout ton parcours.',
  type: 'test',
};

/** Tuiles de la page d'accueil : 7 modules + test final. */
export const TUILES = [...MODULES, TEST_FINAL_META];

/** Retrouve les metadonnees d'un module par sa cle. */
export function getModuleMeta(cle) {
  return MODULES.find((m) => m.cle === cle);
}

/** Cle du module suivant dans l'ordre, ou 'test_final' apres le dernier. */
export function cleSuivante(cle) {
  const i = MODULES.findIndex((m) => m.cle === cle);
  if (i === -1) return null;
  return i < MODULES.length - 1 ? MODULES[i + 1].cle : 'test_final';
}
