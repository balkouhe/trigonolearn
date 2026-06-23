// =============================================================================
// ECRAN — Exercices d'un module
// =============================================================================
import { getModule } from '../core/questionEngine.js';
import { getModuleMeta } from '../data/modules.js';
import { useProfil } from '../hooks/useProfil.jsx';
import SerieQuestions from '../components/question/SerieQuestions.jsx';

export default function ModuleExercices({ cle, naviguer }) {
  const { completerModule } = useProfil();
  const meta = getModuleMeta(cle);
  const questions = getModule(cle);

  function terminer(resultat) {
    completerModule(cle, {
      score: resultat.correct,
      total: resultat.total,
      reponses: resultat.reponses,
    });
    naviguer({ nom: 'resultat_module', cle, resultat, questions });
  }

  return <SerieQuestions questions={questions} label={`Exercices · ${meta.titre}`} onFinish={terminer} />;
}
