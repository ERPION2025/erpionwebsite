/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  safelist: [
    // dynamic accent classes used per-category
    "text-amber-400","text-emerald-400","text-blue-400","text-cyan-400","text-pink-400","text-red-400","text-orange-400","text-rose-300",
    "bg-amber-500","bg-emerald-400","bg-blue-500","bg-cyan-400","bg-pink-500","bg-red-500","bg-orange-500","bg-rose-300",
    "border-amber-500","border-emerald-400","border-blue-500","border-cyan-400","border-pink-500","border-red-500","border-orange-500","border-rose-300",
    "shadow-amber-500/30","shadow-emerald-400/30","shadow-blue-500/30","shadow-cyan-400/30","shadow-pink-500/30","shadow-red-500/30","shadow-orange-500/30","shadow-rose-300/30",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cabinet Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "scan-line": { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100vh)" } },
        "grid-drift": { "0%": { backgroundPosition: "0 0" }, "100%": { backgroundPosition: "60px 60px" } },
        "blink": { "0%,49%": { opacity: 1 }, "50%,100%": { opacity: 0 } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "scan-line": "scan-line 6s linear infinite",
        "grid-drift": "grid-drift 12s linear infinite",
        "blink": "blink 1.1s steps(1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
