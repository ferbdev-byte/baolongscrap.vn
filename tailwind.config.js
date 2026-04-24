/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  darkMode: 'class',
  // Safelist for classes that might be generated dynamically
  safelist: [
    'animate-fade-in',
    'animate-fade-in-up',
    'animate-fade-in-down',
    'animate-slide-in-left',
    'animate-slide-in-right',
    'animate-scale-in',
    'animate-float',
    'animate-glow',
    'animate-pulse-glow',
    /^delay-[0-9]+$/,
    /^animate-fade-scale$/,
    /^bg-(blue|green|emerald|purple|red|yellow)-(50|100|500|600|700|900)$/,
    /^text-(blue|green|emerald|purple|red|yellow)-(300|400|500|600|700|800)$/,
  ],
  theme: {
    // Custom breakpoints for better responsive design
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      // Custom breakpoints
      mobile: { max: '639px' },
      tablet: { min: '640px', max: '1023px' },
      desktop: { min: '1024px' },
      print: { raw: 'print' },
    },
    extend: {
      colors: {
        dark: '#1b1b1b',
        light: '#fff',
        accent: '#7B00D3',
        accentDark: '#9333ea',
        gray: '#747474',
      },
      fontFamily: {
        mr: ['var(--font-mr)'],
        in: ['var(--font-in)'],
      },
      // Responsive spacing
      spacing: {
        18: '4.5rem',
        88: '22rem',
        128: '32rem',
        144: '36rem',
      },
      // Responsive font sizes with clamp
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        // Fluid typography
        'fluid-xs': 'clamp(0.75rem, 2vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 2.5vw, 1rem)',
        'fluid-base': 'clamp(1rem, 3vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 3.5vw, 1.25rem)',
        'fluid-xl': 'clamp(1.25rem, 4vw, 1.5rem)',
        'fluid-2xl': 'clamp(1.5rem, 5vw, 1.875rem)',
        'fluid-3xl': 'clamp(1.875rem, 6vw, 2.25rem)',
        'fluid-4xl': 'clamp(2.25rem, 7vw, 3rem)',
        'fluid-5xl': 'clamp(3rem, 8vw, 3.75rem)',
        'fluid-6xl': 'clamp(3.75rem, 9vw, 4.5rem)',
      },
      animation: {
        roll: 'roll 24s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-up-delay': 'fadeInUp 0.6s ease-out 0.3s forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        glow: 'glow 2s ease-in-out infinite',
        'pulse-border': 'pulse-border 2s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite',
        'float-delay-1': 'float 8s ease-in-out 1.5s infinite',
        'float-delay-2': 'float 8s ease-in-out 3s infinite',
        'float-delay-3': 'float 8s ease-in-out 4.5s infinite',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'smooth-type': 'smooth-type 0.15s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        shimmer: 'shimmer 1.5s infinite',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        roll: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'smooth-type': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.8)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        slideInLeft: {
          from: {
            opacity: '0',
            transform: 'translateX(-30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        slideInRight: {
          from: {
            opacity: '0',
            transform: 'translateX(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        fadeIn: {
          from: {
            opacity: '0',
          },
          to: {
            opacity: '1',
          },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        fadeInDown: {
          from: {
            opacity: '0',
            transform: 'translateY(-30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        scaleIn: {
          from: {
            opacity: '0',
            transform: 'scale(0.9)',
          },
          to: {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        glow: {
          '0%, 100%': {
            boxShadow: '0 0 5px rgba(6, 182, 212, 0.3)',
          },
          '50%': {
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.6), 0 0 30px rgba(59, 130, 246, 0.4)',
          },
        },
        'pulse-border': {
          '0%, 100%': {
            borderColor: 'rgba(6, 182, 212, 0.3)',
          },
          '50%': {
            borderColor: 'rgba(6, 182, 212, 0.8)',
          },
        },
        float: {
          '0%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          },
          '100%': {
            transform: 'translateY(0px)',
          },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))',
        'glass-dark': 'linear-gradient(135deg, rgba(15, 23, 42, 0.3), rgba(15, 23, 42, 0))',
      },
      // Container queries for component-level responsive
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          xs: '0.5rem',
          sm: '1rem',
          lg: '1.5rem',
          xl: '2rem',
          '2xl': '3rem',
        },
        screens: {
          xs: '375px',
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    function ({ addUtilities, addComponents, theme }) {
      // Performance-optimized utilities
      const newUtilities = {
        '.text-shadow': {
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        },
        '.text-shadow-lg': {
          textShadow: '4px 4px 8px rgba(0,0,0,0.5)',
        },
        '.line-clamp-2': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
        },
        '.line-clamp-3': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '3',
        },
        '.perspective-1000': {
          perspective: '1000px',
        },
        '.preserve-3d': {
          'transform-style': 'preserve-3d',
        },
        '.rotate-y-12': {
          transform: 'rotateY(12deg)',
        },
        '.backface-hidden': {
          'backface-visibility': 'hidden',
        },
        '.glass-morphism': {
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        },
        '.glass-morphism-dark': {
          background: 'rgba(15, 23, 42, 0.3)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(6, 182, 212, 0.3)',
        },
        // Performance-optimized animations
        '.will-change-transform': {
          'will-change': 'transform',
        },
        '.will-change-auto': {
          'will-change': 'auto',
        },
        '.gpu-acceleration': {
          transform: 'translateZ(0)',
          'backface-visibility': 'hidden',
          perspective: '1000px',
        },
        // Responsive helpers
        '.mobile-only': {
          '@media (min-width: 640px)': {
            display: 'none !important',
          },
        },
        '.tablet-up': {
          '@media (max-width: 639px)': {
            display: 'none !important',
          },
        },
        '.desktop-only': {
          '@media (max-width: 1023px)': {
            display: 'none !important',
          },
        },
      };

      // Responsive components
      const newComponents = {
        '.responsive-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: theme('spacing.6'),
          '@media (max-width: 640px)': {
            gridTemplateColumns: '1fr',
            gap: theme('spacing.4'),
          },
        },
        '.responsive-flex': {
          display: 'flex',
          flexWrap: 'wrap',
          gap: theme('spacing.4'),
          '@media (max-width: 640px)': {
            flexDirection: 'column',
            gap: theme('spacing.3'),
          },
        },
        '.card-responsive': {
          padding: theme('spacing.6'),
          '@media (max-width: 640px)': {
            padding: theme('spacing.4'),
          },
          '@media (max-width: 375px)': {
            padding: theme('spacing.3'),
          },
        },
      };

      addUtilities(newUtilities);
      addComponents(newComponents);
    },
    require('@tailwindcss/typography'),
  ],
  // Optimize build size
  future: { removeDeprecatedGapUtilities: true },
  // experimental: { optimizeUniversalDefaults: true }, // Commented out to remove warnings
  safelist: {
    enabled: process.env.NODE_ENV === 'production',
    content: ['./src/**/*.{js,ts,jsx,tsx}', './pages/**/*.{js,ts,jsx,tsx}'],
    options: {
      safelist: [
        'dark',
        /^bg-/,
        /^text-/,
        /^border-/,
        /^hover:/,
        /^focus:/,
        /^active:/,
        /^group-hover:/,
        /^sm:/,
        /^md:/,
        /^lg:/,
        /^xl:/,
        /^2xl:/,
      ],
    },
  },
};
