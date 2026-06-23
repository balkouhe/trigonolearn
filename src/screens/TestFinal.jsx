// =============================================================================
// ECRAN — Test final (10 questions issues de tous les modules)
// =============================================================================
import { getTestFinal } from '../core/questionEngine.js';
import { useProfil } from '../hooks/useProfil.jsx';
import SerieQuestions from '../components/question/SerieQuestions.jsx';

export default function TestFinal({ naviguer }) {
  const { completerTestFinal } = useProfil();
  const questions = getTestFinal();

  function terminer(resultat) {
    completerTestFinal({
      score: resultat.correct,
      total: resultat.total,
      reponses: resultat.reponses,
    });
    naviguer({ nom: 'resultat_test', resultat, questions });
  }

  return <SerieQuestions questions={questions} label="Test final" onFinish={terminer} />;
}
