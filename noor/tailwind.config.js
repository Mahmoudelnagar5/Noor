/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
          hover: 'var(--color-primary-hover)',
          dark: 'var(--color-primary-dark)'
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)'
        },
        noor: {
          bg: 'var(--color-bg)',
          'bg-secondary': 'var(--color-bg-secondary)',
          card: 'var(--color-card)',
          'card-hover': 'var(--color-card-hover)',
          border: 'var(--color-border)',
          muted: 'var(--color-text-muted)',
          text: 'var(--color-text)',
          success: 'var(--color-success)',
          sidebar: {
            bg: 'var(--color-sidebar-bg)',
            text: 'var(--color-sidebar-text)',
            active: 'var(--color-sidebar-active)'
          }
        }
      },
      fontFamily: {
        quran: ['"Amiri Quran"', 'serif'],
        ui: ['Cairo', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        btn: '14px',
      }
    }
  },
  plugins: [],
}