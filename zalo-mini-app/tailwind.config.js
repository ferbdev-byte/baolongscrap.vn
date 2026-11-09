const c = v => `hsl(var(--${v}) / <alpha-value>)`;

module.exports = {
  darkMode: ["selector", '[zaui-theme="dark"]'],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Same token names as the website's tailwind.config.js / globals.css
      colors: {
        background: c("background"),
        foreground: c("foreground"),
        muted: { DEFAULT: c("muted"), foreground: c("muted-foreground") },
        border: c("border"),
        input: c("input"),
        primary: { DEFAULT: c("primary"), hover: c("primary-hover"), foreground: c("primary-foreground") },
        neon2: c("neon-2"),
        destructive: c("destructive"),
      },
    },
  },
};
