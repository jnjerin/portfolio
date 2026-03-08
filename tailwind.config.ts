import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B1220',
        surface: '#0F172A',
        panel: 'rgba(255,255,255,0.03)',
        border: 'rgba(255,255,255,0.08)',
        txt: '#E5E7EB',
        muted: '#94A3B8',
        accent: '#60A5FA',
        'accent-purple': '#A78BFA',
        highlight: '#C084FC',
        'gradient-start': '#6366F1',
        'gradient-end': '#60A5FA',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "aurora": "radial-gradient(60% 60% at 20% 10%, rgba(99,102,241,0.15), transparent 60%), radial-gradient(40% 40% at 80% 20%, rgba(96,165,250,0.1), transparent 70%)",
        "gradient-main": "linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #60A5FA 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.1) 50%, rgba(96,165,250,0.1) 100%)",
      },
      ringWidth: {
        '1': '1px',
      },
    },
  },
  plugins: [],
};
export default config;
