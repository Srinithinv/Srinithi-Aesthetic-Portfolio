/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      colors: {
        background: '#FDF8FA',
        charcoal: '#2D1B2E',
        ai: {
          pink: '#F472B6',
          purple: '#C084FC',
          peach: '#FDA4AF',
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(244, 114, 182, 0.05)',
        'glass-hover': '0 8px 32px 0 rgba(244, 114, 182, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.6) inset',
        'glow': '0 0 20px rgba(244, 114, 182, 0.4)',
        'glow-purple': '0 0 20px rgba(192, 132, 252, 0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
