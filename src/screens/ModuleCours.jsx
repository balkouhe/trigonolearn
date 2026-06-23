// =============================================================================
// ECRAN — Cours d'un module (texte illustre + schema interactif)
// =============================================================================
import { getModuleMeta } from '../data/modules.js';
import CoursBlocs from '../components/ui/CoursBlocs.jsx';
import RichText from '../components/ui/RichText.jsx';
import TriangleCurseur from '../components/schemas/TriangleCurseur.jsx';
import CercleTrigo from '../components/schemas/CercleTrigo.jsx';
import TriangleVocabulaire from '../components/schemas/TriangleVocabulaire.jsx';
import TableauRemarquable from '../components/schemas/TableauRemarquable.jsx';

// Choisit le schema interactif a afficher dans le cours.
function SchemaInteractif({ meta }) {
  switch (meta.interactif) {
    case 'cercleTrigo':
      return <CercleTrigo />;
    case 'triangleVocabulaire':
      return <TriangleVocabulaire />;
    case 'tableauRemarquable':
      return <TableauRemarquable />;
    case 'triangleCurseur':
      return <TriangleCurseur showComplement={meta.cle === 'complementaires'} />;
    default:
      return null;
  }
}

export default function ModuleCours({ cle, naviguer }) {
  const meta = getModuleMeta(cle);
  if (!meta) return null;
  const { cours } = meta;

  return (
    <div className="px-[18px] pb-9 pt-6 animate-fadeUp">
      <span className="mb-3 inline-block rounded-full bg-brand-light px-[11px] py-[5px] text-[12px] font-extrabold text-brand">
        Module {meta.n} · Cours
      </span>
      <h1 className="mb-2.5 text-[25px] font-extrabold tracking-tight text-ink">{cours.titre}</h1>
      <p className="mb-1 text-[15px] leading-relaxed text-muted">
        <RichText>{cours.intro}</RichText>
      </p>

      <CoursBlocs blocs={cours.blocs} />

      <div className="my-5">
        <SchemaInteractif meta={meta} />
      </div>

      <button
        onClick={() => naviguer({ nom: 'exercices', cle })}
        className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
      >
        Passer aux exercices →
      </button>
    </div>
  );
}
