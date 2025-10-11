import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Sokoni brand colors (extracted from original CSS)
        "sokoni-green": "#4a7c59",
        "sokoni-green-light": "#6b9a7a",
        "sokoni-green-dark": "#2d5a3e",
      },
      fontFamily: {
        aileron: ["var(--font-aileron)", "sans-serif"],
        marcellus: ["var(--font-marcellus)", "serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
