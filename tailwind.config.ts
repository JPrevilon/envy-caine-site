import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './data/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        coal: '#0b0b0c',
        smoke: '#dad7cd',
        ash: '#8e8b85',
        ember: '#ff4e12',
        blood: '#6d0802'
      },
      boxShadow: {
        ember: '0 0 40px rgba(255, 78, 18, .28)',
        steel: 'inset 0 1px 0 rgba(255,255,255,.12), 0 18px 80px rgba(0,0,0,.55)'
      },
      animation: {
        emberPulse: 'emberPulse 4s ease-in-out infinite',
        slowFloat: 'slowFloat 12s ease-in-out infinite',
        grain: 'grain 8s steps(10) infinite'
      },
      keyframes: {
        emberPulse: {
          '0%, 100%': { opacity: '.65', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(.4px)' }
        },
        slowFloat: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(0,-14px,0) scale(1.015)' }
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
