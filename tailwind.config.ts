import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // AMOLED-first surfaces
        ink: {
          0: '#000000',
          50: '#050608',
          100: '#0A0C10',
          200: '#0F1217',
          300: '#13171E',
          400: '#181D26',
          500: '#1E2430',
          600: '#272E3C',
          700: '#323A4A',
          800: '#3F4858',
          900: '#525C6E',
        },
        // SPYNEX neon emerald
        spynex: {
          50: '#E6FFF5',
          100: '#B8FFE3',
          200: '#86FFCD',
          300: '#4DFFB4',
          400: '#1FFA9C',
          500: '#00E68A',
          600: '#00C575',
          700: '#00A361',
          800: '#00824D',
          900: '#005E37',
          DEFAULT: '#00E68A',
          glow: '#3DFFB1',
          deep: '#003E25',
          black: '#000000',
          dark: '#0a0a0a',
          card: '#111111',
          border: '#1a1a1a',
          green: '#4fffb0',
          'green-dim': '#00e676',
          'green-glow': 'rgba(79,255,176,0.15)',
          'green-border': 'rgba(79,255,176,0.3)',
          text: '#ffffff',
          muted: '#888888',
          danger: '#ff4444',
        },
        edge: {
          DEFAULT: 'rgba(0, 230, 138, 0.18)',
          strong: 'rgba(0, 230, 138, 0.35)',
        },
      },
      backgroundImage: {
        'spynex-radial':
          'radial-gradient(1200px 600px at 50% -10%, rgba(0,230,138,0.10), transparent 60%), radial-gradient(800px 400px at 100% 110%, rgba(0,230,138,0.06), transparent 60%)',
        'glass-hl':
          'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.00) 35%, rgba(0,230,138,0.04) 100%)',
        'edge-line':
          'linear-gradient(90deg, transparent, rgba(0,230,138,0.55), transparent)',
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(0, 230, 138, 0.25)',
        'glow-md': '0 0 24px rgba(0, 230, 138, 0.35), 0 0 4px rgba(0,230,138,0.5)',
        'glow-lg':
          '0 0 48px rgba(0, 230, 138, 0.40), 0 0 8px rgba(0, 230, 138, 0.55)',
        'inset-edge': 'inset 0 0 0 1px rgba(0,230,138,0.18)',
        'glass':
          '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(255,255,255,0.04), 0 24px 60px -20px rgba(0,0,0,0.65)',
      },
      fontFamily: {
        sans: [
          'InterVariable',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
        display: ['"Space Grotesk"', 'InterVariable', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.22em',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snap: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        250: '250ms',
        400: '400ms',
        600: '600ms',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,230,138,0.0)' },
          '50%': { boxShadow: '0 0 32px 4px rgba(0,230,138,0.45)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 8px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        'scan-line': 'scan-line 4.5s linear infinite',
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
