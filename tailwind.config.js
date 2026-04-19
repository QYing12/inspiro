/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // scalable spacing scale — 4px base
    extend: {
      screens: {
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      colors: {
        // surfaces
        bg: "#0A0A0B",
        surface: "#15161B",
        "surface-2": "#1F2028",
        "surface-3": "#2A2B33",
        border: "rgba(255,255,255,0.08)",
        "border-strong": "rgba(255,255,255,0.14)",

        // content surfaces (light cards on dark bg)
        card: "#FAFAF8",
        "card-warm": "#F3F0EA",
        "card-cool": "#EDF0F2",
        "card-dark": "#1F2028",

        // text
        ink: "#0F1012",
        paper: "#F5F5F4",
        muted: "#A1A1AA",
        dim: "#71717A",

        // accents
        accent: "#5EEAD4", // refined mint-teal
        "accent-deep": "#14B8A6",
        coral: "#FB8C6B",
        amber: "#F5C451",
        lilac: "#B5A8FF",
      },
      fontFamily: {
        // H1 per spec — use system Helvetica stack
        display: ['"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
        // Body per spec — Urbanist
        sans: ['"Urbanist"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        // editorial scale
        "display-xl": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 3.5vw, 2.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      backgroundImage: {
        "gradient-star": "linear-gradient(135deg, #5EEAD4 0%, #14B8A6 100%)",
        "gradient-coral": "linear-gradient(135deg, #FB8C6B 0%, #F5C451 100%)",
        "gradient-premium":
          "radial-gradient(circle at 20% 10%, rgba(94,234,212,0.18), transparent 50%), radial-gradient(circle at 85% 90%, rgba(181,168,255,0.12), transparent 55%), #0A0A0B",
      },
      boxShadow: {
        card: "0 1px 1px rgba(0,0,0,0.22), 0 2px 6px rgba(0,0,0,0.16)",
        lift: "0 2px 4px rgba(0,0,0,0.28), 0 8px 18px rgba(0,0,0,0.22)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.06)",
        glow: "0 0 24px rgba(94,234,212,0.14)",
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
        "2xl": "36px",
      },
      letterSpacing: {
        meta: "0.08em",
        tight: "-0.02em",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
