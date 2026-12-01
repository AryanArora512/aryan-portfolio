import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    },
    extend: {
      colors: {
        canvas: "#0B0C0F",
        surface: "#12141A",
        surfaceSubtle: "#171A21",
        hairline: "#242833",
        hairlineHover: "#363C4D",
        electricBlue: "#3B82F6",
        electricBlueHover: "#2563EB",
        statusGreen: "#22C55E",
        // Semantic aliases preserved for existing secondary pages
        slateNight: "#0B0C0F",
        panel: "#12141A",
        line: "#242833",
        accent: "#3B82F6",
        cyanGlow: "#3B82F6",
        emeraldGlow: "#22C55E",
        brand: {
          DEFAULT: "#F3F4F6",
          muted: "#9CA3AF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      boxShadow: {
        soft: "0 12px 32px rgba(0, 0, 0, 0.35)",
        focus: "0 0 0 2px #3B82F6",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
