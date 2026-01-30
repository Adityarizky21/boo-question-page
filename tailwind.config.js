/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './pages/**/*.{js,ts,jsx,tsx,mdx}',
      './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          'boo-cyan': '#4EDCD8',
          'boo-blue': '#3182CE',
          'boo-gray': '#F7FAFC',
        },
        boxShadow: {
          'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        },
      },
    },
    plugins: [],
  }
  