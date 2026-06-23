// =============================================================================
// UI — Cercle de score (vert) affiche sur les ecrans de resultat
// =============================================================================
export default function CercleScore({ score, total }) {
  return (
    <div className="mx-auto mb-[18px] flex h-[120px] w-[120px] flex-col items-center justify-center rounded-full border-[3px] border-ok-border bg-ok-bg">
      <div className="text-[34px] font-extrabold leading-none text-ok">
        {score}
        <span className="text-[18px] text-[#34D399]">/{total}</span>
      </div>
      <div className="mt-0.5 text-[11px] font-bold text-ok-deep">ton score</div>
    </div>
  );
}
