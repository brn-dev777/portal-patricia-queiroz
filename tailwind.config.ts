import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'br-green': '#009739',
        'br-yellow': '#FFDF00',
        'br-blue': '#002776',
        'br-dark-blue': '#00153d',
      },
    },
  },
  plugins: [],
};
export default config;