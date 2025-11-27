/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    './shared/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  safelist: [
    'text-[#2196F3]',
    'text-[#00FF1A]',
    'text-[#DE1717]',
    'text-[#FFC107]',
    'bg-[#2196F333]',
    'bg-[#00FF1933]',
    'bg-[#DE171733]',
    'bg-[#FFC10733]'
  ],
  theme: {
    screens: {
      xxl: { min: '1900px' },
      xl: { min: '1400px', max: '1700px' },
      lg: { min: '1200px', max: '1399px' },
      md: { min: '992px', max: '1199px' },
      sm: { min: '768px', max: '991px' },
      ssm: { min: '992px' },
      mxsm: { max: '991px' },
      msm: { min: '768px' },
      mxs: { max: '767px' },
      xs: { min: '576px', max: '767px' },
      xxs: { max: '575px' }
    },
    colors: {
      primary: {
        50: '#120202',
        100: '#410707',
        200: '#6F0B0B',
        300: '#BE1414',
        400: '#DE1717',
        DEFAULT: '#E92A2A',
        600: '#EE5D5D',
        700: '#F49090',
        800: '#F9C3C3',
        900: '#FBDADA',
        950: '#FEF6F6'
      },
      neutral: {
        0: '#0B0A0A',
        50: '#151414',
        80: '#1A1919',
        100: '#201E1E',
        200: '#353131',
        300: '#4F4A4A',
        400: '#696363',
        DEFAULT: '#888181',
        600: '#A8A3A3',
        700: '#C3C0C0',
        800: '#DFDDDD',
        900: '#EBEAEA',
        950: '#FAFAFA'
      },
      white: '#FFFFFF',
      black: '#000000',
      yellow: '#FFC107',
      sky: '#2196F3',
      green: '#00FF1A',
      darkGreen: '#008000',
      danger: '#E92A2A',
      currentcolor: "currentcolor",
      transparent: 'transparent',
      purple: '#9333EA'
    },
    extend: {
      backgroundImage: {
        highlightGradient: "linear-gradient(90deg,rgba(222, 23, 23, 1) 0%, rgba(228, 175, 14, 1) 100%)",
        imageOverlay: "linear-gradient(0deg,rgba(0, 0, 0, 1) 0%, rgba(102, 102, 102, 0) 100%)",
        cardOverlay: "linear-gradient(90deg,rgba(10, 10, 10, 1) 0%, rgba(0, 0, 0, 0) 100%)",
        GradeCard: "linear-gradient(180deg,rgba(0, 0, 0, 0) 0%, rgba(10, 10, 10, 1) 100%)"
      }
    }
  },
  plugins: [
    function customContainer({ addComponents }) {
      addComponents({
        '.container': {
          width: '100%',
          marginLeft: 'auto',
          marginRight: 'auto',
          maxWidth: '100%',
          [`@media (min-width: 1200px)`]: { maxWidth: '1320px' },
          [`@media (min-width: 1400px)`]: { maxWidth: '1320px' },
          [`@media (min-width: 1900px)`]: { maxWidth: '1320px' }
        }
      })
    }
  ]
}
