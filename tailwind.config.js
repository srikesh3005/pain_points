/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#137fec',
        'background-light': '#f6f7f8',
        'background-dark': '#101922',
        'card-light': '#ffffff',
        'card-dark': '#1a2632',
        'border-light': '#e5e7eb',
        'border-dark': '#2d3b4a',
        'text-main-light': '#0d141b',
        'text-main-dark': '#e7edf3',
        'text-sub-light': '#4b5563',
        'text-sub-dark': '#9ca3af',
      },
    },
  },
  plugins: [],
};
