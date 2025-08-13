/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      keyframes: {
        'element-fade-in': { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'scan-line-effect': { '0%': { top: '-10%', opacity: '0' }, '10%, 90%': { opacity: '1' }, '100%': { top: '110%', opacity: '0' } },
        'wireframe-out': { '0%': { opacity: '1', transform: 'scale(1)' }, '100%': { opacity: '0', transform: 'scale(0.97)' } },
        'final-in': { '0%': { opacity: '0', transform: 'scale(0.97)', filter: 'brightness(2.5) blur(8px)' }, '100%': { opacity: '1', transform: 'scale(1)', filter: 'brightness(1) blur(0px)' } },
        'pulse-slow': { '0%, 100%': { opacity: '0.8' }, '50%': { opacity: '1' } },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(20px)' }
        }
      },
      animation: {
        'element-fade-in': 'element-fade-in 1s ease-out forwards',
        'scan-line-effect': 'scan-line-effect 3s ease-in-out 1.5s 1 forwards',
        'wireframe-out': 'wireframe-out 0.8s ease-in forwards',
        'final-in': 'final-in 0.8s ease-out forwards',
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 5s ease-in-out infinite'
      },
    },
  },
  plugins: [],
};