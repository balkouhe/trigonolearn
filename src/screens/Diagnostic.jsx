// =============================================================================
// ECRAN — Diagnostic : test de niveau (une question a la fois, sans correction)
// =============================================================================
import { useState } from 'react';
import { getDiagnostic } from '../core/questionEngine.js';
import { analyserDiagnostic, LIBELLES_THEMES } from '../core/diagnostic.js';
import { useProfil } from '../hooks/useProfil.jsx';
import QcmOptions from '../components/question/QcmOptions.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import DiagnosticResultat from './DiagnosticResultat.jsx';

export default function Diagnostic({ naviguer }) {
  const { enregistrerDiagnostic } = useProfil();
  const questions = getDiagnostic();

  const [index, setIndex] = useState(0);
  const [reponses, setReponses] = useState({});
  const [resultat, setResultat] = useState(null);

  if (resultat) {
    return (
      <DiagnosticResultat resultat={resultat} onContinue={() => naviguer({ nom: 'accueil' })} />
    );
  }

  const q = questions[index];
  const dernier = index >= questions.length - 1;
  const estQcm = q.type === 'qcm' || q.type === 'vrai_faux';

  function repondre(valeur) {
    setReponses((r) => ({ ...r, [index]: valeur }));
  }

  function suivant() {
    if (dernier) {
      const res = analyserDiagnostic(questions, reponses);
      // On garde aussi les reponses brutes (indexees par position) pour le PDF.
      enregistrerDiagnostic({ ...res, reponses });
      setResultat(res);
    } else {
      setIndex((i) => i + 1);
    }
  }

  return (
    <div className="px-[18px] pb-9 pt-6 animate-fadeUp">
      <div className="mb-[11px] flex items-center justify-between">
        <span className="text-[13px] font-extrabold text-brand">Évaluation de niveau</span>
        <span className="text-[13px] font-bold text-faint">Question {index + 1}/{questions.length}</span>
      </div>
      <ProgressBar pourcent={((index + 1) / questions.length) * 100} className="mb-6" />

      <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-brand-ring">
        {LIBELLES_THEMES[q.theme] || q.theme}
      </div>
      <h2 className="mb-[22px] text-[21px] font-extrabold leading-snug text-ink">{q.enonce}</h2>

      <div className="mb-[26px]">
        {estQcm ? (
          <QcmOptions choix={q.choix} selected={reponses[index]} onSelect={repondre} />
        ) : (
          <div className="flex items-stretch gap-2.5">
            <input
              type="number"
              inputMode="decimal"
              step="any"
              value={reponses[index] ?? ''}
              onChange={(e) => repondre(e.target.value)}
              placeholder="Ta réponse"
              aria-label="Ta réponse"
              className="focus-ring w-full min-w-0 rounded-2xl border-2 border-line bg-white px-4 py-[15px] text-[18px] font-bold text-ink outline-none"
            />
            {q.unite && (
              <div className="flex items-center rounded-2xl bg-[#F1F5F9] px-3.5 text-[15px] font-bold text-muted">{q.unite}</div>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-2.5">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="focus-ring rounded-2xl border border-line2 bg-white px-[18px] py-[15px] text-[15px] font-bold text-muted disabled:opacity-40"
        >
          Précédent
        </button>
        <button
          onClick={suivant}
          className="focus-ring flex-1 rounded-2xl border-none bg-brand px-5 py-[15px] text-[15px] font-extrabold text-white shadow-brand"
        >
          {dernier ? 'Voir mon résultat' : 'Suivant'}
        </button>
      </div>
    </div>
  );
}
