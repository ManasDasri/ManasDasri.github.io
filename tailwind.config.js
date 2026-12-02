/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // every colour comes from the active theme (lib/themes.js) via CSS variables
      colors: {
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        text: 'rgb(var(--c-text) / <alpha-value>)',
        mute: 'rgb(var(--c-mute) / <alpha-value>)',
        signal: 'rgb(var(--c-signal) / <alpha-value>)',
        mature: 'rgb(var(--c-mature) / <alpha-value>)',
        old: 'rgb(var(--c-old) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        sky: 'rgb(var(--c-sky) / <alpha-value>)',
        pop: 'rgb(var(--c-pop) / <alpha-value>)',
      },
      fontFamily: {
        // Poppins for titles and prose (500 for headings and UI, 400 for reading), Geist Mono for
        // labels, data and code, and Instrument
        // Serif for a few display words (the greeting, years, the closing quote)
        head: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['"Geist Mono Variable"', 'monospace'],
        mono: ['"Geist Mono Variable"', 'monospace'],
        fancy: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      // where the dock moves to the left side: the 42rem column plus room for the dock beside it
      screens: { dock: '960px' },
    },
  },
  plugins: [],
};
