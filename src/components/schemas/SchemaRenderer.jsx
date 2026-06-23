// =============================================================================
// SCHEMA — Aiguilleur (mapping nom de schema -> composant)
// =============================================================================
// Le champ "schema" de chaque question (ou null) determine le visuel a afficher
// dans l'enonce d'un exercice. Centralise ici pour que les ecrans n'aient pas a
// connaitre le detail des schemas.
import TriangleStatique from './TriangleStatique.jsx';

export default function SchemaRenderer({ schema }) {
  if (!schema) return null;

  if (schema === 'cercle_trigo') return <CercleMini />;

  // Toutes les autres variantes sont des triangles parametrables
  return <TriangleStatique variant={schema} />;
}

// Petit cercle trigonometrique statique (pour les enonces qui s'y referent)
function CercleMini() {
  const deg = 50;
  const xr = (deg * Math.PI) / 180;
  const cx = 90 + 60 * Math.cos(xr);
  const cy = 90 - 60 * Math.sin(xr);
  return (
    <svg viewBox="0 0 180 180" className="block h-auto w-[180px] max-w-full" role="img" aria-label="Cercle trigonométrique">
      <line x1="15" y1="90" x2="165" y2="90" stroke="#E6E9F2" strokeWidth="2" />
      <line x1="90" y1="15" x2="90" y2="165" stroke="#E6E9F2" strokeWidth="2" />
      <circle cx="90" cy="90" r="60" fill="none" stroke="#CBD5E1" strokeWidth="2" />
      <line x1="90" y1="90" x2={cx.toFixed(1)} y2="90" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
      <line x1={cx.toFixed(1)} y1="90" x2={cx.toFixed(1)} y2={cy.toFixed(1)} stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
      <line x1="90" y1="90" x2={cx.toFixed(1)} y2={cy.toFixed(1)} stroke="#1E293B" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx={cx.toFixed(1)} cy={cy.toFixed(1)} r="5" fill="#1E293B" />
    </svg>
  );
}
