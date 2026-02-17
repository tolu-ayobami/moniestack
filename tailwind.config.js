/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        'primary-text': "rgb(var(--primary-text) / <alpha-value>)",
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          foreground: "rgb(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        border: "rgb(var(--border) / <alpha-value>)",
      },

      fontFamily: {
        geist: ['var(--font-geist-sans)'],
        geistMono: ['var(--font-geist-mono)'],
        inter: ['var(--font-inter)'],
        karla: ['var(--font-karla)'],
        poppins: ['var(--font-poppins)'],
      },


      backgroundImage: {
        'moniestack-gradient':
          'linear-gradient(180deg, #FFFFFF 0%, #EDF6FA 54.5%, #FFFFFF 100%)',

        'card-gradient':
          'linear-gradient(79.04deg, #2754C8 3.65%, #110F72 116.1%)',

        'savingscard':
          'linear-gradient(77.85deg, #44D687 14.24%, #0C6A38 42.84%, rgba(12, 106, 56, 0.9) 65.15%, #1EEB89 116.06%)'
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.5)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.8s ease-in forwards',
        fadeInDelay1: 'fadeIn 0.8s ease-in 0.3s forwards',
        fadeInDelay2: 'fadeIn 0.8s ease-in 0.5s forwards',
        fadeInDelay3: 'fadeIn 0.8s ease-in 0.7s forwards',
        scaleIn: 'scaleIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s forwards',
      },

    },
  },

  plugins: [],
};
