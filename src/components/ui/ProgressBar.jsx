// =============================================================================
// UI — Barre de progression
// =============================================================================
export default function ProgressBar({ pourcent = 0, color = '#4F46E5', className = '' }) {
  const p = Math.max(0, Math.min(100, pourcent));
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-line2 ${className}`}>
      <div
        className="h-full rounded-full transition-[width] duration-300"
        style={{ width: `${p}%`, background: color }}
        role="progressbar"
        aria-valuenow={p}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}
