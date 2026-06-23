// =============================================================================
// QUESTION — Derouleur d'un exercice (correction immediate)
// =============================================================================
// Mode "exercice/test" : l'eleve repond, voit tout de suite la correction
// (avec le feedback pedagogique), puis passe a la suite.
// Le parent remonte ce composant a chaque question (prop key) -> etat remis a zero.
import { useState } from 'react';
import { corriger } from '../../core/scoring.js';
import SchemaRenderer from '../schemas/SchemaRenderer.jsx';
import QcmOptions from './QcmOptions.jsx';
import SaisieNumerique from './SaisieNumerique.jsx';
import FeedbackBox from './FeedbackBox.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';

export default function QuestionExercice({ question, label, numero, total, onAnswered, onNext, isLast }) {
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState('');
  const [repondu, setRepondu] = useState(false);
  const [ok, setOk] = useState(false);

  const estQcm = question.type === 'qcm' || question.type === 'vrai_faux';

  function valider(reponse) {
    if (repondu) return;
    const correct = corriger(question, reponse);
    setOk(correct);
    setRepondu(true);
    onAnswered?.(correct, reponse);
  }

  function choisir(i) {
    setSelected(i);
    valider(i);
  }

  function verifier() {
    if (input === '') return;
    valider(input);
  }

  return (
    <div className="px-[18px] pb-9 pt-6 animate-fadeUp">
      <div className="mb-[11px] flex items-center justify-between">
        <span className="text-[13px] font-extrabold text-brand">{label}</span>
        <span className="text-[13px] font-bold text-faint">
          {numero}/{total}
        </span>
      </div>
      <ProgressBar pourcent={(numero / total) * 100} className="mb-6" />

      <h2 className="mb-[18px] text-[20px] font-extrabold leading-tight text-ink">{question.enonce}</h2>

      {question.schema && (
        <div className="mb-5 flex justify-center rounded-2xl border border-line bg-[#F8FAFC] p-3.5">
          <SchemaRenderer schema={question.schema} />
        </div>
      )}

      {estQcm ? (
        <QcmOptions
          choix={question.choix}
          selected={selected}
          onSelect={choisir}
          corrige={repondu}
          bonneReponse={question.reponse}
        />
      ) : (
        <SaisieNumerique
          value={input}
          onChange={setInput}
          unite={question.unite}
          onVerify={verifier}
          disabled={repondu}
        />
      )}

      {repondu && (
        <>
          <div className="mt-[18px]">
            <FeedbackBox ok={ok}>{question.feedback_faux}</FeedbackBox>
          </div>
          <button
            onClick={onNext}
            className="focus-ring mt-[18px] w-full cursor-pointer rounded-2xl border-none bg-ink px-5 py-4 text-[16px] font-extrabold text-white"
          >
            {isLast ? 'Voir mes résultats →' : 'Question suivante →'}
          </button>
        </>
      )}
    </div>
  );
}
