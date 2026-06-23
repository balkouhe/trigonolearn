// =============================================================================
// ECRAN — Resultat d'un module (score + recap des erreurs + export)
// =============================================================================
import { useState } from 'react';
import { messageScore } from '../core/scoring.js';
import { cleSuivante } from '../data/modules.js';
import { estDeverrouille, estTermine } from '../core/progression.js';
import { useProfil } from '../hooks/useProfil.jsx';
import CercleScore from '../components/ui/CercleScore.jsx';
import RecapReponses from '../components/question/RecapReponses.jsx';
import ChampNom from '../components/ui/ChampNom.jsx';

export default function ModuleResultat({ cle, resultat, questions, naviguer }) {
  const { profil, definirNom } = useProfil();
  const msg = messageScore(resultat.ratio);
  const suivante = cleSuivante(cle);
  // La section suivante n'est proposee que si l'enseignant l'a deja ouverte.
  const suivanteOuverte = estDeverrouille(profil, suivante) || estTermine(profil, suivante);

  const [nom, setNom] = useState(profil.nom || '');
  const [nomManquant, setNomManquant] = useState(false);

  function allerSuivant() {
    if (suivante === 'test_final') naviguer({ nom: 'test_final' });
    else naviguer({ nom: 'cours', cle: suivante });
  }

  // jsPDF est lourd : on le charge a la demande (au clic) pour alleger le 1er chargement.
  async function exporterPdf() {
    if (!nom.trim()) {
      setNomManquant(true);
      return;
    }
    definirNom(nom);
    const { telechargerRecapitulatif } = await import('../core/pdf.js');
    telechargerRecapitulatif({ ...profil, nom: nom.trim() });
  }

  return (
    <div className="px-[18px] pb-9 pt-8 text-center animate-fadeUp">
      <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-ok-bg2 px-[13px] py-1.5 text-[12px] font-extrabold text-ok-text">
        ✓ Module terminé !
      </span>

      <CercleScore score={resultat.correct} total={resultat.total} />

      <h2 className="mb-1.5 text-[24px] font-extrabold tracking-tight">{msg.titre}</h2>
      <p className="mx-auto mb-6 max-w-[38ch] text-[15px] leading-normal text-muted">{msg.texte}</p>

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
        {suivanteOuverte ? (
          <button
            onClick={allerSuivant}
            className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
          >
            {suivante === 'test_final' ? 'Passer au test final →' : 'Section suivante →'}
          </button>
        ) : (
          <>
            <p className="mb-1 text-[13px] leading-snug text-faint">
              La section suivante s’ouvrira après la prochaine séance, avec le code de ton professeur.
            </p>
            <button
              onClick={() => naviguer({ nom: 'accueil' })}
              className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
            >
              Retour à l’accueil
            </button>
          </>
        )}
        <div className="flex gap-2.5">
          <button
            onClick={() => naviguer({ nom: 'exercices', cle })}
            className="focus-ring flex-1 rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
          >
            Rejouer
          </button>
          <button
            onClick={exporterPdf}
            className="focus-ring flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Exporter (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
