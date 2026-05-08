/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['"Playfair Display"', 'Georgia', 'serif'],
        'nunito':   ['"Nunito"', 'sans-serif'],
        'mono':     ['"Space Mono"', 'monospace'],
      },
      colors: {
        cream: {
          50:  '#FEFCF5',
          100: '#FDF8EA',
          200: '#FAF0D4',
          300: '#F4E4B8',
        },
        mint: {
          50:  '#F2FAF6',
          100: '#D6F0E5',
          200: '#AADECA',
          300: '#7DC9AD',
          400: '#55B090',
          500: '#3D9474',
          600: '#2D725A',
        },
        sage: {
          50:  '#EFF5F0',
          100: '#D8EAD9',
          200: '#BAD4BC',
          300: '#96B99A',
          400: '#739A78',
          500: '#567B5A',
        },
        beige: {
          50:  '#FBF8F2',
          100: '#F5EDDB',
          200: '#EBD9B8',
          300: '#DDC290',
          400: '#C9A668',
        },
        warm: {
          50:  '#FEFCF8',
          100: '#FAF5EE',
          200: '#F3EAD8',
          300: '#E8D9BC',
        },
        ink: {
          900: '#2C2820',
          800: '#3D3830',
          700: '#524D44',
          500: '#7A7060',
          400: '#96907E',
          300: '#B8B2A6',
          200: '#D4D0CA',
          100: '#EAE8E4',
        },
      },
      keyframes: {
        'float-gentle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-8px)' },
        },
        'sway': {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%':      { transform: 'rotate(2deg)' },
        },
        'shimmer-light': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        'float':       'float-gentle 5s ease-in-out infinite',
        'sway':        'sway 4s ease-in-out infinite',
        'shimmer':     'shimmer-light 3s linear infinite',
        'bounce-soft': 'bounce-soft 2.5s ease-in-out infinite',
      },
      boxShadow: {
        'card':    '0 2px 16px rgba(61,148,116,0.08), 0 1px 4px rgba(44,40,32,0.05)',
        'card-md': '0 6px 28px rgba(61,148,116,0.12), 0 2px 8px rgba(44,40,32,0.06)',
        'card-lg': '0 12px 48px rgba(61,148,116,0.15), 0 4px 16px rgba(44,40,32,0.07)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
