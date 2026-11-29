/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#0a0a0a',
          850: '#101012',
          800: '#141414',
          700: '#1a1a1a',
        },
        accent: {
          purple: '#7c3aed',
          amber: '#f59e0b',
        },
        muted: '#a1a1aa',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      boxShadow: {
        glow: '0 10px 34px -14px rgba(124,58,237,0.55), 0 10px 34px -18px rgba(245,158,11,0.4)',
        card: '0 24px 70px -34px rgba(0,0,0,0.95)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(110deg, #7c3aed 0%, #a855f7 45%, #f59e0b 100%)',
      },
    },
  },
  plugins: [],
}
