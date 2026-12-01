/** @type {import('tailwindcss').Config} */

const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        app: v("app"),
        card: v("card"),
        subtle: v("subtle"),
        line: v("line"),
        ink: v("ink"),
        body: v("body"),
        muted: v("muted"),
        faint: v("faint"),
        ghost: v("ghost"),
        accent: {
          300: v("accent-300"),
          400: v("accent-400"),
          500: v("accent-500"),
          600: v("accent-600"),
        },
      },
    },
  },
  plugins: [],
};
