import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '360px',
      mobile: '430px',
      tablet: '768px',
      desktop: '1024px',
      wide: '1440px',
      ultra: '1920px',
    },
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated) / <alpha-value>)',
          muted: 'rgb(var(--color-surface-muted) / <alpha-value>)',
        },
        card: 'rgb(var(--color-card) / <alpha-value>)',
        border: {
          DEFAULT: 'rgb(var(--color-border) / <alpha-value>)',
          strong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        },
        text: {
          primary: 'rgb(var(--color-text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
          inverse: 'rgb(var(--color-text-inverse) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          soft: 'rgb(var(--color-accent-soft) / <alpha-value>)',
          strong: 'rgb(var(--color-accent-strong) / <alpha-value>)',
        },
        glow: {
          cyan: 'rgb(var(--color-glow-cyan) / <alpha-value>)',
          deep: 'rgb(var(--color-glow-deep) / <alpha-value>)',
        },
      },
      backgroundImage: {
        'qyvex-radial':
          'radial-gradient(1100px 620px at 50% -10%, rgba(0,229,255,0.12), transparent 62%), radial-gradient(760px 420px at 100% 100%, rgba(0,124,255,0.10), transparent 64%)',
        'glass-hl':
          'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.00) 35%, rgba(0,229,255,0.05) 100%)',
        'edge-line':
          'linear-gradient(90deg, transparent, rgba(0,229,255,0.58), transparent)',
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(0, 229, 255, 0.24)',
        'glow-md': '0 0 26px rgba(0, 229, 255, 0.30), 0 0 4px rgba(84, 244, 255, 0.42)',
        'glow-lg':
          '0 0 52px rgba(0, 229, 255, 0.34), 0 0 8px rgba(84, 244, 255, 0.48)',
        'inset-edge': 'inset 0 0 0 1px rgba(0,229,255,0.18)',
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
        brand: '0.2em',
      },
      fontSize: {
        'heading-1': ['clamp(2.5rem, 9vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
        'heading-2': ['clamp(2rem, 6vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
        'heading-3': ['clamp(1.5rem, 4vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        body: ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.55' }],
        caption: ['0.75rem', { lineHeight: '1.45', letterSpacing: '0.03em' }],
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
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0,229,255,0.0)' },
          '50%': { boxShadow: '0 0 32px 4px rgba(0,229,255,0.36)' },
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
