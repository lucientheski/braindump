/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#fdf8f0',
          100: '#faefd9',
          200: '#f5ddb2',
          300: '#efc482',
          400: '#e8a44e',
          500: '#e38d2a',
          600: '#d4741f',
          700: '#b0591c',
          800: '#8d471e',
          900: '#733b1c',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e3ebe3',
          200: '#c7d7c8',
          300: '#a1bba3',
          400: '#779a7a',
          500: '#567d59',
          600: '#426345',
          700: '#365039',
          800: '#2d412f',
          900: '#263628',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
