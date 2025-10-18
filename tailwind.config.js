/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Map CSS variables so you can use classes like 'text-primary' or 'bg-primary'
        primary: 'var(--color-1)',
        'primary-2': 'var(--color-2)',
        'primary-3': 'var(--color-3)',
        'primary-4': 'var(--color-4)',
        'primary-5': 'var(--color-5)',
        'primary-6': 'var(--color-6)',
      },
      backgroundImage: {
        'palette-gradient': 'var(--palette-gradient)',
      },
    },
  },
  plugins: [],
};
