/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B2348',
        royal: '#2563EB',
        ink: '#14233F',
        mist: '#F3F7FD',
        'royal-soft': '#E8F0FE',
        night: {
          DEFAULT: '#0B1220',
          section: '#111C30',
          card: '#17243A',
          border: '#293B55',
          text: '#F8FAFC',
          muted: '#B8C5D8',
          accent: '#60A5FA',
        },
      },
      fontFamily: {
        sans: [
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
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11, 35, 72, 0.04), 0 8px 24px -12px rgba(11, 35, 72, 0.12)',
        card: '0 1px 3px rgba(11, 35, 72, 0.05), 0 18px 40px -24px rgba(11, 35, 72, 0.22)',
        lift: '0 2px 6px rgba(11, 35, 72, 0.06), 0 28px 60px -28px rgba(11, 35, 72, 0.28)',
      },
      borderRadius: {
        '3xl': '1.75rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
