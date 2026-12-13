/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        nepali: ['var(--font-nepali)', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#fdf8ee',
          100: '#f9edcf',
          200: '#f3d99a',
          300: '#ebbc5e',
          400: '#e4a130',
          500: '#d4831a',
          600: '#b86213',
          700: '#954614',
          800: '#7a3817',
          900: '#652f16',
          950: '#3a1608',
        },
        nepal: {
          crimson: '#DC143C',
          blue:    '#003893',
          white:   '#FFFFFF',
          gold:    '#E8B84B',
          deep:    '#1a0a00',
        },
        surface: {
          DEFAULT: '#FFFBF5',
          card:    '#FFF8EE',
          border:  '#E8D5B0',
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
        'mandala': "radial-gradient(circle at 50% 0%, rgba(220,20,60,0.08) 0%, transparent 60%), radial-gradient(circle at 0% 100%, rgba(232,184,75,0.08) 0%, transparent 50%)",
      },
      animation: {
        'float':    'float 6s ease-in-out infinite',
        'shimmer':  'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
      },
      boxShadow: {
        'glow':       '0 0 30px rgba(212,131,26,0.25)',
        'glow-red':   '0 0 30px rgba(220,20,60,0.2)',
        'card':       '0 4px 24px rgba(58,22,8,0.08), 0 1px 4px rgba(58,22,8,0.04)',
        'card-hover': '0 8px 40px rgba(58,22,8,0.14), 0 2px 8px rgba(58,22,8,0.08)',
        'inset':      'inset 0 2px 8px rgba(58,22,8,0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
