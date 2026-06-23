// =============================================================================
// UI — Pastille / badge colore
// =============================================================================
const TONS = {
  brand: 'bg-brand-light text-brand',
  ok: 'bg-ok-bg2 text-ok-text',
  bad: 'bg-bad-bg text-bad',
  neutre: 'bg-canvas text-faint',
};

export default function Pill({ ton = 'brand', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-extrabold ${TONS[ton]} ${className}`}
    >
      {children}
    </span>
  );
}
