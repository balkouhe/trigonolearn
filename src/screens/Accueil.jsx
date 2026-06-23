// =============================================================================
// ECRAN — Accueil : grille des sections, progression, encart diagnostic
// =============================================================================
// Les sections sont ouvertes par l'ENSEIGNANT : une section verrouillee se
// debloque en saisissant le code donne en classe (directement sur la tuile).
import { useState } from 'react';
import { useProfil } from '../hooks/useProfil.jsx';
import { TUILES } from '../data/modules.js';
import { calculerStatuts, progressionGlobale, STATUT } from '../core/progression.js';
import { codeValide } from '../core/access.js';
import Pill from '../components/ui/Pill.jsx';

export default function Accueil({ naviguer }) {
  const { profil, deverrouiller } = useProfil();
  const statuts = calculerStatuts(profil);
  const prog = progressionGlobale(profil);
  const diagFait = profil.diagnostic?.done;

  function statutDe(tuile) {
    return tuile.type === 'test' ? statuts.testFinal : statuts.modules[tuile.cle];
  }

  function ouvrir(tuile) {
    if (tuile.type === 'test') naviguer({ nom: 'test_final' });
    else naviguer({ nom: 'cours', cle: tuile.cle });
  }

  // Tente de deverrouiller avec un code. Renvoie true si le code est bon.
  function tenter(tuile, code) {
    if (!codeValide(tuile.cle, code)) return false;
    deverrouiller(tuile.cle);
    ouvrir(tuile); // on entre directement dans la section
    return true;
  }

  return (
    <div className="px-[18px] pb-9 pt-6 animate-fadeUp">
      <h1 className="mb-2 mt-1 text-[27px] font-extrabold leading-tight tracking-tight text-balance">
        Apprends la trigonométrie, pas à pas.
      </h1>
      <p className="mb-[22px] max-w-[44ch] text-[15px] leading-normal text-muted">
        Sept modules interactifs pour maîtriser le cosinus, le sinus et la tangente — avec des schémas que tu peux manipuler du bout du doigt.
      </p>

      {/* Encart diagnostic (toujours accessible) */}
      <button
        onClick={() => naviguer({ nom: 'diagnostic' })}
        className="focus-ring mb-[26px] flex w-full cursor-pointer items-center gap-[15px] rounded-[20px] bg-brand p-5 text-left text-white shadow-brand-lg"
      >
        <span className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-[14px] bg-white/15">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="#fff" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="mb-0.5 flex flex-wrap items-center gap-2">
            <span className="text-[16px] font-extrabold">Évaluation de niveau</span>
            <span className="rounded-full bg-white px-[7px] py-[3px] text-[10px] font-extrabold uppercase tracking-wide text-brand">
              {diagFait ? `${profil.diagnostic.score}/${profil.diagnostic.total} · refaire` : 'À faire d’abord'}
            </span>
          </span>
          <span className="block text-[13px] leading-snug opacity-85">
            Un court test de 8 questions sur Pythagore, les fractions et les proportions.
          </span>
        </span>
        <span className="flex-none text-[22px]">→</span>
      </button>

      {/* En-tete parcours */}
      <div className="mb-[13px] flex items-center justify-between">
        <span className="text-[13px] font-extrabold uppercase tracking-wider text-faint">Ton parcours</span>
        <span className="text-[13px] font-bold text-faint">
          {prog.termines} / {prog.total} terminé
        </span>
      </div>

      {/* Grille des sections */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TUILES.map((tuile) => {
          const mod = profil.modules?.[tuile.cle];
          const score = tuile.type === 'test' ? profil.testFinal : mod;
          return (
            <Tuile
              key={tuile.cle}
              tuile={tuile}
              statut={statutDe(tuile)}
              score={score}
              onOuvrir={() => ouvrir(tuile)}
              onTenter={(code) => tenter(tuile, code)}
            />
          );
        })}
      </div>

      {/* Acces discret a l'espace enseignant */}
      <div className="mt-7 text-center">
        <button
          onClick={() => naviguer({ nom: 'enseignant' })}
          className="focus-ring rounded-lg px-3 py-1.5 text-[12px] font-bold text-faint underline-offset-2 hover:text-muted hover:underline"
        >
          Espace enseignant
        </button>
      </div>
    </div>
  );
}

