/**
 * Design tokens issus du design system Stitch (design/stitch/ka_i_congo_design_system.md).
 * Noms simplifiés : "primary" = bleu marine maritime, "accent" = or sécurité industrielle.
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#FEBB30', dark: '#7D5800', on: '#271900' },
        success: '#166534',
        primary: { DEFAULT: '#040B3F', container: '#1B2254' },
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
      },
      fontFamily: {
        headline: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        body: ['Alata', 'system-ui', 'sans-serif'],
        mono: ['"Spline Sans Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.75px', fontWeight: '700' }],
        'display-sm': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '42px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-lg-mobile': ['26px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '700' }],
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
      transitionDuration: { state: '120ms', enter: '220ms', exit: '150ms' },
      transitionTimingFunction: {
        enter: 'cubic-bezier(0.2, 0, 0, 1)',
        exit: 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
  plugins: [],
};
