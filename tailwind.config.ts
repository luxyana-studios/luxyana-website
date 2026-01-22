import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm, organic palette - calm & earthy
        'brand-primary': '#8B7355', // Warm taupe/brown - grounding
        'brand-secondary': '#A7C4A0', // Soft sage green - nature
        'brand-accent': '#D4A574', // Warm terracotta/clay
        'brand-dark': '#2D2A26', // Deep warm charcoal
        'brand-light': '#FAF7F2', // Warm cream/parchment
        'brand-muted': '#E8E2D9', // Soft warm gray
        // Extended earth tones
        'earth-sand': '#E5DDD3',
        'earth-moss': '#7A8B6E',
        'earth-clay': '#C4956A',
        'earth-stone': '#9B9388',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        body: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
export default config;
