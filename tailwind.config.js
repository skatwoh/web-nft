/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: '#0d0d11',
          lighter: '#1a1a21',
          card: '#1f1f28',
        },
        primary: {
          DEFAULT: '#5142fc',
          hover: '#3f31e3',
        },
        accent: {
          pink: '#df4949',
          purple: '#7a7adb',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
    },
  },
  plugins: [],
}
