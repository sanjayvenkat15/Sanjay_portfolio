/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080808',
          900: '#0c0c0c',
          850: '#101010',
          800: '#141414',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2c2c2c',
        },
        bone: '#f2f2ed',
        muted: '#8a8a82',
        faint: '#5a5a55',
        accent: '#ff4d1c',
        'accent-soft': '#ff7a4d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
        ultra: '0.3em',
      },
      lineHeight: {
        tightest: '0.9',
        tighter: '1.0',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
