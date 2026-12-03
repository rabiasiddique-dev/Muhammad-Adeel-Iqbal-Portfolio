/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        th: {
          bg: 'rgb(var(--th-bg) / <alpha-value>)',
          section: 'rgb(var(--th-section) / <alpha-value>)',
          surface: 'rgb(var(--th-surface) / <alpha-value>)',
          inset: 'rgb(var(--th-inset) / <alpha-value>)',
          elevated: 'rgb(var(--th-elevated) / <alpha-value>)',
          border: 'rgb(var(--th-border) / <alpha-value>)',
          text: 'rgb(var(--th-text) / <alpha-value>)',
          muted: 'rgb(var(--th-muted) / <alpha-value>)',
          subtle: 'rgb(var(--th-subtle) / <alpha-value>)',
          accent: 'rgb(var(--th-accent) / <alpha-value>)',
          'accent-hover': 'rgb(var(--th-accent-hover) / <alpha-value>)',
          'accent-fg': 'rgb(var(--th-accent-fg) / <alpha-value>)',
          'accent-soft': 'rgb(var(--th-accent-soft) / <alpha-value>)',
          secondary: 'rgb(var(--th-secondary) / <alpha-value>)',
          positive: 'rgb(var(--th-positive) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['var(--th-font-sans)', 'DM Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['var(--th-font-display)', 'Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'clean-sm': '0 2px 6px rgb(var(--th-shadow) / calc(var(--th-shadow-alpha) * 0.65)), 0 1px 2px rgb(var(--th-shadow) / calc(var(--th-shadow-alpha) * 0.45))',
        'clean-md': '0 12px 30px -6px rgb(var(--th-shadow) / var(--th-shadow-alpha)), 0 4px 12px -4px rgb(var(--th-accent) / 0.14)',
        'clean-lg': '0 24px 48px -12px rgb(var(--th-accent) / 0.20), 0 8px 24px -6px rgb(var(--th-shadow) / var(--th-shadow-alpha))',
        'violet-glow': '0 10px 28px -6px rgb(var(--th-accent) / 0.40)',
        'cyan-glow': '0 10px 26px -6px rgb(var(--th-secondary) / 0.32)',
      },
      animation: {
        'marquee-slow': 'marquee-slow 34s linear infinite',
      },
      keyframes: {
        'marquee-slow': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
