const siteFont = ['Calibri', 'Carlito', 'Arial', 'sans-serif'];

module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        reiter: '#C3CFDB',
        department: {
          DEFAULT: 'var(--department)',
          light: 'color-mix(in srgb, var(--department) 45%, white)',
          item: 'var(--department-item)'
        }
      },
      fontFamily: {
        sans: siteFont,
        serif: siteFont
      }
    }
  },
  plugins: []
};
