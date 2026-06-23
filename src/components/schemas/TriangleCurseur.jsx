// =============================================================================
// SCHEMA INTERACTIF — TriangleCurseur
// =============================================================================
// Triangle rectangle + curseur d'angle 0→90°. cos/sin/tan sont RECALCULES en
// direct (vraies valeurs). L'oppose (vert) et l'adjacent (indigo) sont colores
// differemment. Geometrie reprise fidelement de la maquette validee.
// Reutilisable via props (defaultAngle, showValues, showComplement).
import { useState } from 'react';
import { cosDeg, sinDeg, tanDeg, round } from '../../core/trigo.js';
import { formatFr } from '../../core/format.js';

export default function TriangleCurseur({
  defaultAngle = 35,
  showValues = true,
  showComplement = false,
}) {
  const [angle, setAngle] = useState(defaultAngle);

  // --- Geometrie (identique a la maquette) ---
  const ar = (angle * Math.PI) / 180;
  const ax = 55;
  const ay = 215;
  const hyp = 170;
  const adj = hyp * Math.cos(ar);
  const opp = hyp * Math.sin(ar);
  const cx = ax + adj;
  const cy = ay;
  const bx = cx;
  const by = ay - opp;
  const r1 = (v) => round(v, 1);

  // Marqueur d'angle droit (seulement si le triangle est assez ouvert)
  const angleDroit =
    adj > 24 && opp > 24
      ? `${r1(cx - 13)},${cy} ${r1(cx - 13)},${cy - 13} ${r1(cx)},${cy - 13}`
      : '';
  // Arc de l'angle x au sommet A
  const arc = `M ${ax + 34} ${ay} A 34 34 0 0 0 ${r1(ax + 34 * Math.cos(ar))} ${r1(
    ay - 34 * Math.sin(ar)
  )}`;

  const cosV = formatFr(cosDeg(angle));
  const sinV = formatFr(sinDeg(angle));
  const tanV = angle >= 89.5 ? '∞' : formatFr(tanDeg(angle));

  return (
    <div className="rounded-2xl border border-line bg-white p-[18px] shadow-card">
      <div className="mb-1.5 text-[13px] font-extrabold text-ink">Manipule le triangle</div>
      <div className="mb-2 text-[12.5px] leading-snug text-faint">
        Déplace le curseur : l’angle change, et les valeurs de cos, sin et tan se mettent à jour en direct.
      </div>

      <svg
        viewBox="0 0 320 260"
        className="block h-auto w-full"
        role="img"
        aria-label={`Triangle rectangle dont l'angle aigu vaut ${angle} degrés`}
      >
        <polygon points={`${ax},${ay} ${r1(cx)},${cy} ${r1(bx)},${r1(by)}`} fill="#EEF0FF" />
        {/* adjacent (indigo) */}
        <line x1={ax} y1={ay} x2={r1(cx)} y2={cy} stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
        {/* oppose (vert) */}
        <line x1={r1(cx)} y1={cy} x2={r1(bx)} y2={r1(by)} stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
        {/* hypotenuse (ardoise) */}
        <line x1={ax} y1={ay} x2={r1(bx)} y2={r1(by)} stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        {angleDroit && <polyline points={angleDroit} fill="none" stroke="#1E293B" strokeWidth="2" />}
        <path d={arc} fill="none" stroke="#94A3B8" strokeWidth="2" />
        <text x="79" y="205" fontSize="15" fontWeight="800" fill="#1E293B">x</text>

        {showComplement && opp > 30 && (
          <text x={r1(bx) - 10} y={r1(by) + 18} fontSize="12" fontWeight="700" fill="#94A3B8" textAnchor="end">
            90−x = {90 - angle}°
          </text>
        )}

        <text x={r1((ax + cx) / 2)} y="235" fontSize="12" fontWeight="700" fill="#4F46E5" textAnchor="middle">adjacent</text>
        <text x={r1(cx + 8)} y={r1((ay + by) / 2)} fontSize="12" fontWeight="700" fill="#10B981">opposé</text>
        <text x={r1((ax + bx) / 2 - 6)} y={r1((ay + by) / 2 - 8)} fontSize="12" fontWeight="700" fill="#475569" textAnchor="end">hypoténuse</text>
      </svg>

      <div className="mb-1.5 mt-2 flex items-center justify-between">
        <label htmlFor="curseur-angle" className="text-[13px] font-bold text-muted">
          Mesure de l’angle aigu
        </label>
        <span className="text-[16px] font-extrabold text-brand">x = {angle}°</span>
      </div>
      <input
        id="curseur-angle"
        type="range"
        min="0"
        max="90"
        value={angle}
        onChange={(e) => setAngle(Number(e.target.value))}
        className="focus-ring w-full"
        aria-valuetext={`${angle} degrés`}
      />

      {showValues && (
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <ValueBox label="cos x" value={cosV} bg="bg-brand-light" color="text-brand" />
          <ValueBox label="sin x" value={sinV} bg="bg-ok-bg" color="text-ok" />
          <ValueBox label="tan x" value={tanV} bg="bg-bad-bg" color="text-bad" />
        </div>
      )}
    </div>
  );
}

function ValueBox({ label, value, bg, color }) {
  return (
    <div className={`rounded-xl ${bg} px-2 py-[11px] text-center`}>
      <div className={`text-[11px] font-extrabold ${color}`}>{label}</div>
      <div className="mt-0.5 text-[20px] font-extrabold text-ink">{value}</div>
    </div>
  );
}
