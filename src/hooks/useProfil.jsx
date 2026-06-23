// =============================================================================
// HOOK — Etat global du profil eleve (Context + persistance localStorage)
// =============================================================================
// Fait le pont entre la couche presentation (React) et la couche donnees
// (storage.js). Toute mise a jour est immediatement persistee.
import { createContext, useContext, useState, useCallback } from 'react';
import {
  chargerProfil,
  sauvegarderProfil,
  reinitialiserProfil,
  avecNom,
  avecDiagnostic,
  avecModuleComplete,
  avecTestFinal,
  avecDeverrouillage,
  avecDeverrouillages,
} from '../data/storage.js';

const ProfilContext = createContext(null);

export function ProfilProvider({ children }) {
  const [profil, setProfil] = useState(() => chargerProfil());

  // Applique une mise a jour immutable puis persiste.
  const appliquer = useCallback((updater) => {
    setProfil((prec) => {
      const suivant = updater(prec);
      sauvegarderProfil(suivant);
      return suivant;
    });
  }, []);

  const definirNom = useCallback((nom) => appliquer((p) => avecNom(p, nom)), [appliquer]);
  const enregistrerDiagnostic = useCallback(
    (resultat) => appliquer((p) => avecDiagnostic(p, resultat)),
    [appliquer]
  );
  const completerModule = useCallback(
    (cle, resultat) => appliquer((p) => avecModuleComplete(p, cle, resultat)),
    [appliquer]
  );
  const completerTestFinal = useCallback(
    (resultat) => appliquer((p) => avecTestFinal(p, resultat)),
    [appliquer]
  );
  const deverrouiller = useCallback(
    (cle) => appliquer((p) => avecDeverrouillage(p, cle)),
    [appliquer]
  );
  const deverrouillerTout = useCallback(
    (cles) => appliquer((p) => avecDeverrouillages(p, cles)),
    [appliquer]
  );
  const reinitialiser = useCallback(() => {
    reinitialiserProfil();
    setProfil(chargerProfil());
  }, []);

  const valeur = {
    profil,
    definirNom,
    enregistrerDiagnostic,
    completerModule,
    completerTestFinal,
    deverrouiller,
    deverrouillerTout,
    reinitialiser,
  };

  return <ProfilContext.Provider value={valeur}>{children}</ProfilContext.Provider>;
}

export function useProfil() {
  const ctx = useContext(ProfilContext);
  if (!ctx) throw new Error('useProfil doit etre utilise dans un <ProfilProvider>');
  return ctx;
}
