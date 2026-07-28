import type { Config } from "tailwindcss";

// Tailwind is part of the stack and available for utilities.
// The brand design system lives in app/brand.css; preflight is disabled
// so Tailwind's reset never fights the hand-built tokens and components.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
