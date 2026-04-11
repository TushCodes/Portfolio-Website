/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Dark sections (hero, footer) ──────────────────────────────────
        'ink':        '#0B1320',   // Deep midnight navy — main dark background
        'ink-light':  '#111B2D',   // Slightly lighter navy — for cards on dark bg
        'ink-border': '#1E2E45',   // Subtle border on dark backgrounds

        // ── Light sections (about, skills, etc.) ──────────────────────────
        'paper':      '#FAFAF8',   // Warm off-white — main light background
        'paper-card': '#FFFFFF',   // Pure white — for cards on light bg
        'paper-border':'#E5E7EB',  // Light border on light backgrounds

        // ── Accent colours ────────────────────────────────────────────────
        'gold':       '#C59B32',   // Rich gold — primary accent, conveys prestige
        'gold-light': '#D4AF50',   // Lighter gold for hover states
        'navy':       '#1A3A6C',   // Deep professional blue

        // ── Typography ────────────────────────────────────────────────────
        'charcoal':   '#0F172A',   // Near-black text on light sections
        'slate':      '#475569',   // Secondary text on light sections
        'mist':       '#CBD5E1',   // Secondary text on dark sections
        'white':      '#FFFFFF',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease-out',
        'slide-up':   'slideUp 0.7s ease-out',
        'fade-up':    'fadeUp 0.8s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        fadeUp: {
          '0%':   { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

