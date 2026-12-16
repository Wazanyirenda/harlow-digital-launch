import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ["DM Sans", "system-ui", "sans-serif"],
        head: ["DM Sans", "system-ui", "sans-serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      /* Fluid type scale. Using named steps keeps every page on the same
         rhythm instead of one-off clamp() values scattered through the JSX. */
      fontSize: {
        eyebrow: ["0.875rem", { lineHeight: "1.4" }],
        meta: ["0.875rem", { lineHeight: "1.55" }],
        small: ["0.9375rem", { lineHeight: "1.62" }],
        base: ["1rem", { lineHeight: "1.65" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        lead: ["clamp(1.125rem, 1.4vw, 1.25rem)", { lineHeight: "1.58" }],
        h4: ["clamp(1.0625rem, 1.25vw, 1.1875rem)", { lineHeight: "1.3", letterSpacing: "-0.02em" }],
        h3: ["clamp(1.3125rem, 1.8vw, 1.625rem)", { lineHeight: "1.2", letterSpacing: "-0.028em" }],
        h2: ["clamp(1.875rem, 3.2vw, 2.625rem)", { lineHeight: "1.08", letterSpacing: "-0.038em" }],
        h1: ["clamp(2.375rem, 4.6vw, 3.625rem)", { lineHeight: "1.04", letterSpacing: "-0.042em" }],
        display: ["clamp(2.875rem, 6.2vw, 5.25rem)", { lineHeight: "1.0", letterSpacing: "-0.045em" }],
      },
      colors: {
        border: "hsl(var(--border))",
        "border-strong": "hsl(var(--border-strong))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        paper: {
          DEFAULT: "hsl(var(--paper))",
          2: "hsl(var(--paper-2))",
        },
        ink: {
          DEFAULT: "hsl(var(--ink))",
          2: "hsl(var(--ink-2))",
        },
        sage: {
          DEFAULT: "hsl(var(--sage))",
          deep: "hsl(var(--sage-deep))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* Legacy names, remapped onto the new palette */
        navy: {
          DEFAULT: "hsl(var(--navy))",
          2: "hsl(var(--navy-2))",
          3: "hsl(var(--navy-3))",
          4: "hsl(var(--navy-4))",
        },
        brand: {
          DEFAULT: "hsl(var(--brand))",
          deep: "hsl(var(--brand-deep))",
        },
        blue: {
          DEFAULT: "hsl(var(--blue))",
          2: "hsl(var(--blue-2))",
        },
        cyan: "hsl(var(--cyan))",
        slate: {
          DEFAULT: "hsl(var(--slate))",
          2: "hsl(var(--slate-2))",
          3: "hsl(var(--slate-3))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        block: "var(--r-block)",
        lg: "var(--r-card)",
        md: "var(--r-thumb)",
        sm: "0.625rem",
        xs: "0.4375rem",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",

      },
      maxWidth: {
        site: "var(--container)",
        prose: "68ch",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "slide-up": "slideUp 0.9s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.8s ease both",
        "float-slow": "floatSlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
