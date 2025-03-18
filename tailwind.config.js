/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './templates/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './src/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        // You can define your brand colors here
        primary: '#4a90e2',
        secondary: '#50e3c2',
        accent: '#f5a623',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
      },
      spacing: {
        // Custom spacing values can be added here
      },
    },
  },
  plugins: [],
  // This keeps Tailwind from purging default CSS classes when not detected in the theme
  safelist: [
    'grid',
    'grid-cols-1',
    'grid-cols-2',
    'grid-cols-3',
    'grid-cols-4',
  ],
}; 