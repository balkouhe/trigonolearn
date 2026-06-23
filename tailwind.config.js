/** @type {import('tailwindcss').Config} */
// Palette et typographie reprises FIDELEMENT de la maquette Claude Design validee.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Couleur de marque (indigo)
        brand: {
          DEFAULT: '#4F46E5',
          dark: '#4338CA',
          light: '#EEF0FF', // fond clair des encarts/pills
          ring: '#A5B4FC',
          border: '#E0E7FF',
        },
        // Texte / surfaces neutres
        ink: '#1E293B', // texte principal + surfaces sombres (encart cours)
        muted: '#64748B',
        faint: '#94A3B8',
        steel: '#475569',
        canvas: '#F7F8FC', // fond de page
        line: '#ECEFF6', // bordures fines
        line2: '#E6E9F2', // bordures plus marquees
        // Succes (vert)
        ok: {
          DEFAULT: '#10B981',
          text: '#16A34A',
          deep: '#059669',
          bg: '#ECFDF5',
          bg2: '#DCFCE7',
          border: '#A7F3D0',
        },
        // Erreur (rose)
        bad: {
          DEFAULT: '#FB7185',
          text: '#E11D48',
          deep: '#9F1239',
          bg: '#FFF1F2',
          border: '#FECDD3',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        app: '600px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(16,24,40,0.03)',
        brand: '0 8px 20px -8px rgba(79,70,229,0.6)',
        'brand-lg': '0 16px 32px -14px rgba(79,70,229,0.65)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'none' },
        },
        pop: {
          '0%': { transform: 'scale(.94)', opacity: '0' },
          '60%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .4s ease',
        pop: 'pop .3s ease',
      },
    },
  },
  plugins: [],
};
