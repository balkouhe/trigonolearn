// =============================================================================
// UI — Mini-rendu de texte enrichi : **gras**, *italique* et retours a la ligne
// =============================================================================
// Permet d'ecrire le contenu des cours simplement, sans dependance Markdown.
import { Fragment } from 'react';

export default function RichText({ children }) {
  const texte = String(children ?? '');
  const lignes = texte.split('\n');
  return (
    <>
      {lignes.map((ligne, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {rendreInline(ligne)}
        </Fragment>
      ))}
    </>
  );
}

function rendreInline(ligne) {
  // Decoupe en conservant **gras** et *italique*
  const morceaux = ligne.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return morceaux.map((m, i) => {
    if (m.startsWith('**') && m.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-ink">
          {m.slice(2, -2)}
        </strong>
      );
    }
    if (m.startsWith('*') && m.endsWith('*')) {
      return <em key={i}>{m.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{m}</Fragment>;
  });
}
