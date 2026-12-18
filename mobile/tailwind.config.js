/** @type {import('tailwindcss').Config} */
module.exports = {
  // Every file that uses className must be matched here.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {},
  },
  plugins: [],
};
