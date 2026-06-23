// =============================================================================
// SCHEMA INTERACTIF — TriangleVocabulaire
// =============================================================================
// On choisit un angle aigu (A ou B). Le cote OPPOSE (vert) et le cote ADJACENT
// (indigo) se colorent en consequence, montrant qu'ils s'echangent selon l'angle.
// L'hypotenuse (ardoise) ne change jamais.
import { useState } from 'react';

const INDIGO = '#4F46E5'; // adjacent
const VERT = '#10B981'; // oppose
const ARDOISE = '#475569'; // hypotenuse

// Sommets : A bas-gauche (aigu), C bas-droite (angle droit), B haut-droite (aigu)
const A = { x: 45, y: 165 };
const C = { x: 245, y: 165 };
const B = { x: 245, y: 45 };

export default function TriangleVocabulaire({ defaultAngle = 'A' }) {
  const [choisi, setChoisi] = useState(defaultAngle); // 'A' | 'B'

  // Selon l'angle choisi, on attribue les couleurs aux deux cotes de l'angle droit
  const couleurAC = choisi === 'A' ? INDIGO : VERT; // base (horizontale)
  const couleurCB = choisi === 'A' ? VERT : INDIGO; // hauteur (verticale)
  const labelAC = choisi === 'A' ? 'adjacent' : 'opposé';
  const labelCB = choisi === 'A' ? 'opposé' : 'adjacent';

  // Arc de l'angle choisi
  const arc =
    choisi === 'A'
      ? `M ${A.x + 30} ${A.y} A 30 30 0 0 0 ${A.x + 30 * Math.cos(Math.atan2(120, 200))} ${
          A.y - 30 * Math.sin(Math.atan2(120, 200))
        }`
      : `M ${B.x} ${B.y + 30} A 30 30 0 0 0 ${B.x - 30 * Math.sin(Math.atan2(200, 120))} ${
          B.y + 30 * Math.cos(Math.atan2(200, 120))
        }`;

  return (
    <div className="rounded-2xl border border-line bg-white p-[18px] shadow-card">
      <div className="mb-1.5 text-[13px] font-extrabold text-ink">Choisis un angle</div>
      <div className="mb-2 text-[12.5px] leading-snug text-faint">
        Clique sur un angle aigu : son côté opposé et son côté adjacent se colorent. L’hypoténuse, elle, ne bouge jamais.
      </div>

      <svg viewBox="0 0 300 210" className="block h-auto w-full" role="img" aria-label={`Triangle rectangle, angle ${choisi} selectionne`}>
        <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill="#F8FAFC" />
        {/* hypotenuse (toujours ardoise) */}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={ARDOISE} strokeWidth="4" strokeLinecap="round" />
        {/* base AC */}
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={couleurAC} strokeWidth="5" strokeLinecap="round" />
        {/* hauteur CB */}
        <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={couleurCB} strokeWidth="5" strokeLinecap="round" />
        {/* angle droit en C */}
        <polyline points={`${C.x - 14},${C.y} ${C.x - 14},${C.y - 14} ${C.x},${C.y - 14}`} fill="none" stroke="#1E293B" strokeWidth="2" />
        {/* arc de l'angle choisi */}
        <path d={arc} fill="none" stroke="#94A3B8" strokeWidth="2" />

        {/* points cliquables sur les sommets aigus */}
        <Sommet x={A.x} y={A.y} actif={choisi === 'A'} onClick={() => setChoisi('A')} label="A" lx={A.x - 16} ly={A.y + 16} />
        <Sommet x={B.x} y={B.y} actif={choisi === 'B'} onClick={() => setChoisi('B')} label="B" lx={B.x + 10} ly={B.y - 4} />
        <text x={C.x + 8} y={C.y + 16} fontSize="13" fontWeight="800" fill="#94A3B8">C</text>

        {/* libelles des cotes */}
        <text x={(A.x + C.x) / 2} y={A.y + 22} fontSize="12" fontWeight="700" fill={couleurAC} textAnchor="middle">{labelAC}</text>
        <text x={C.x + 8} y={(C.y + B.y) / 2} fontSize="12" fontWeight="700" fill={couleurCB}>{labelCB}</text>
        <text x={(A.x + B.x) / 2 - 8} y={(A.y + B.y) / 2 - 8} fontSize="12" fontWeight="700" fill={ARDOISE} textAnchor="end">hypoténuse</text>
      </svg>

      {/* Boutons d'angle (accessibles au clavier) */}
      <div className="mt-2 flex gap-2">
        <AngleBtn actif={choisi === 'A'} onClick={() => setChoisi('A')}>Angle A (en bas)</AngleBtn>
        <AngleBtn actif={choisi === 'B'} onClick={() => setChoisi('B')}>Angle B (en haut)</AngleBtn>
      </div>
    </div>
  );
}

function Sommet({ x, y, actif, onClick, label, lx, ly }) {
  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <circle cx={x} cy={y} r="13" fill={actif ? '#4F46E5' : '#fff'} stroke={actif ? '#4F46E5' : '#CBD5E1'} strokeWidth="2" />
      <text x={lx} y={ly} fontSize="13" fontWeight="800" fill="#1E293B">{label}</text>
    </g>
  );
}

function AngleBtn({ actif, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={actif}
      className={`focus-ring flex-1 rounded-xl border-2 px-3 py-2.5 text-[13px] font-bold transition ${
        actif ? 'border-brand bg-brand-light text-brand' : 'border-line bg-white text-muted'
      }`}
    >
      {children}
    </button>
  );
}
