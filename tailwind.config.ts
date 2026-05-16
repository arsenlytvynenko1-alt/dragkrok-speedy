import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        carbon: '#171717',
        speedy: {
          DEFAULT: '#E32119',
          dark: '#B81813',
          glow: '#FF3A30',
        },
        paper: '#F5F5F5',
        cream: '#FAFAFA',
        mute: '#737373',
        success: '#16A34A',
        danger: '#DC2626',
      },
      fontFamily: {
        display: ['Anton', 'system-ui', 'sans-serif'],
        archivo: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '24px',
        btn: '12px',
        input: '12px',
      },
      boxShadow: {
        card: '0 4px 24px -8px rgba(10, 10, 10, 0.08)',
        cta: '0 8px 20px -4px rgba(227, 33, 25, 0.35)',
        hero: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
