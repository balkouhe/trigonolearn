// =============================================================================
// SCHEMA INTERACTIF — TableauRemarquable
// =============================================================================
// Tableau des valeurs exactes pour 0/30/45/60/90. Cliquer sur une colonne
// (un angle) met la colonne en evidence et affiche le triangle correspondant.
import { useState } from 'react';
import { VALEURS_REMARQUABLES, cosDeg, sinDeg, round } from '../../core/trigo.js';

export default function TableauRemarquable({ defaultAngle = 30 }) {
  const [deg, setDeg] = useState(defaultAngle);

  return (
    <div className="rounded-2xl border border-line bg-white p-[18px] shadow-card">
      <div className="mb-1.5 text-[13px] font-extrabold text-ink">Le tableau des valeurs</div>
      <div className="mb-3 text-[12.5px] leading-snug text-faint">
        Clique sur un angle pour voir le triangle qui lui correspond.
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-[13px]">
          <thead>
            <tr>
              <th className="p-2 text-left text-[11px] font-extrabold uppercase tracking-wide text-faint">Angle</th>
              {VALEURS_REMARQUABLES.map((v) => (
                <th key={v.deg} className="p-1">
                  <button
                    onClick={() => setDeg(v.deg)}
                    aria-pressed={deg === v.deg}
                    className={`focus-ring w-full rounded-lg px-2 py-1.5 font-extrabold transition ${
                      deg === v.deg ? 'bg-brand text-white' : 'bg-canvas text-ink hover:bg-brand-light'
                    }`}
                  >
                    {v.deg}°
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Ligne label="cos" champ="cos" deg={deg} />
            <Ligne label="sin" champ="sin" deg={deg} />
            <Ligne label="tan" champ="tan" deg={deg} />
          </tbody>
        </table>
      </div>

      <TriangleRemarquable deg={deg} />
    </div>
  );
}

function Ligne({ label, champ, deg }) {
  const couleur = { cos: 'text-brand', sin: 'text-ok', tan: 'text-bad' }[champ];
  return (
    <tr className="border-t border-line">
      <td className={`p-2 text-left font-extrabold ${couleur}`}>{label}</td>
      {VALEURS_REMARQUABLES.map((v) => (
        <td
          key={v.deg}
          className={`p-2 font-semibold ${deg === v.deg ? 'bg-brand-light text-ink' : 'text-steel'}`}
        >
          {v[champ].exact}
        </td>
      ))}
    </tr>
  );
}

// Petite illustration du triangle pour l'angle choisi.
function TriangleRemarquable({ deg }) {
  const v = VALEURS_REMARQUABLES.find((x) => x.deg === deg);

  if (deg === 0 || deg === 90) {
    return (
      <div className="mt-3 rounded-xl bg-canvas p-3 text-center text-[13px] font-semibold text-muted">
        {deg === 0
          ? 'À 0°, le triangle est complètement aplati : cos = 1 et sin = 0.'
          : 'À 90°, le triangle est « debout » : cos = 0 et sin = 1 (la tangente n’existe pas).'}
      </div>
    );
  }

  // Triangle rectangle a l'echelle : hypotenuse = 150 px
  const hyp = 150;
  const ax = 45;
  const ay = 150;
  const adj = hyp * cosDeg(deg);
  const opp = hyp * sinDeg(deg);
  const cx = ax + adj;
  const bx = cx;
  const by = ay - opp;
  const r1 = (n) => round(n, 1);

  return (
    <div className="mt-3 rounded-xl bg-canvas p-3">
      <svg viewBox="0 0 260 180" className="mx-auto block h-auto w-full max-w-[260px]" role="img" aria-label={`Triangle de l'angle ${deg} degrés`}>
        <polygon points={`${ax},${ay} ${r1(cx)},${ay} ${r1(bx)},${r1(by)}`} fill="#EEF0FF" />
        <line x1={ax} y1={ay} x2={r1(cx)} y2={ay} stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
        <line x1={r1(cx)} y1={ay} x2={r1(bx)} y2={r1(by)} stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
        <line x1={ax} y1={ay} x2={r1(bx)} y2={r1(by)} stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <polyline points={`${r1(cx) - 12},${ay} ${r1(cx) - 12},${ay - 12} ${r1(cx)},${ay - 12}`} fill="none" stroke="#1E293B" strokeWidth="2" />
        <text x={ax + 20} y={ay - 6} fontSize="13" fontWeight="800" fill="#1E293B">{deg}°</text>
        <text x={r1((ax + cx) / 2)} y={ay + 18} fontSize="11" fontWeight="700" fill="#4F46E5" textAnchor="middle">cos = {v.cos.exact}</text>
        <text x={r1(cx + 6)} y={r1((ay + by) / 2)} fontSize="11" fontWeight="700" fill="#10B981">sin = {v.sin.exact}</text>
      </svg>
    </div>
  );
}
