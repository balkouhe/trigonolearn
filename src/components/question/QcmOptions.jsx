// =============================================================================
// QUESTION — Liste d'options QCM / vrai-faux
// =============================================================================
// Gere les deux modes :
//   - non corrige (diagnostic) : surligne juste la selection.
//   - corrige (exercices/test) : montre la bonne reponse et l'erreur eventuelle.
import OptionButton from './OptionButton.jsx';

export default function QcmOptions({ choix, selected, onSelect, corrige = false, bonneReponse }) {
  function etat(i) {
    if (!corrige) return selected === i ? 'selected' : 'idle';
    if (i === bonneReponse) return 'correct';
    if (i === selected) return 'wrong';
    return 'dim';
  }

  return (
    <div className="flex flex-col gap-[11px]">
      {choix.map((texte, i) => (
        <OptionButton key={i} etat={etat(i)} disabled={corrige} onClick={() => onSelect(i)}>
          {texte}
        </OptionButton>
      ))}
    </div>
  );
}
