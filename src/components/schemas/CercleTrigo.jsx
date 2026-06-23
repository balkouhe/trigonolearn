// =============================================================================
// SCHEMA INTERACTIF — CercleTrigo (l'animation phare)
// =============================================================================
// Cercle de rayon 1. Le point se deplace via le curseur. On affiche cos(x),
// sin(x) et la somme cos²+sin² qui reste TOUJOURS egale a 1. Les segments cos
// (indigo) et sin (vert) sont traces. Geometrie fidele a la maquette.
import { useState } from 'react';
import { round } from '../../core/trigo.js';
import { formatFr } from '../../core/format.js';

export default function CercleTrigo({ defaultAngle = 50 }) {
  const [angle, setAngle] = useState(defaultAngle);

  const xr = (angle * Math.PI) / 180;
  const ccx = 150;
  const ccy = 150;
  const R = 110;
  const r1 = (v) => round(v, 1);
  const cPx = r1(ccx + R * Math.cos(xr));
  const cPy = r1(ccy - R * Math.sin(xr));
  const cos = Math.cos(xr);
  const sin = Math.sin(xr);
  const c2 = cos * cos;
  const s2 = sin * sin;
  // Position du libelle "sin x" a gauche ou a droite du segment selon le signe
  const sinLabX = cos >= 0 ? r1(cPx + 8) : r1(cPx - 42);

  return (
    <div className="rounded-2xl border border-line bg-white p-[18px] shadow-card">
      <svg
        viewBox="0 0 300 300"
        className="mx-auto block h-auto w-full max-w-[320px]"
        role="img"
        aria-label={`Cercle trigonométrique, angle ${angle} degrés, cosinus ${formatFr(cos)}, sinus ${formatFr(sin)}`}
      >
        {/* axes */}
        <line x1="20" y1="150" x2="280" y2="150" stroke="#E6E9F2" strokeWidth="2" />
        <line x1="150" y1="20" x2="150" y2="280" stroke="#E6E9F2" strokeWidth="2" />
        <circle cx="150" cy="150" r="110" fill="none" stroke="#CBD5E1" strokeWidth="2" />
        {/* segment cos (indigo, horizontal) */}
        <line x1="150" y1="150" x2={cPx} y2="150" stroke="#4F46E5" strokeWidth="5" strokeLinecap="round" />
        {/* segment sin (vert, vertical) */}
        <line x1={cPx} y1="150" x2={cPx} y2={cPy} stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
        {/* rayon */}
        <line x1="150" y1="150" x2={cPx} y2={cPy} stroke="#1E293B" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={cPx} cy={cPy} r="12" fill="none" stroke="#1E293B" strokeOpacity="0.18" strokeWidth="2" />
        <circle cx={cPx} cy={cPy} r="7" fill="#1E293B" />
        <text x={r1((ccx + cPx) / 2)} y="168" fill="#4F46E5" fontSize="12" fontWeight="800" textAnchor="middle">cos x</text>
        <text x={sinLabX} y={r1((ccy + cPy) / 2)} fill="#10B981" fontSize="12" fontWeight="800">sin x</text>
      </svg>

      <div className="mb-1.5 mt-2.5 flex items-center justify-between">
        <label htmlFor="cercle-angle" className="text-[13px] font-bold text-muted">
          Position sur le cercle
        </label>
        <span className="text-[16px] font-extrabold text-ink">x = {angle}°</span>
      </div>
      <input
        id="cercle-angle"
        type="range"
        min="0"
        max="360"
        value={angle}
        onChange={(e) => setAngle(Number(e.target.value))}
        className="focus-ring w-full"
        aria-valuetext={`${angle} degrés`}
      />

      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-brand-light px-2 py-[11px] text-center">
          <div className="text-[11px] font-extrabold text-brand">cos x</div>
          <div className="mt-0.5 text-[20px] font-extrabold text-ink">{formatFr(cos)}</div>
        </div>
        <div className="rounded-xl bg-ok-bg px-2 py-[11px] text-center">
          <div className="text-[11px] font-extrabold text-ok">sin x</div>
          <div className="mt-0.5 text-[20px] font-extrabold text-ink">{formatFr(sin)}</div>
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-ok-border bg-ok-bg p-4 text-center">
        <div className="mb-1 text-[14px] font-extrabold text-ok-deep">cos²x + sin²x</div>
        <div className="text-[14px] font-semibold text-steel">
          {formatFr(c2)} + {formatFr(s2)} =
        </div>
        <div className="mt-0.5 text-[44px] font-extrabold leading-none text-ok">{formatFr(c2 + s2)}</div>
        <div className="mt-0.5 text-[12px] font-semibold text-ok-deep">
          Toujours égal à 1, quel que soit l’angle !
        </div>
      </div>
    </div>
  );
}
