// =============================================================================
// COUCHE METIER — Diagnostic de niveau (analyse des pre-requis)
// =============================================================================
// A partir des reponses au test de niveau, on calcule le score et surtout on
// identifie les THEMES forts / faibles, pour orienter l'eleve.

import { corriger } from './scoring.js';

/** Libelles d'affichage des themes du diagnostic (questions.json). */
export const LIBELLES_THEMES = {
  pythagore: 'Pythagore',
  pythagore_reciproque: 'Reciproque de Pythagore',
  fractions: 'Fractions',
  proportions: 'Proportions',
  calcul: 'Calcul / racines',
};

/**
 * Analyse le diagnostic.
 * @param {Array} questions  les questions du diagnostic
 * @param {object} reponses  map { [index]: reponse }  (le diagnostic est repondu dans l'ordre)
 * @returns {{
 *   score:number, total:number, ratio:number,
 *   parTheme: object, forts:string[], faibles:string[],
 *   niveau:'fort'|'moyen'|'faible', message:string
 * }}
 */
export function analyserDiagnostic(questions, reponses) {
  const parTheme = {};
  let score = 0;

  questions.forEach((q, index) => {
    const ok = corriger(q, reponses ? reponses[index] : undefined);
    if (ok) score += 1;

    const theme = q.theme || 'autre';
    if (!parTheme[theme]) parTheme[theme] = { ok: 0, total: 0 };
    parTheme[theme].total += 1;
    if (ok) parTheme[theme].ok += 1;
  });

  // Un theme est "fort" si toutes ses questions sont reussies, sinon "faible".
  const forts = [];
  const faibles = [];
  Object.keys(parTheme).forEach((theme) => {
    const libelle = LIBELLES_THEMES[theme] || theme;
    if (parTheme[theme].ok === parTheme[theme].total) forts.push(libelle);
    else faibles.push(libelle);
  });

  const total = questions.length;
  const niveau = niveauDepuisScore(score, total);

  return {
    score,
    total,
    ratio: total === 0 ? 0 : score / total,
    parTheme,
    forts,
    faibles,
    niveau,
    message: messageDiagnostic(niveau),
  };
}

/** Determine un niveau global a partir du score (baremes adaptes a 8 questions). */
export function niveauDepuisScore(score, total) {
  const ratio = total === 0 ? 0 : score / total;
  if (ratio >= 0.85) return 'fort'; // 7-8 / 8
  if (ratio >= 0.5) return 'moyen'; // 4-6 / 8
  return 'faible';
}

function messageDiagnostic(niveau) {
  switch (niveau) {
    case 'fort':
      return 'Excellentes bases ! Tu peux attaquer le cours en confiance.';
    case 'moyen':
      return 'De bonnes bases. On va consolider quelques points en chemin.';
    default:
      return 'Pas de panique : on reprend tout depuis le debut, etape par etape.';
  }
}
