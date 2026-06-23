// =============================================================================
// ECRAN — Resultat du test final (score + export PDF + partage par lien)
// =============================================================================
import { useState } from 'react';
import { messageScore } from '../core/scoring.js';
import { construireLienPartage } from '../core/share.js';
import { useProfil } from '../hooks/useProfil.jsx';
import CercleScore from '../components/ui/CercleScore.jsx';
import RecapReponses from '../components/question/RecapReponses.jsx';
import ChampNom from '../components/ui/ChampNom.jsx';

export default function TestFinalResultat({ resultat, questions, naviguer }) {
  const { profil, definirNom } = useProfil();
  const [copie, setCopie] = useState(false);
  const [nom, setNom] = useState(profil.nom || '');
  const [nomManquant, setNomManquant] = useState(false);
  const msg = messageScore(resultat.ratio);

  // Chargement a la demande de jsPDF (lourd) au moment de l'export.
  async function exporterPdf() {
    if (!nom.trim()) {
      setNomManquant(true);
      return;
    }
    definirNom(nom);
    const { telechargerRecapitulatif } = await import('../core/pdf.js');
    telechargerRecapitulatif({ ...profil, nom: nom.trim() });
  }

  async function partager() {
    const lien = construireLienPartage({
      app: 'TrigonoLearn',
      score: resultat.correct,
      total: resultat.total,
    });
    try {
      await navigator.clipboard.writeText(lien);
      setCopie(true);
      setTimeout(() => setCopie(false), 2500);
    } catch {
      // Repli : on affiche le lien dans une invite
      window.prompt('Copie ce lien de partage :', lien);
    }
  }

  return (
    <div className="px-[18px] pb-9 pt-8 text-center animate-fadeUp">
      <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-ok-bg2 px-[13px] py-1.5 text-[12px] font-extrabold text-ok-text">
        🎓 Parcours terminé !
      </span>

      <CercleScore score={resultat.correct} total={resultat.total} />

      <h2 className="mb-1.5 text-[24px] font-extrabold tracking-tight">{msg.titre}</h2>
      <p className="mx-auto mb-6 max-w-[38ch] text-[15px] leading-normal text-muted">
        Tu as terminé le test final de TrigonoLearn. Tu peux exporter ton récapitulatif ou partager ton résultat.
      </p>

      <RecapReponses resultat={resultat} questions={questions} />

      <ChampNom
        valeur={nom}
        onChange={(v) => {
          setNom(v);
          setNomManquant(false);
        }}
        onBlur={() => nom.trim() && definirNom(nom)}
        erreur={nomManquant}
      />

      <div className="flex flex-col gap-2.5">
        <button
          onClick={exporterPdf}
          className="focus-ring flex w-full items-center justify-center gap-2 rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Exporter mon récapitulatif (PDF)
        </button>
        <div className="flex gap-2.5">
          <button
            onClick={partager}
            className="focus-ring flex-1 rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
          >
            {copie ? '✓ Lien copié !' : 'Partager par lien'}
          </button>
          <button
            onClick={() => naviguer({ nom: 'accueil' })}
            className="focus-ring flex-1 rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
          >
            Retour à l’accueil
          </button>
        </div>
      </div>
    </div>
  );
}
