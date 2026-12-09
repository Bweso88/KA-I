/**
 * Design tokens issus du design system Stitch (design/stitch/ka_i_congo_design_system.md).
 * Noms simplifiés : "primary" = bleu marine maritime, "accent" = or sécurité industrielle.
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./src/**/*.{html,js}', './vite-plugin-i18n.js'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#FEBB30', light: '#FFD37A', dark: '#7D5800', on: '#271900' },
        success: '#166534',
        primary: { DEFAULT: '#040B3F', container: '#1B2254', light: '#2B3478' },
        surface: {
          DEFAULT: '#FAF8FF',
          lowest: '#FFFFFF',
          low: '#F2F3FF',
          container: '#EAEDFF',
          high: '#E3E7FC',
          highest: '#DDE2F6',
        },
        ink: { DEFAULT: '#161B29', variant: '#46464F' },
        outline: { DEFAULT: '#767680', variant: '#C7C5D0' },
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },
      fontFamily: {
        headline: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        body: ['Alata', 'system-ui', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(2.5rem, 1.6rem + 3.8vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.75px', fontWeight: '700' }],
        'display-sm': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['clamp(1.75rem, 1.3rem + 1.6vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '30px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-sm': ['18px', { lineHeight: '24px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'body-md': ['15px', { lineHeight: '24px' }],
        'body-sm': ['13px', { lineHeight: '20px' }],
        'label-lg': ['15px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.4px', fontWeight: '600' }],
        'mono-md': ['14px', { lineHeight: '20px', fontWeight: '500' }],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(4 11 63 / 0.04), 0 8px 24px -8px rgb(4 11 63 / 0.10)',
        lift: '0 2px 4px rgb(4 11 63 / 0.06), 0 24px 48px -16px rgb(4 11 63 / 0.22)',
        glow: '0 10px 30px -10px rgb(254 187 48 / 0.65)',
      },
      transitionDuration: { state: '120ms', enter: '220ms', exit: '150ms', slow: '600ms' },
      transitionTimingFunction: {
        enter: 'cubic-bezier(0.2, 0, 0, 1)',
        exit: 'cubic-bezier(0.3, 0, 1, 1)',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        'scroll-hint': { '0%,100%': { transform: 'translateY(0)', opacity: '1' }, '50%': { transform: 'translateY(6px)', opacity: '.5' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'scroll-hint': 'scroll-hint 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
