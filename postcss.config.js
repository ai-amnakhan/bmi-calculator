// PostCSS pipeline: Tailwind generates the utility CSS, Autoprefixer adds
// vendor prefixes for older browsers.
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
