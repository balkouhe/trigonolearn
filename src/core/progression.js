// =============================================================================
// COUCHE METIER — Progression et statut des sections
// =============================================================================
// Modele : c'est l'ENSEIGNANT qui ouvre les sections (via un code donne en classe).
// Une section est donc :
//   - VERROUILLE : tant que l'eleve n'a pas saisi son code,
//   - DISPONIBLE : une fois deverrouillee (code saisi),
//   - TERMINE    : une fois les exercices reussis/faits.
// Le diagnostic, lui, est toujours accessible (pre-requis).

import { ORDRE_MODULES } from './questionEngine.js';

export const STATUT = {
  TERMINE: 'done',
  DISPONIBLE: 'available',
  VERROUILLE: 'locked',
};

/** Une section est-elle terminee dans le profil ? */
export function estTermine(profil, cle) {
  if (cle === 'test_final') return Boolean(profil?.testFinal?.completed);
  return Boolean(profil?.modules?.[cle]?.completed);
}

/** Une section a-t-elle ete deverrouillee (code saisi) ? */
export function estDeverrouille(profil, cle) {
  return Boolean(profil?.unlocked?.[cle]);
}

/** Statut d'une section (module ou 'test_final'). */
export function statutSection(profil, cle) {
  if (estTermine(profil, cle)) return STATUT.TERMINE;
  if (estDeverrouille(profil, cle)) return STATUT.DISPONIBLE;
  return STATUT.VERROUILLE;
}

/** Calcule le statut de chaque module + du test final. */
export function calculerStatuts(profil, ordre = ORDRE_MODULES) {
  const modules = {};
  ordre.forEach((cle) => {
    modules[cle] = statutSection(profil, cle);
  });
  return { modules, testFinal: statutSection(profil, 'test_final') };
}

/** Renvoie le statut d'un seul module. */
export function statutModule(profil, cle) {
  return statutSection(profil, cle);
}

/**
 * Progression globale du parcours = (modules termines + test final) / 8.
 * @returns {{ termines:number, total:number, pourcent:number }}
 */
export function progressionGlobale(profil, ordre = ORDRE_MODULES) {
  const total = ordre.length + 1; // 7 modules + test final
  let termines = ordre.filter((cle) => estTermine(profil, cle)).length;
  if (profil?.testFinal?.completed) termines += 1;
  return {
    termines,
    total,
    pourcent: Math.round((termines / total) * 100),
  };
}

/** Cle de la 1ere section disponible non terminee, ou null. */
export function prochainModule(profil, ordre = ORDRE_MODULES) {
  return ordre.find((cle) => statutSection(profil, cle) === STATUT.DISPONIBLE) || null;
}
