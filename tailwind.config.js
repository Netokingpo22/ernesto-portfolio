/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0F0F12',
          soft: '#16161B',
        },
        text: {
          primary: '#EAEAF0',
          secondary: '#A1A1AA',
        },
        accent: {
          DEFAULT: '#EC4899',
          soft: '#F472B6',
          muted: 'rgba(236, 72, 153, 0.12)',
          subtle: 'rgba(236, 72, 153, 0.06)',
        },
      },
    },
  },
  plugins: [],
}
