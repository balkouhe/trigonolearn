// =============================================================================
// QUESTION — Recapitulatif des reponses (liste des erreurs + correction)
// =============================================================================
import RichText from '../ui/RichText.jsx';

export default function RecapReponses({ resultat, questions }) {
  const erreurs = resultat.details.filter((d) => !d.ok);

  return (
    <div className="mb-6 rounded-2xl border border-line bg-white p-4 text-left">
      <div className="mb-3 text-[12px] font-extrabold uppercase tracking-wide text-faint">Récap de tes réponses</div>

      {erreurs.length === 0 ? (
        <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ok-text">
          <span className="h-2 w-2 rounded-full bg-ok" />
          Aucune erreur — parfait !
        </div>
      ) : (
        erreurs.map((d) => {
          const q = questions[d.index];
          return (
            <div key={d.id} className="flex gap-2.5 border-b border-[#F1F5F9] py-2.5 last:border-0">
              <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-bad" />
              <div>
                <div className="mb-0.5 text-[13.5px] font-bold leading-snug text-ink">{q.enonce}</div>
                <div className="text-[12.5px] leading-snug text-muted">
                  <RichText>{q.feedback_faux}</RichText>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
