/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0E1A',
        'bg-secondary': '#111827',
        'bg-surface': '#1C2333',
        'accent-red': '#C0392B',
        'accent-green': '#1E8449',
        'accent-amber': '#D4A017',
        'text-primary': '#E8EAF0',
        'text-muted': '#6B7280',
        'border-color': '#2D3748',
      },
      fontFamily: {
        'rajdhani': ['Rajdhani', 'sans-serif'],
        'mono': ['"JetBrains Mono"', '"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
