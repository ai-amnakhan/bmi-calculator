/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind scans these files and only ships the classes actually used —
  // this keeps the CSS bundle tiny (great for Core Web Vitals).
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      // One place to change the accent color for the whole app.
      // "brand" is an alias so components say `bg-brand-600` instead of
      // hard-coding a palette name everywhere.
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      // Softer, larger shadow used on the main card (SaaS look)
      boxShadow: {
        card: '0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px rgb(15 23 42 / 0.08)',
      },
    },
  },
  plugins: [],
};
