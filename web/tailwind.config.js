/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          accent: "var(--brand-middle)",
          start: "var(--brand-start)",
          middle: "var(--brand-middle)",
          end: "var(--brand-end)",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        custom: "var(--shadow-card)",
      },
      borderRadius: {
        40: "var(--radius-pill)",
      },
      width: {
        60: "60%",
      },
    },
  },
  plugins: [],
};
