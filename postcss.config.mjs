/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {}, // <--- This is the standard v3 plugin name
    autoprefixer: {},
  },
};

export default config;