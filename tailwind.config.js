/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scansiona i tre file HTML per estrarre solo le classi realmente usate.
  content: ['./index.html', './en.html', './es.html'],
  theme: {
    extend: {
      colors: {
        oxblood: '#5C1A22',
        wine:    '#7A2530',
        ember:   '#A8323F',
        bone:    '#F6F1E7',
        bone2:   '#EEE5D4',
        char:    '#17120F',
        char2:   '#241B16',
        brass:   '#C49A55',
        gold:    '#B98A3E',
        muted:   '#6B5E54',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { content: '1240px' },
    },
  },
  plugins: [],
};
