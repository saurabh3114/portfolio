/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-dark': '#0a0e27',
        'secondary-dark': '#141829',
        'card-dark': '#1a1f35',
        'accent-blue': '#3b82f6',
        'accent-indigo': '#4f46e5',
        'accent-purple': '#7c3aed',
        'accent-violet': '#a855f7',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #0a0e27 0%, #1a1f35 50%, #0f172a 100%)',
        'gradient-purple': 'linear-gradient(135deg, #3b82f6 0%, #7c3aed 50%, #a855f7 100%)',
        'gradient-button': 'linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)',
      },
    },
  },
  plugins: [],
};
