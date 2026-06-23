// =============================================================================
// ECRAN — Resultat du diagnostic (score + points forts / a revoir)
// =============================================================================
export default function DiagnosticResultat({ resultat, onContinue }) {
  const { score, total, forts, faibles, message } = resultat;

  return (
    <div className="px-[18px] pb-9 pt-8 text-center animate-fadeUp">
      <div className="mx-auto mb-[18px] flex h-24 w-24 items-center justify-center rounded-full bg-brand-light">
        <div className="text-[30px] font-extrabold text-brand">
          {score}/{total}
        </div>
      </div>
      <h2 className="mb-1.5 text-[24px] font-extrabold tracking-tight">Évaluation terminée !</h2>
      <p className="mx-auto mb-[26px] max-w-[38ch] text-[15px] leading-normal text-muted">{message}</p>

      <div className="mb-7 grid grid-cols-2 gap-3 text-left">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-2.5 text-[12px] font-extrabold uppercase tracking-wide text-ok-text">Points forts</div>
          {forts.length ? (
            <div className="flex flex-wrap gap-1.5">
              {forts.map((t) => (
                <span key={t} className="rounded-lg bg-ok-bg2 px-2 py-1 text-[13px] font-bold text-ok-text">{t}</span>
              ))}
            </div>
          ) : (
            <div className="text-[13px] text-faint">Continue à t’entraîner !</div>
          )}
        </div>
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="mb-2.5 text-[12px] font-extrabold uppercase tracking-wide text-bad">À revoir</div>
          {faibles.length ? (
            <div className="flex flex-wrap gap-1.5">
              {faibles.map((t) => (
                <span key={t} className="rounded-lg bg-bad-bg px-2 py-1 text-[13px] font-bold text-bad">{t}</span>
              ))}
            </div>
          ) : (
            <div className="text-[13px] text-faint">Rien à signaler, bravo !</div>
          )}
        </div>
      </div>

      <button
        onClick={onContinue}
        className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
      >
        Voir mon parcours →
      </button>
    </div>
  );
}
