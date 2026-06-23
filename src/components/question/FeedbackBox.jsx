// =============================================================================
// QUESTION — Encadre de correction (juste / faux)
// =============================================================================
// Affiche le feedback apres une reponse. En cas d'erreur, on montre le
// "feedback_faux" pedagogique de la question.
import RichText from '../ui/RichText.jsx';

export default function FeedbackBox({ ok, children }) {
  const c = ok
    ? { boite: 'border-ok-border bg-ok-bg text-[#065F46]', icone: 'bg-ok', titre: 'Bravo, c’est juste !', marque: '✓' }
    : { boite: 'border-bad-border bg-bad-bg text-[#9F1239]', icone: 'bg-bad', titre: 'Pas tout à fait…', marque: '✕' };

  return (
    <div className={`flex animate-pop gap-3 rounded-2xl border ${c.boite} px-4 py-[15px]`}>
      <span className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full text-[15px] font-extrabold text-white ${c.icone}`}>
        {c.marque}
      </span>
      <div>
        <div className="mb-0.5 text-[15px] font-extrabold">{c.titre}</div>
        {children && (
          <div className="text-[13.5px] leading-snug opacity-90">
            <RichText>{children}</RichText>
          </div>
        )}
      </div>
    </div>
  );
}
