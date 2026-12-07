/** @type {import('tailwindcss').Config} */
// Tokens portados de src/styles/theme.css do protótipo (branch prototype).
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter'],
        body: ['Inter'],
        display: ['Jakarta'],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '12px',
        '2xl': '24px',
      },
      colors: {
        background: '#FFFFFF',
        foreground: '#111827',
        card: { DEFAULT: '#FFFFFF', foreground: '#111827' },
        primary: { DEFAULT: '#0066CC', foreground: '#FFFFFF', hover: '#0052A3', active: '#003D7A' },
        secondary: { DEFAULT: '#00A651', foreground: '#FFFFFF', hover: '#008541', active: '#006431' },
        danger: { DEFAULT: '#DC2626', foreground: '#FFFFFF', hover: '#B91C1C', active: '#991B1B' },
        warning: { DEFAULT: '#F97316', foreground: '#FFFFFF', hover: '#EA580C', active: '#C2410C' },
        success: { DEFAULT: '#00A651', foreground: '#FFFFFF' },
        muted: { DEFAULT: '#F3F4F6', foreground: '#4B5563' },
        accent: { DEFAULT: '#E6F2FF', foreground: '#003D7A' },
        destructive: { DEFAULT: '#DC2626', foreground: '#FFFFFF' },
        border: '#E5E7EB',
        input: { DEFAULT: '#E5E7EB', background: '#F9FAFB' },
        ring: '#0066CC',
        ps: {
          blue: {
            50: '#E6F2FF', 100: '#CCE5FF', 200: '#99CCFF', 300: '#66B2FF', 400: '#3399FF',
            500: '#0066CC', 600: '#0052A3', 700: '#003D7A', 800: '#002952', 900: '#001429',
          },
          green: {
            50: '#E6F7EE', 100: '#CCEFDD', 200: '#99DFBB', 300: '#66CF99', 400: '#33BF77',
            500: '#00A651', 600: '#008541', 700: '#006431', 800: '#004220', 900: '#002110',
          },
          red: { 50: '#FEF2F2', 600: '#DC2626', 700: '#B91C1C' },
          orange: { 50: '#FFF7ED', 500: '#F97316', 600: '#EA580C' },
        },
      },
    },
  },
  plugins: [],
};
