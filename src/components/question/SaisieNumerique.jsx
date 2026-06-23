// =============================================================================
// QUESTION — Saisie numerique (champ + unite + bouton Verifier)
// =============================================================================
export default function SaisieNumerique({ value, onChange, unite, onVerify, disabled }) {
  function onKeyDown(e) {
    if (e.key === 'Enter' && !disabled) onVerify();
  }
  return (
    <div className="flex items-stretch gap-2.5">
      <input
        type="number"
        inputMode="decimal"
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        disabled={disabled}
        placeholder="Ta réponse"
        aria-label="Ta réponse"
        className="focus-ring w-full min-w-0 rounded-2xl border-2 border-line bg-white px-4 py-[15px] text-[18px] font-bold text-ink outline-none disabled:bg-canvas"
      />
      <div className="flex items-center rounded-2xl bg-[#F1F5F9] px-3.5 text-[15px] font-bold text-muted">
        {unite || '—'}
      </div>
      <button
        onClick={onVerify}
        disabled={disabled}
        className="focus-ring whitespace-nowrap rounded-2xl border-none bg-brand px-5 text-[15px] font-extrabold text-white disabled:opacity-50"
      >
        Vérifier
      </button>
    </div>
  );
}
