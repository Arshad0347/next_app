/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0a1f44',
          blue: '#1a3b7c',
          DEFAULT: '#1a3b7c',
        },
        secondary: {
          blue: '#2c5aa0',
        },
        accent: {
          yellow: '#ffc107',
          'yellow-light': '#ffdb70',
          orange: '#ff6b35',
        },
        light: {
          blue: '#e8f0fe',
          gray: '#f5f7fa',
        },
        medium: {
          gray: '#e1e5eb',
        },
        dark: {
          gray: '#6c757d',
        },
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 2s infinite',
        'slide-down': 'slideDown 0.3s ease',
        'fade-in': 'fadeIn 0.5s ease',
        'modal-fade': 'modalFadeIn 0.5s ease',
      },
      keyframes: {
        slideDown: {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        modalFadeIn: {
          from: { opacity: 0, transform: 'scale(0.9)' },
          to: { opacity: 1, transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}