/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(240, 18%, 6%)",
        accent: "hsl(275, 85%, 60%)",
        primary: "hsl(210, 90%, 60%)",
        surface: "hsl(250, 20%, 12%)",
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0,0%,0%,0.12)',
      },
      animation: {
        'motion-base': 'motion-base 250ms cubic-bezier(0.22,1,0.36,1)',
        'motion-fast': 'motion-fast 150ms cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
}