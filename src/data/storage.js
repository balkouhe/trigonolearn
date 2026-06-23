// =============================================================================
// COUCHE DONNEES — Service de persistance (localStorage uniquement)
// =============================================================================
// Aucune base de donnees, aucun backend : tout le profil de l'eleve vit dans
// le navigateur. Ce module isole COMPLETEMENT l'acces a localStorage : si
// demain on changeait de support (IndexedDB...), seul ce fichier bougerait.

const CLE = 'trigonolearn.profil';
const VERSION = 1;

/** Profil vierge par defaut. */
export const PROFIL_DEFAUT = {
  version: VERSION,
  nom: '', // nom de l'eleve (pour le PDF / la note)
  diagnostic: null, // { score, total, niveau, forts, faibles, reponses }
  modules: {}, // { [cle]: { completed, score, total, reponses } }
  testFinal: null, // { completed, score, total, reponses }
  unlocked: {}, // { [cle]: true } sections deverrouillees par l'enseignant (code)
};

/** Indique si localStorage est disponible (faux en SSR / tests sans jsdom). */
function dispo() {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
}

/** Charge le profil (fusionne avec les valeurs par defaut, tolere les erreurs). */
export function chargerProfil() {
  if (!dispo()) return { ...PROFIL_DEFAUT };
  try {
    const brut = window.localStorage.getItem(CLE);
    if (!brut) return { ...PROFIL_DEFAUT };
    const parse = JSON.parse(brut);
    return {
      ...PROFIL_DEFAUT,
      ...parse,
      modules: { ...parse.modules },
      unlocked: { ...parse.unlocked },
    };
  } catch {
    // Donnees corrompues -> on repart proprement
    return { ...PROFIL_DEFAUT };
  }
}

/** Sauvegarde le profil. */
export function sauvegarderProfil(profil) {
  if (!dispo()) return;
  try {
    window.localStorage.setItem(CLE, JSON.stringify(profil));
  } catch {
    // Quota plein ou mode prive : on echoue silencieusement
  }
}

/** Efface tout (bouton "recommencer a zero"). */
export function reinitialiserProfil() {
  if (!dispo()) return;
  try {
    window.localStorage.removeItem(CLE);
  } catch {
    /* noop */
  }
}

// -----------------------------------------------------------------------------
// Mises a jour IMMUTABLES du profil (renvoient un nouvel objet).
// La persistance reelle est declenchee par le hook useProfil.
// -----------------------------------------------------------------------------

/** Definit le nom de l'eleve. */
export function avecNom(profil, nom) {
  return { ...profil, nom: String(nom ?? '').trim() };
}

/** Enregistre le resultat du diagnostic. */
export function avecDiagnostic(profil, resultat) {
  return { ...profil, diagnostic: { ...resultat, done: true } };
}

/** Marque un module termine avec son score (conserve le meilleur score). */
export function avecModuleComplete(profil, cle, resultat) {
  const ancien = profil.modules?.[cle];
  const meilleur =
    ancien && ancien.score > resultat.score ? ancien.score : resultat.score;
  return {
    ...profil,
    modules: {
      ...profil.modules,
      [cle]: { ...resultat, completed: true, meilleurScore: meilleur },
    },
  };
}

/** Enregistre le resultat du test final. */
export function avecTestFinal(profil, resultat) {
  return { ...profil, testFinal: { ...resultat, completed: true } };
}

/** Marque une section comme deverrouillee (code valide saisi). */
export function avecDeverrouillage(profil, cle) {
  return { ...profil, unlocked: { ...profil.unlocked, [cle]: true } };
}

/** Deverrouille plusieurs sections d'un coup (usage demonstration enseignant). */
export function avecDeverrouillages(profil, cles) {
  const unlocked = { ...profil.unlocked };
  cles.forEach((c) => {
    unlocked[c] = true;
  });
  return { ...profil, unlocked };
}
