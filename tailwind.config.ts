import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        // Semantic tokens (driven by CSS variables in globals.css)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        // Brand palette (fixed) — from BRAND_THEME.md
        gold: {
          light: "#CBA96B",
          DEFAULT: "#B8935A",
          deep: "#9C7A3C",
          ink: "#6E5526",
        },
        ink: {
          DEFAULT: "#111110",
          charcoal: "#2A2A28",
        },
        ivory: "#F7F4ED",
        beige: "#E8E0D3",
        sand: "#D8CDBB",
        forest: {
          DEFAULT: "#2F4A3A",
          soft: "#3E6350",
        },
      },
      fontFamily: {
        // "serif" key is kept for backwards-compat with existing markup, but now
        // resolves to the Fredoka display stack. "sans" = Poppins-led body stack.
        serif: [
          "var(--font-fredoka)",
          "var(--font-poppins)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        sans: [
          "var(--font-fredoka)",
          "var(--font-poppins)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      letterSpacing: {
        luxe: "0.2em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,17,16,.04)",
        lift: "0 8px 30px rgba(17,17,16,.08)",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
