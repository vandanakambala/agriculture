/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        field: {
          bg: '#0B0D0C',
          surface: '#121614',
          card: '#171B19',
          border: '#242C28',
          subtle: '#2E3833',
          text: '#F4F4F0',
          muted: '#8A9A90',
        },
        cyan: {
          glow: '#00F0FF',
        },
        amber: {
          glow: '#FFB703',
        },
        orange: {
          glow: '#FF8C00',
        },
        red: {
          glow: '#FF4D4D',
        },
        green: {
          healthy: '#10B981',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace', 'Courier New'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'scan-line': 'scan 2.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-spin': 'radarSpin 4s linear infinite',
        'ripple': 'ripple 3s cubic-bezier(0, 0.2, 0.8, 1) infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(0%)' },
          '50%': { transform: 'translateY(100%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 8px rgba(255, 183, 3, 0.6))' },
          '50%': { opacity: '0.5', filter: 'drop-shadow(0 0 2px rgba(255, 183, 3, 0.2))' },
        },
        radarSpin: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
