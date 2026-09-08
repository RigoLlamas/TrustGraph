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
          bg: '#0a0f1d',
          surface: '#111827',
          'surface-hover': '#1e293b',
          border: '#1e293b',
          'border-light': '#334155',
          blue: '#2563eb',
          'blue-light': '#3b82f6',
          'blue-dark': '#1d4ed8',
          mint: '#2563eb', // Fallback alias mapped to corporate blue
          'mint-dark': '#1d4ed8',
          amber: '#f59e0b',
          danger: '#ef4444',
          'danger-dark': '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(37, 99, 235, 0.35)',
        'glow-blue-sm': '0 0 10px rgba(59, 130, 246, 0.25)',
        'neon-mint': '0 0 15px rgba(37, 99, 235, 0.35)', // Backwards-compatible alias for corporate blue
        'neon-danger': '0 0 20px rgba(239, 68, 68, 0.35)',
        'neon-amber': '0 0 15px rgba(245, 158, 11, 0.3)',
        'card-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
