/** @type {import('tailwindcss').Config} */
// Brand colours come from CSS variables so every survey model has its own look.
const v = name => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#17140F', soft: '#3B362E', muted: '#6F685C' },
        paper: v('paper'),
        line: '#E7E0D3',
        night: '#120E0A',
        brand: { DEFAULT: v('brand'), dark: v('brand-dark'), soft: v('brand-soft') },
        gold: { DEFAULT: '#E8A33D', light: '#F6C66B', dark: '#B9771E', soft: '#FBF1E0' },
        // status colours (always shown with a text label)
        good: '#1F8A5B',
        mid: '#9A9284',
        bad: '#C8402F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        brand: ['Cinzel', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(23,20,15,0.16)',
        glow: '0 20px 60px -18px rgb(var(--brand) / 0.55)',
      },
    },
  },
  plugins: [],
};
