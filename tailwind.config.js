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
    },
  },

  plugins: [],
};
