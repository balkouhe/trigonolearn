// =============================================================================
// ECRAN — Espace enseignant (protege par le code maitre)
// =============================================================================
// Affiche la liste des codes de section pour que l'enseignant puisse les donner
// en classe. Protege par le CODE_ENSEIGNANT pour rester cache des eleves.
import { useState } from 'react';
import { MODULES, TEST_FINAL_META } from '../data/modules.js';
import { CODES } from '../data/codes.js';
import { codeEnseignantValide } from '../core/access.js';
import { useProfil } from '../hooks/useProfil.jsx';

export default function EspaceEnseignant({ naviguer }) {
  const { deverrouillerTout, reinitialiser } = useProfil();
  const [authentifie, setAuthentifie] = useState(false);
  const [saisie, setSaisie] = useState('');
  const [erreur, setErreur] = useState(false);

  function entrer(e) {
    e.preventDefault();
    if (codeEnseignantValide(saisie)) setAuthentifie(true);
    else setErreur(true);
  }

  // --- Ecran de connexion ---
  if (!authentifie) {
    return (
      <div className="px-[18px] pb-9 pt-8 animate-fadeUp">
        <h1 className="mb-1.5 text-[24px] font-extrabold tracking-tight">Espace enseignant</h1>
        <p className="mb-6 text-[14px] leading-normal text-muted">
          Cet espace liste les codes à donner aux élèves. Entre le code enseignant pour y accéder.
        </p>
        <form onSubmit={entrer} className="flex flex-col gap-3">
          <input
            autoFocus
            type="password"
            value={saisie}
            onChange={(e) => {
              setSaisie(e.target.value);
              setErreur(false);
            }}
            placeholder="Code enseignant"
            aria-label="Code enseignant"
            className={`focus-ring w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-[16px] font-bold text-ink outline-none ${
              erreur ? 'border-bad' : 'border-line'
            }`}
          />
          {erreur && <div className="text-[13px] font-semibold text-bad">Code enseignant incorrect.</div>}
          <button
            type="submit"
            className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
          >
            Accéder
          </button>
          <button
            type="button"
            onClick={() => naviguer({ nom: 'accueil' })}
            className="focus-ring rounded-lg py-1 text-[13px] font-bold text-faint hover:text-muted"
          >
            Retour à l’accueil
          </button>
        </form>
      </div>
    );
  }

  // --- Panneau enseignant ---
  const lignes = [...MODULES, TEST_FINAL_META];
  return (
    <div className="px-[18px] pb-9 pt-6 animate-fadeUp">
      <span className="mb-2 inline-block rounded-full bg-brand-light px-[11px] py-[5px] text-[12px] font-extrabold text-brand">
        Espace enseignant
      </span>
      <h1 className="mb-1.5 text-[24px] font-extrabold tracking-tight">Codes des sections</h1>
      <p className="mb-5 text-[14px] leading-normal text-muted">
        Donne le code d’une section à tes élèves après l’avoir expliquée en classe. Ils le
        saisissent sur la tuile correspondante pour s’entraîner.
      </p>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        {lignes.map((s, i) => (
          <div
            key={s.cle}
            className={`flex items-center justify-between gap-3 px-4 py-3 ${i > 0 ? 'border-t border-line' : ''}`}
          >
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-ink">
                {s.n}. {s.titre}
              </div>
              <div className="text-[12px] text-faint">{s.desc}</div>
            </div>
            <code className="flex-none rounded-lg bg-canvas px-3 py-1.5 text-[14px] font-extrabold tracking-wide text-brand">
              {CODES[s.cle]}
            </code>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-white p-4">
        <div className="mb-1 text-[12px] font-extrabold uppercase tracking-wide text-faint">Astuce</div>
        <p className="text-[13px] leading-snug text-muted">
          Tu peux changer tous les codes dans le fichier <code className="font-bold text-ink">src/data/codes.js</code>,
          puis redéployer. Les codes sont insensibles à la casse, aux espaces et aux tirets.
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        <button
          onClick={() => deverrouillerTout([...MODULES.map((m) => m.cle), 'test_final'])}
          className="focus-ring w-full rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
        >
          Tout déverrouiller (démonstration)
        </button>
        <button
          onClick={reinitialiser}
          className="focus-ring w-full rounded-2xl border border-line2 bg-white px-4 py-3.5 text-[15px] font-bold text-steel"
        >
          Réinitialiser la progression de cet appareil
        </button>
        <button
          onClick={() => naviguer({ nom: 'accueil' })}
          className="focus-ring w-full rounded-2xl border-none bg-brand px-5 py-4 text-[16px] font-extrabold text-white shadow-brand"
        >
          Retour à l’accueil
        </button>
      </div>
    </div>
  );
}
