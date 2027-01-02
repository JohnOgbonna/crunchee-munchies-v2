import type { Config } from "tailwindcss";

// Colors that change with light and dark mode. Their values are in globals.css
const themed = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  // Keep this selector the same as the one for the dark colors in globals.css
  darkMode: ["variant", "html.dark:not(:has([data-light-only])) &"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      'sm': {'max' : '767px'},
      // => @media (max-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
    },
    extend: {
      colors: {
        background: themed("background"),
        foreground: themed("foreground"),
        sand: themed("sand"), // cards and header bands
        peach: themed("peach"), // the nav bar, and cards on hover
        honey: themed("honey"), // featured cards
        paper: themed("paper"), // text boxes, and text on "action" and "toast"
        ink: themed("ink"), // headings, and lines drawn with them
        copy: themed("copy"), // body text
        toast: themed("toast"), // accent text and badges
        danger: themed("danger"), // errors
        action: { DEFAULT: themed("action"), hover: themed("action-hover") }, // buttons
        // The same in both modes
        apricot: "#f5c78e",
        cream: "#f7e7cc",
        navy: "#26344a",
      },
      borderColor: {
        DEFAULT: themed("line"),
      },
    },
  },
  plugins: [],
};
export default config;
