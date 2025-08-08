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
        surface: {
          DEFAULT: "hsl(250, 20%, 12%)",
          elevated: "hsl(250, 22%, 16%)",
          hover: "hsl(250, 24%, 18%)",
        },
        text: {
          primary: "hsl(0, 0%, 98%)",
          secondary: "hsl(0, 0%, 70%)",
          muted: "hsl(0, 0%, 50%)",
        },
        border: {
          DEFAULT: "hsl(250, 20%, 20%)",
          hover: "hsl(250, 30%, 30%)",
        },
        success: "hsl(142, 76%, 36%)",
        warning: "hsl(38, 92%, 50%)",
        error: "hsl(0, 84%, 60%)",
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
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'motion-base': 'motion-base 250ms cubic-bezier(0.22,1,0.36,1)',
        'motion-fast': 'motion-fast 150ms cubic-bezier(0.22,1,0.36,1)',
        'spin': 'spin 1s linear infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
      },
      keyframes: {
        'motion-base': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'motion-fast': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      transitionTimingFunction: {
        'motion': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
    },
  },
  plugins: [],
}
