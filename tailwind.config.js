/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: '#060d24',
          panel: '#0b1633',
          panel2: '#101d42',
          card: '#081129',
          border: '#1d2c58',
          accent: '#8fb4ff',
          accent2: '#ff7ea8',
          ok: '#5fe0a5',
          warn: '#f2c063',
          text: '#e7ecff',
          dim: '#8f9fc7',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
        sans: ['Poppins', 'system-ui', 'Segoe UI', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        brand: ['Michroma', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(143,180,255,0.25), 0 8px 30px -10px rgba(110,150,255,0.45)',
        panel: '0 20px 60px -30px rgba(0,0,0,0.8)',
      },
      backgroundImage: {
        'pill-primary': 'linear-gradient(135deg, #a8c4ff 0%, #7d9ff0 55%, #6688e0 100%)',
        'pill-active': 'linear-gradient(135deg, rgba(143,180,255,0.32) 0%, rgba(100,135,230,0.18) 100%)',
      },
    },
  },
  plugins: [],
};
