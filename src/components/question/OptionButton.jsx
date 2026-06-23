// =============================================================================
// QUESTION — Bouton d'option (QCM / vrai-faux)
// =============================================================================
// Un seul composant gere tous les etats visuels :
//   idle | selected | correct | wrong | dim
// Avant validation : idle/selected (pastille radio).
// Apres validation : correct (vert ✓), wrong (rose ✕), dim (grise).
const STYLES = {
  idle: { boite: 'border-line bg-white text-ink', dot: 'border-[#CBD5E1] bg-white', marque: '' },
  selected: { boite: 'border-brand bg-brand-light text-ink', dot: 'border-brand bg-brand', marque: '' },
  correct: { boite: 'border-ok bg-ok-bg text-[#065F46]', dot: 'border-ok bg-ok', marque: '✓' },
  wrong: { boite: 'border-bad bg-bad-bg text-[#9F1239]', dot: 'border-bad bg-bad', marque: '✕' },
  dim: { boite: 'border-line bg-white text-faint', dot: 'border-[#CBD5E1] bg-white', marque: '' },
};

export default function OptionButton({ etat = 'idle', onClick, disabled, children }) {
  const s = STYLES[etat] || STYLES.idle;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`focus-ring flex items-center gap-3 rounded-2xl border-2 px-4 py-[15px] text-left text-[15px] font-semibold transition ${s.boite} disabled:cursor-default`}
    >
      <span className={`flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 text-[13px] font-extrabold text-white ${s.dot}`}>
        {s.marque}
      </span>
      <span>{children}</span>
    </button>
  );
}
