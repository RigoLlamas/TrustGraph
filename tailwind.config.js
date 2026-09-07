/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0e17',
          surface: '#121824',
          'surface-hover': '#1a2234',
          border: '#1e2d42',
          'border-light': '#2d405d',
          mint: '#00e599',
          'mint-dark': '#00c784',
          amber: '#f59e0b',
          danger: '#ef4444',
          'danger-dark': '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-mint': '0 0 15px rgba(0, 229, 153, 0.35)',
        'neon-danger': '0 0 20px rgba(239, 68, 68, 0.4)',
        'neon-amber': '0 0 15px rgba(245, 158, 11, 0.35)',
        'card-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
