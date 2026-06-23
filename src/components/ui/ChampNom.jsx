// =============================================================================
// UI — Champ "nom de l'eleve" (utilise pour le PDF et la note)
// =============================================================================
export default function ChampNom({ valeur, onChange, onBlur, erreur }) {
  return (
    <div className="mb-4 text-left">
      <label htmlFor="champ-nom" className="mb-1.5 block text-[13px] font-bold text-muted">
        Ton nom (pour le PDF et la note)
      </label>
      <input
        id="champ-nom"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder="Prénom Nom"
        aria-label="Ton nom"
        className={`focus-ring w-full rounded-2xl border-2 bg-white px-4 py-3 text-[15px] font-bold text-ink outline-none ${
          erreur ? 'border-bad' : 'border-line'
        }`}
      />
      {erreur && (
        <div className="mt-1 text-[12.5px] font-semibold text-bad">Entre ton nom avant d’exporter le PDF.</div>
      )}
    </div>
  );
}