function Tuile({ tuile, statut, score, onOuvrir, onTenter }) {
  const verrouille = statut === STATUT.VERROUILLE;
  const termine = statut === STATUT.TERMINE;
  const [ouvert, setOuvert] = useState(false);
  const [code, setCode] = useState('');
  const [erreur, setErreur] = useState(false);

  // Pastille icone + libelle de statut
  let icone, iconeCls, pillTon, pillTxt;
  if (termine) {
    icone = '✓';
    iconeCls = 'bg-ok-bg2 text-ok-text';
    pillTon = 'ok';
    pillTxt = `✓ Terminé${score ? ` · ${score.meilleurScore ?? score.score}/${score.total}` : ''}`;
  } else if (verrouille) {
    icone = '🔒';
    iconeCls = 'bg-[#EEF1F6] text-faint';
    pillTon = 'neutre';
    pillTxt = 'Code requis';
  } else {
    icone = tuile.n;
    iconeCls = 'bg-brand-border text-brand';
    pillTon = 'brand';
    pillTxt = 'Commencer →';
  }

  function soumettre(e) {
    e.preventDefault();
    const ok = onTenter(code);
    if (!ok) setErreur(true);
  }

  // --- Tuile verrouillee, en mode saisie de code ---
  if (verrouille && ouvert) {
    return (
      <div className="rounded-[18px] border-2 border-brand bg-white p-[15px] shadow-card">
        <div className="mb-2 text-[14px] font-bold text-ink">{tuile.titre}</div>
        <form onSubmit={soumettre}>
          <label className="mb-1.5 block text-[12.5px] font-semibold text-muted">
            Entre le code donné par ton professeur
          </label>
          <div className="flex gap-2">
            <input
              autoFocus
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setErreur(false);
              }}
              placeholder="ex. VOCAB12"
              aria-label={`Code pour ${tuile.titre}`}
              className={`focus-ring w-full min-w-0 rounded-xl border-2 bg-white px-3 py-2.5 text-[15px] font-bold uppercase text-ink outline-none ${
                erreur ? 'border-bad' : 'border-line'
              }`}
            />
            <button
              type="submit"
              className="focus-ring whitespace-nowrap rounded-xl border-none bg-brand px-4 text-[14px] font-extrabold text-white"
            >
              Valider
            </button>
          </div>
        </form>
        {erreur && (
          <div className="mt-2 text-[12.5px] font-semibold text-bad">
            Code incorrect — redemande-le à ton professeur.
          </div>
        )}
        <button
          onClick={() => {
            setOuvert(false);
            setErreur(false);
            setCode('');
          }}
          className="focus-ring mt-2 rounded-lg text-[12.5px] font-bold text-faint hover:text-muted"
        >
          Annuler
        </button>
      </div>
    );
  }

  // --- Tuile cliquable (disponible / terminee / verrouillee-fermee) ---
  const onClick = verrouille ? () => setOuvert(true) : onOuvrir;
  return (
    <button
      onClick={onClick}
      aria-label={`${tuile.titre} — ${pillTxt}`}
      className="focus-ring flex cursor-pointer items-start gap-3 rounded-[18px] border border-line bg-white p-[15px] text-left shadow-card transition hover:border-brand-border"
    >
      <span className={`flex h-[38px] w-[38px] flex-none items-center justify-center rounded-xl text-[16px] font-extrabold ${iconeCls}`}>
        {icone}
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-0.5 block text-[15px] font-bold leading-tight text-ink">{tuile.titre}</span>
        <span className="mb-2.5 block text-[12.5px] leading-snug text-faint">{tuile.desc}</span>
        <Pill ton={pillTon}>{pillTxt}</Pill>
      </span>
    </button>
  );
}
