// =============================================================================
// UI — En-tete colle en haut (logo + bouton Accueil + barre de progression)
// =============================================================================
import ProgressBar from './ProgressBar.jsx';

export default function Header({ pourcent = 0, onHome }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto max-w-app px-[18px] pb-3 pt-[13px]">
        <div className="flex items-center justify-between gap-3">
          <button onClick={onHome} className="focus-ring flex cursor-pointer items-center gap-2.5 rounded-lg" aria-label="Retour à l'accueil">
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-brand">
              {/* Petit triangle blanc (logo) */}
              <span
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '6px solid transparent',
                  borderRight: '6px solid transparent',
                  borderBottom: '11px solid #fff',
                }}
              />
            </span>
            <span className="text-[17px] font-extrabold tracking-tight text-ink">TrigonoLearn</span>
          </button>
          <button
            onClick={onHome}
            className="focus-ring flex items-center gap-1.5 rounded-full border border-line2 bg-white px-[13px] py-2 text-[13px] font-bold text-steel"
          >
            Accueil
          </button>
        </div>
        <div className="mt-[11px] flex items-center gap-[11px]">
          <ProgressBar pourcent={pourcent} className="flex-1" />
          <span className="whitespace-nowrap text-[12px] font-bold text-muted">{pourcent}% du parcours</span>
        </div>
      </div>
    </header>
  );
}
