import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#1B2A4A',
        'brand-gold': '#C9A84C',
        'brand-gold-light': '#E8C96A',
        'brand-cream': '#FAF7F2',
        'brand-slate': '#4A5568',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(27,42,74,0.08)',
        'card-hover': '0 8px 32px rgba(27,42,74,0.16)',
      },
    },
  },
};

export default config;
