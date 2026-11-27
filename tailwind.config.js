/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1b1740', soft: '#4a4670', mute: '#7d7a9c' },
        paper: { DEFAULT: '#f3f2f9', card: '#ffffff', line: '#e0def0' },
        accent: { DEFAULT: '#5b3df5', dark: '#4529d6', tint: '#ebe7ff' },
        coral: '#ff5a5f',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
