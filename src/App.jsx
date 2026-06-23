// =============================================================================
// APP — Routeur d'ecrans (machine a etats) + fournisseur de profil
// =============================================================================
// Pas de librairie de routing : une SPA statique se contente d'un etat "route".
// La progression dans l'URL utilise le hash (#partage=...) pour le partage.
import { useState } from 'react';
import { ProfilProvider, useProfil } from './hooks/useProfil.jsx';
import { progressionGlobale } from './core/progression.js';
import { lireLienPartage } from './core/share.js';
import Header from './components/ui/Header.jsx';

import Accueil from './screens/Accueil.jsx';
import Diagnostic from './screens/Diagnostic.jsx';
import ModuleCours from './screens/ModuleCours.jsx';
import ModuleExercices from './screens/ModuleExercices.jsx';
import ModuleResultat from './screens/ModuleResultat.jsx';
import TestFinal from './screens/TestFinal.jsx';
import TestFinalResultat from './screens/TestFinalResultat.jsx';
import PartageVue from './screens/PartageVue.jsx';
import EspaceEnseignant from './screens/EspaceEnseignant.jsx';

// Au chargement : si l'URL contient un resultat partage, on l'affiche.
function routeInitiale() {
  const partage = lireLienPartage();
  return partage ? { nom: 'partage', partage } : { nom: 'accueil' };
}

function rendreEcran(route, naviguer) {
  switch (route.nom) {
    case 'accueil':
      return <Accueil naviguer={naviguer} />;
    case 'diagnostic':
      return <Diagnostic naviguer={naviguer} />;
    case 'cours':
      return <ModuleCours cle={route.cle} naviguer={naviguer} />;
    case 'exercices':
      return <ModuleExercices cle={route.cle} naviguer={naviguer} />;
    case 'resultat_module':
      return (
        <ModuleResultat cle={route.cle} resultat={route.resultat} questions={route.questions} naviguer={naviguer} />
      );
    case 'test_final':
      return <TestFinal naviguer={naviguer} />;
    case 'resultat_test':
      return <TestFinalResultat resultat={route.resultat} questions={route.questions} naviguer={naviguer} />;
    case 'partage':
      return <PartageVue partage={route.partage} naviguer={naviguer} />;
    case 'enseignant':
      return <EspaceEnseignant naviguer={naviguer} />;
    default:
      return <Accueil naviguer={naviguer} />;
  }
}

function Routeur() {
  const { profil } = useProfil();
  const [route, setRoute] = useState(routeInitiale);

  function naviguer(r) {
    setRoute(r);
    if (typeof window !== 'undefined') {
      // On nettoie un eventuel hash de partage et on remonte en haut
      if (window.location.hash) window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo(0, 0);
    }
  }

  const pourcent = progressionGlobale(profil).pourcent;

  return (
    <div className="flex min-h-screen flex-col items-center bg-canvas font-sans text-ink">
      <Header pourcent={pourcent} onHome={() => naviguer({ nom: 'accueil' })} />
      <main className="w-full max-w-app flex-1">{rendreEcran(route, naviguer)}</main>
    </div>
  );
}

export default function App() {
  return (
    <ProfilProvider>
      <Routeur />
    </ProfilProvider>
  );
}
