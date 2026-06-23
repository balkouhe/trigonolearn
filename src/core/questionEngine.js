// =============================================================================
// COUCHE METIER — Moteur de questions
// =============================================================================
// Charge la banque (questions.json), indexe les questions par id, et resout les
// references du test final. Les fonctions "pures" prennent `data` en argument
// (donc testables avec une fixture) ; des wrappers lient la vraie banque.

import data from '../data/questions.json';

/** Ordre pedagogique impose des 7 modules de cours. */
export const ORDRE_MODULES = [
  'vocabulaire',
  'cos_sin_tan',
  'longueur',
  'angle',
  'relations',
  'valeurs_remarquables',
  'complementaires',
];

/**
 * Construit un index { id -> question } a partir de toute la banque
 * (diagnostic + tous les modules).
 */
export function construireIndex(banque) {
  const index = {};
  (banque.diagnostic || []).forEach((q) => {
    index[q.id] = q;
  });
  Object.values(banque.modules || {}).forEach((liste) => {
    liste.forEach((q) => {
      index[q.id] = q;
    });
  });
  return index;
}

/**
 * Resout le test final : transforme [{ref:"voc_06"}, ...] en vraies questions.
 * Les references introuvables sont ignorees (robustesse).
 */
export function resoudreTestFinal(banque) {
  const index = construireIndex(banque);
  return (banque.test_final || [])
    .map((entree) => index[entree.ref])
    .filter(Boolean);
}

// --- Index construit une seule fois sur la vraie banque ---
const INDEX = construireIndex(data);

/** Renvoie une question par son id, ou undefined. */
export function getQuestionParId(id) {
  return INDEX[id];
}

/** Les 8 questions du diagnostic. */
export function getDiagnostic() {
  return data.diagnostic;
}

/** Les questions d'un module (par sa cle), ou [] si inconnu. */
export function getModule(cle) {
  return data.modules[cle] || [];
}

/** Les 10 questions resolues du test final. */
export function getTestFinal() {
  return resoudreTestFinal(data);
}

/** Acces brut a la banque (meta, etc.). */
export function getBanque() {
  return data;
}
