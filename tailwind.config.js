/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        textMuted: 'hsl(217, 10%, 64%)',
        primary: 'hsl(217, 91%, 60%)',
        accent: 'hsl(142, 76%, 36%)',
        surface: 'hsl(217, 33%, 17%)',
        surfaceHover: 'hsl(217, 33%, 22%)',
        border: 'hsl(217, 20%, 28%)',
        profit: 'hsl(142, 76%, 36%)',
        loss: 'hsl(0, 84%, 60%)',
        danger: 'hsl(0, 84%, 60%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(217, 91%, 10%, 0.18)',
        'cardHover': '0 12px 32px hsla(217, 91%, 10%, 0.24)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      }
    },
  },
  plugins: [],
}