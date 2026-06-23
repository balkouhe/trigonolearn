// =============================================================================
// QUESTION — Serie d'exercices (enchaine les questions avec correction immediate)
// =============================================================================
// Reutilise par les exercices de module ET par le test final.
import { useState } from 'react';
import { scorer } from '../../core/scoring.js';
import QuestionExercice from './QuestionExercice.jsx';

export default function SerieQuestions({ questions, label, onFinish }) {
  const [index, setIndex] = useState(0);
  const [reponses, setReponses] = useState({});

  const q = questions[index];
  const dernier = index >= questions.length - 1;

  function enregistrer(ok, reponse) {
    setReponses((r) => ({ ...r, [q.id]: reponse }));
  }

  function suivant() {
    if (dernier) {
      const score = scorer(questions, reponses);
      onFinish({ ...score, reponses }, questions);
    } else {
      setIndex((i) => i + 1);
    }
  }

  return (
    <QuestionExercice
      key={q.id}
      question={q}
      label={label}
      numero={index + 1}
      total={questions.length}
      onAnswered={enregistrer}
      onNext={suivant}
      isLast={dernier}
    />
  );
}
