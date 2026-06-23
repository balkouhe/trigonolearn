// =============================================================================
// ECRAN — Vue d'un resultat partage (ouvert depuis un lien #partage=...)
// =============================================================================
import CercleScore from '../components/ui/CercleScore.jsx';

export default function PartageVue({ partage, naviguer }) {
  const score = partage?.score ?? 0;
  const total = partage?.total ?? 10;

  return (
    <div className="px-[18px] pb-9 pt-8 text-center animate-fadeUp">
      <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-brand-light px-[13px] py-1.5 text-[12px] font-extrabold text-brand">
        Résultat partagé
      </span>
      <CercleScore score={score} total={total} />
      <h2 className="mb-1.5 text-[24px] font-extrabold tracking-tight">Un élève a terminé TrigonoLearn !</h2>
      <p className="mx-auto mb-6 max-w-[38ch] text-[15px] leading-normal text-muted">
        Il a obtenu {score} sur {total} au test final. À ton tour d’apprendre la trigonométrie, pas à pas.
      </p>
      <button
        onClick={() => naviguer({ nom: 'accueil' })}
        className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
      >
        Découvrir TrigonoLearn →
      </button>
    </div>
  );
}
