/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        accent: "#0F5A59",
        muted: "#6B7280",
        techno: {
          dark: '#0F5A59',
          mid: '#147A78',
          light: '#72BBA4',
        }
      },
    },
  },
  plugins: [],
}