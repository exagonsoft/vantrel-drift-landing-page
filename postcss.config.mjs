// Tailwind CSS v4 via PostCSS — active when building with Next.js.
const isNext = process.argv.some((a) => a.includes("next"));

export default {
  plugins: isNext ? { "@tailwindcss/postcss": {} } : {},
};
