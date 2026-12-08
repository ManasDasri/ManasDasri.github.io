module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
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
        head: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'],
        body: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"DM Mono"', 'monospace'],
        mono: ['"DM Mono"', 'monospace'],
        fancy: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      screens: { dock: '960px' },
    },
  },
  plugins: [],
};
