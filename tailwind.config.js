/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#0D0604',
          900: '#160B07',
          850: '#1F100A',
          800: '#2A160E',
          700: '#3D2216',
        },
        caramel: {
          300: '#F1B983',
          400: '#E29B58',
          500: '#C87A3B',
          600: '#A45E27',
        },
        cream: {
          50: '#FFF9F2',
          100: '#F8EDE0',
          200: '#EEDCC6',
          300: '#DFC4A6',
        },
        champagne: {
          200: '#FAE7C8',
          300: '#F3D5A5',
          400: '#E6C08A',
          500: '#CCA063',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Pacifico"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 28px rgba(230, 192, 138, 0.22), inset 0 1px 0 rgba(255, 245, 234, 0.14)',
        'glow-strong': '0 0 42px rgba(230, 192, 138, 0.35), 0 16px 40px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'cafe-radial': 'radial-gradient(circle at 50% 20%, rgba(200, 122, 59, 0.18), rgba(22, 11, 7, 0.96) 70%)',
      },
    },
  },
  plugins: [],
};
