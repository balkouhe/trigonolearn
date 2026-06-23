// =============================================================================
// COUCHE METIER — Verification des codes de deverrouillage
// =============================================================================
import { CODES, CODE_ENSEIGNANT } from '../data/codes.js';

/** Normalise une saisie : majuscules, sans espaces ni tirets. */
export function normaliserCode(saisie) {
  return String(saisie ?? '')
    .toUpperCase()
    .replace(/[\s-]/g, '');
}

/** Le code saisi deverrouille-t-il la section `cle` ? */
export function codeValide(cle, saisie) {
  const attendu = CODES[cle];
  if (!attendu) return false;
  return normaliserCode(saisie) === normaliserCode(attendu);
}

/** Le code saisi est-il le code maitre de l'enseignant ? */
export function codeEnseignantValide(saisie) {
  return normaliserCode(saisie) === normaliserCode(CODE_ENSEIGNANT);
}
