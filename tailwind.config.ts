import type { Config } from "tailwindcss";

// Design system inspiré template Figma (Our Blooms) — appliqué à Le Shopayado
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Figma template
        background: "#EEEEEE",
        headline: "#171615",
        body: "#2C2825",
        muted: "#575757", // Figma Text/Caption
        link: "#2C2825",
        divider: "#595959",
        dividerLight: "#E9E9E9",
        accent: "#FFC800",
        accentMuted: "#F7F7F7",
        white: "#FFFFFF",
        // Legacy (pour compatibilité)
        primary: "#2C2825",
        secondary: "#FFC800",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        label: ["var(--font-label)", "sans-serif"],
      },
      fontSize: {
        "display": ["30px", { lineHeight: "92%", letterSpacing: "-0.03em" }],
        "heading-1": ["50px", { lineHeight: "110%", letterSpacing: "-0.02em" }],
        "heading-2": ["40px", { lineHeight: "110%", letterSpacing: "-0.025em" }],
        "heading-3": ["14px", { lineHeight: "140%", letterSpacing: "0.02em" }],
        "heading-4": ["15px", { lineHeight: "140%", letterSpacing: "-0.025em" }],
        "paragraph-lg": ["24px", { lineHeight: "140%", letterSpacing: "-0.01em" }],
        "paragraph": ["17px", { lineHeight: "140%", letterSpacing: "-0.025em" }],
        "caption-lg": ["18px", { lineHeight: "140%" }],
        "caption": ["14px", { lineHeight: "140%", letterSpacing: "0.02em" }],
        "label": ["12px", { lineHeight: "120%", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "figma": "30px",
        "figma-sm": "15px",
        "button": "4px",
      },
    },
  },
  plugins: [],
};
export default config;
