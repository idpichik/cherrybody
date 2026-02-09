import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia"],
      },
      boxShadow: {
        soft: "0 22px 70px rgba(0,0,0,0.12)",
        soft2: "0 14px 40px rgba(0,0,0,0.10)",
      },
      borderRadius: {
        xl3: "1.75rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
