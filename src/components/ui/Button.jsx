// =============================================================================
// UI — Bouton (variantes : primary / dark / secondary)
// =============================================================================
const VARIANTES = {
  primary: 'border-none bg-brand text-white shadow-brand',
  dark: 'border-none bg-ink text-white',
  secondary: 'border border-line2 bg-white text-steel',
};

export default function Button({
  variant = 'primary',
  full = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`focus-ring cursor-pointer rounded-2xl px-5 py-4 text-[16px] font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50 ${
        VARIANTES[variant]
      } ${full ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
