import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4AF37',
        gold2: '#F5D06E',
        'barca-blue': '#004D98',
        'barca-red': '#A50044',
        'barca-gold': '#EDBB00',
        'arg-blue': '#74ACDF',
        'arg-gold': '#F6B40E',
        'miami-pink': '#F7B5CD',
        'miami-dark': '#111111',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out -2s infinite',
        'ring-pulse': 'ringPulse 2s ease-in-out infinite',
        'particle': 'particle 8s linear infinite',
        'crown-pulse': 'crownPulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'king-unlock': 'kingUnlock 2s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
        'fade-up': 'fadeUp 0.8s ease forwards',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        ringPulse: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(212,175,55,0), inset 0 0 0 0 rgba(212,175,55,0)' },
          '50%': { boxShadow: '0 0 24px 6px rgba(212,175,55,0.45), inset 0 0 20px 2px rgba(212,175,55,0.1)' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-100vh) translateX(20px)', opacity: '0' },
        },
        crownPulse: {
          '0%,100%': { textShadow: '0 0 20px rgba(212,175,55,0.4)' },
          '50%': { textShadow: '0 0 60px rgba(212,175,55,0.9), 0 0 100px rgba(212,175,55,0.4)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        kingUnlock: {
          '0%': { filter: 'brightness(0.4) blur(4px)', transform: 'translateY(20px) scale(0.95)' },
          '40%': { filter: 'brightness(2.5) blur(0px)', transform: 'translateY(-20px) scale(1.08)' },
          '100%': { filter: 'brightness(1.3) blur(0px)', transform: 'translateY(0) scale(1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'barca-grad': 'linear-gradient(145deg, #001f5a, #004D98, #A50044, #6a0030)',
        'arg-grad': 'linear-gradient(145deg, #0d4f82, #74ACDF, #3a7bb0, #1a4f8a)',
        'miami-grad': 'linear-gradient(145deg, #080808, #141414, #1e0f18, #2a1520)',
        'king-grad': 'linear-gradient(145deg, #120e00, #2a2000, #D4AF37, #7a6010, #2a2000)',
      },
    },
  },
  plugins: [],
}

export default config
