/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',       // deep-navy #0D0D1A
        foreground: 'var(--color-foreground)',       // near-white #F0F0FF

        card: {
          DEFAULT: 'var(--color-card)',              // surface-navy #1A1A2E
          foreground: 'var(--color-card-foreground)' // near-white #F0F0FF
        },

        popover: {
          DEFAULT: 'var(--color-popover)',           // surface-navy #1A1A2E
          foreground: 'var(--color-popover-foreground)' // near-white #F0F0FF
        },

        primary: {
          DEFAULT: 'var(--color-primary)',           // vibrant-red-pink #E94560
          foreground: 'var(--color-primary-foreground)' // white #FFFFFF
        },

        secondary: {
          DEFAULT: 'var(--color-secondary)',         // amber-gold #F5A623
          foreground: 'var(--color-secondary-foreground)' // black #000000
        },

        accent: {
          DEFAULT: 'var(--color-accent)',            // purple #6C5CE7
          foreground: 'var(--color-accent-foreground)' // white #FFFFFF
        },

        muted: {
          DEFAULT: 'var(--color-muted)',             // elevated-surface #242442
          foreground: 'var(--color-muted-foreground)' // muted-lavender #8888AA
        },

        destructive: {
          DEFAULT: 'var(--color-destructive)',       // coral-red #FF6B6B
          foreground: 'var(--color-destructive-foreground)' // white #FFFFFF
        },

        success: {
          DEFAULT: 'var(--color-success)',           // teal-green #00D4AA
          foreground: 'var(--color-success-foreground)' // black #000000
        },

        warning: {
          DEFAULT: 'var(--color-warning)',           // warm-orange #FFB020
          foreground: 'var(--color-warning-foreground)' // black #000000
        },

        error: {
          DEFAULT: 'var(--color-error)',             // coral-red #FF6B6B
          foreground: 'var(--color-error-foreground)' // white #FFFFFF
        },

        border: 'var(--color-border)',               // rgba(240,240,255,0.1)
        input: 'var(--color-input)',                 // rgba(240,240,255,0.08)
        ring: 'var(--color-ring)',                   // primary #E94560

        surface: {
          0: 'var(--color-surface-0)',               // base #0D0D1A
          1: 'var(--color-surface-1)',               // card #1A1A2E
          2: 'var(--color-surface-2)',               // elevated #242442
          3: 'var(--color-surface-3)',               // modal #2E2E52
        },
      },

      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        data: ['Fira Code', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },

      fontSize: {
        'display-xl': ['2.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display-lg': ['2rem', { lineHeight: '1.2', fontWeight: '600' }],
        'display-md': ['1.5rem', { lineHeight: '1.25', fontWeight: '600' }],
        'display-sm': ['1.25rem', { lineHeight: '1.3', fontWeight: '500' }],
        'display-xs': ['1.125rem', { lineHeight: '1.4', fontWeight: '500' }],
        'caption': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.025em' }],
      },

      borderRadius: {
        sm: '6px',
        DEFAULT: '6px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },

      boxShadow: {
        'glow-sm': '0 2px 8px rgba(233, 69, 96, 0.1)',
        'glow-md': '0 6px 16px rgba(233, 69, 96, 0.15)',
        'glow-lg': '0 12px 32px rgba(233, 69, 96, 0.2)',
        'glow-xl': '0 24px 48px rgba(233, 69, 96, 0.25)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.4)',
        'modal': '0 12px 32px rgba(233, 69, 96, 0.2)',
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'ease-out',
      },

      transitionDuration: {
        DEFAULT: '250ms',
        '150': '150ms',
        '250': '250ms',
        '400': '400ms',
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },

      maxWidth: {
        'container': '1200px',
        'measure': '70ch',
      },

      height: {
        'nav': '64px',
        'nav-mobile': '56px',
        'btn': '48px',
      },

      minHeight: {
        'touch': '44px',
      },

      minWidth: {
        'touch': '44px',
      },

      zIndex: {
        'nav': '100',
        'dropdown': '50',
        'modal': '200',
        'toast': '300',
        'overlay': '49',
      },

      animation: {
        'skeleton-pulse': 'skeleton-pulse 2s ease-in-out infinite',
        'fade-slide-in': 'fadeSlideIn 300ms ease-out both',
        'spring-pop': 'springPop 400ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'slide-in': 'slideIn 250ms ease-out both',
        'mobile-menu-in': 'mobileMenuIn 250ms ease-out both',
      },

      keyframes: {
        'skeleton-pulse': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'fadeSlideIn': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'springPop': {
          from: { transform: 'scale(0.7)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'slideIn': {
          from: { transform: 'translateX(-12px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'mobileMenuIn': {
          from: { transform: 'translateX(-100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};