// =============================================================================
// UI — Rendu des "blocs" de cours (data -> JSX)
// =============================================================================
// Types : paragraphe | formulesSombres | memo | note | exemple | liste
import RichText from './RichText.jsx';

export default function CoursBlocs({ blocs = [] }) {
  return (
    <>
      {blocs.map((b, i) => (
        <Bloc key={i} bloc={b} />
      ))}
    </>
  );
}

function Bloc({ bloc }) {
  switch (bloc.type) {
    case 'paragraphe':
      return (
        <p className="my-3 text-[15px] leading-relaxed text-muted">
          <RichText>{bloc.texte}</RichText>
        </p>
      );

    case 'formulesSombres':
      return (
        <div className="my-[18px] rounded-2xl bg-ink px-5 py-[18px]">
          {bloc.titre && (
            <div className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-faint">{bloc.titre}</div>
          )}
          {bloc.lignes.map((l, i) => (
            <div key={i} className="my-2 flex items-baseline gap-2.5 text-[16px]">
              <span className="w-[46px] font-extrabold" style={{ color: l.nomCouleur }}>{l.nom}</span>
              <span className="text-muted">=</span>
              <span className="font-semibold" style={{ color: l.numCouleur }}>{l.num}</span>
              <span className="text-steel">⁄</span>
              <span className="font-semibold" style={{ color: l.denCouleur }}>{l.den}</span>
            </div>
          ))}
        </div>
      );

    case 'memo':
      return (
        <div className="my-4 grid grid-cols-3 gap-2">
          {bloc.items.map((it, i) => (
            <MemoCarte key={i} {...it} />
          ))}
        </div>
      );

    case 'note': {
      const ok = bloc.ton === 'ok';
      const cls = ok
        ? 'border-ok-border bg-ok-bg text-ok-deep'
        : 'border-brand-border bg-brand-light text-brand-dark';
      return (
        <div className={`my-4 rounded-2xl border p-4 ${cls}`}>
          {bloc.titre && <div className="mb-1 text-[13px] font-extrabold">{bloc.titre}</div>}
          <div className="text-[13.5px] leading-snug">
            <RichText>{bloc.texte}</RichText>
          </div>
        </div>
      );
    }

    case 'exemple':
      return (
        <div className="my-4 rounded-2xl border border-line bg-white p-4 shadow-card">
          {bloc.titre && <div className="mb-1.5 text-[12px] font-extrabold uppercase tracking-wide text-brand">{bloc.titre}</div>}
          <div className="text-[14px] leading-relaxed text-steel">
            <RichText>{bloc.texte}</RichText>
          </div>
        </div>
      );

    case 'liste':
      return (
        <ul className="my-4 flex flex-col gap-2.5">
          {bloc.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 text-[14.5px] leading-snug text-muted">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
              <span><RichText>{it}</RichText></span>
            </li>
          ))}
        </ul>
      );

    default:
      return null;
  }
}

const TONS_MEMO = {
  ok: 'bg-ok-bg border-[#D1FAE5] text-ok',
  brand: 'bg-brand-light border-brand-border text-brand',
  bad: 'bg-bad-bg border-[#FFE4E6] text-bad',
};
const SOUS_MEMO = { ok: 'text-ok-deep', brand: 'text-brand-dark', bad: 'text-bad-text' };

function MemoCarte({ sigle, sous, ton = 'brand' }) {
  return (
    <div className={`rounded-2xl border px-2 py-3 text-center ${TONS_MEMO[ton]}`}>
      <div className="text-[19px] font-extrabold tracking-wide">{sigle}</div>
      <div className={`mt-0.5 text-[10.5px] font-semibold ${SOUS_MEMO[ton]}`}>{sous}</div>
    </div>
  );
}
