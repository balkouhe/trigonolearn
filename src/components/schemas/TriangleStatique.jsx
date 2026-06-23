// =============================================================================
// SCHEMA STATIQUE PARAMETRABLE — illustre les enonces d'exercices
// =============================================================================
// Un seul composant, plusieurs "variantes" pilotees par le champ "schema" de la
// question. Reutilisable via props (variant). Geometrie type maquette exercice.
import { cosDeg, sinDeg, round } from '../../core/trigo.js';

// Triangle de base : A bas-gauche (aigu), C bas-droite (angle droit), B haut-droite (aigu)
const A = { x: 30, y: 130 };
const C = { x: 195, y: 130 };
const B = { x: 195, y: 45 };

// Configuration par variante : quel(s) angle(s) marquer, quels cotes nommer.
const CONFIG = {
  triangle_rect_base: { angle: null, cotes: { hypotenuse: true } },
  triangle_rect_angle_marque: { angle: 'x', cotes: { adjacent: true, oppose: true } },
  triangle_long_AB: { angle: 'x', cotes: { adjacent: true, hypotenuse: true } },
  triangle_long_hyp: { angle: 'x', cotes: { oppose: true, hypotenuse: true } },
  triangle_angle_inconnu: { angle: '?', cotes: { adjacent: true, oppose: true } },
  triangle_complementaires: { angle: 'a', angleB: 'b', cotes: {} },
};

export default function TriangleStatique({ variant = 'triangle_rect_angle_marque' }) {
  // Variantes "valeurs remarquables" : triangle dimensionne au vrai angle
  if (variant === 'triangle_remarquable_30_60') return <TriangleAngle deg={30} second="60°" />;
  if (variant === 'triangle_remarquable_45') return <TriangleAngle deg={45} />;

  const cfg = CONFIG[variant] || CONFIG.triangle_rect_angle_marque;

  // Arc de l'angle en A
  const arcA = `M ${A.x + 28} ${A.y} A 28 28 0 0 0 ${round(A.x + 28 * Math.cos(angleAB()), 1)} ${round(
    A.y - 28 * Math.sin(angleAB()),
    1
  )}`;
  // Arc de l'angle en B (pour complementaires)
  const arcB = `M ${B.x} ${B.y + 26} A 26 26 0 0 0 ${round(B.x - 26 * Math.sin(angleBA()), 1)} ${round(
    B.y + 26 * Math.cos(angleBA()),
    1
  )}`;

  return (
    <svg viewBox="0 0 250 160" className="block h-auto w-[240px] max-w-full" role="img" aria-label="Triangle rectangle de l'énoncé">
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill="#EEF0FF" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={cfg.cotes.adjacent ? '#4F46E5' : '#1E293B'} strokeWidth="4" strokeLinecap="round" />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={cfg.cotes.oppose ? '#10B981' : '#1E293B'} strokeWidth="4" strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <polyline points={`${C.x - 13},${C.y} ${C.x - 13},${C.y - 13} ${C.x},${C.y - 13}`} fill="none" stroke="#1E293B" strokeWidth="2" />

      {cfg.angle && <path d={arcA} fill="none" stroke="#94A3B8" strokeWidth="2" />}
      {cfg.angle && (
        <text x={A.x + 34} y={A.y - 6} fontSize="14" fontWeight="800" fill="#1E293B">{cfg.angle}</text>
      )}
      {cfg.angleB && <path d={arcB} fill="none" stroke="#94A3B8" strokeWidth="2" />}
      {cfg.angleB && (
        <text x={B.x - 22} y={B.y + 22} fontSize="14" fontWeight="800" fill="#1E293B" textAnchor="end">{cfg.angleB}</text>
      )}

      {cfg.cotes.adjacent && (
        <text x={(A.x + C.x) / 2} y={A.y + 18} fontSize="11" fontWeight="700" fill="#4F46E5" textAnchor="middle">adjacent</text>
      )}
      {cfg.cotes.oppose && (
        <text x={C.x + 5} y={(C.y + B.y) / 2} fontSize="11" fontWeight="700" fill="#10B981">oppose</text>
      )}
      {cfg.cotes.hypotenuse && (
        <text x={(A.x + B.x) / 2 - 6} y={(A.y + B.y) / 2 - 8} fontSize="11" fontWeight="700" fill="#475569" textAnchor="end">hypotenuse</text>
      )}
    </svg>
  );
}

// Angle de la direction A->B (au-dessus de l'horizontale)
function angleAB() {
  return Math.atan2(A.y - B.y, B.x - A.x);
}
// Angle de la direction B->A (utilise pour l'arc en B)
function angleBA() {
  return Math.atan2(B.x - A.x, A.y - B.y);
}

// Triangle dimensionne a un angle precis (valeurs remarquables dans un enonce)
function TriangleAngle({ deg, second }) {
  const hyp = 150;
  const ax = 35;
  const ay = 130;
  const adj = hyp * cosDeg(deg);
  const opp = hyp * sinDeg(deg);
  const cx = ax + adj;
  const by = ay - opp;
  const r1 = (n) => round(n, 1);
  return (
    <svg viewBox="0 0 220 150" className="block h-auto w-[220px] max-w-full" role="img" aria-label={`Triangle de l'angle ${deg} degrés`}>
      <polygon points={`${ax},${ay} ${r1(cx)},${ay} ${r1(cx)},${r1(by)}`} fill="#EEF0FF" />
      <line x1={ax} y1={ay} x2={r1(cx)} y2={ay} stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
      <line x1={r1(cx)} y1={ay} x2={r1(cx)} y2={r1(by)} stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
      <line x1={ax} y1={ay} x2={r1(cx)} y2={r1(by)} stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <polyline points={`${r1(cx) - 12},${ay} ${r1(cx) - 12},${ay - 12} ${r1(cx)},${ay - 12}`} fill="none" stroke="#1E293B" strokeWidth="2" />
      <text x={ax + 18} y={ay - 6} fontSize="13" fontWeight="800" fill="#1E293B">{deg}°</text>
      {second && (
        <text x={r1(cx) - 6} y={r1(by) + 16} fontSize="12" fontWeight="700" fill="#94A3B8" textAnchor="end">{second}</text>
      )}
    </svg>
  );
}
