import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        screens: {
            'xs': '480px',
            'sm': '640px',
            'md': '768px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1536px',
        },
        extend: {
            fontFamily: {
                sans: ["Figtree", "sans-serif"],
            },
            fontSize: {
                // Fluid typography: clamp(min, preferred, max)
                'xs': 'clamp(0.75rem, 0.70rem + 0.25vw, 0.875rem)',
                'sm': 'clamp(0.875rem, 0.83rem + 0.22vw, 1rem)',
                'base': 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
                'lg': 'clamp(1.125rem, 1.08rem + 0.22vw, 1.25rem)',
                'xl': 'clamp(1.25rem, 1.20rem + 0.25vw, 1.5rem)',
                '2xl': 'clamp(1.5rem, 1.45rem + 0.25vw, 2rem)',
                '3xl': 'clamp(1.875rem, 1.80rem + 0.38vw, 2.5rem)',
                '4xl': 'clamp(2.25rem, 2.15rem + 0.5vw, 3rem)',
            },
            colors: {
                background: "#ffffff",
                surface: "#f8fafc",
                "surface-light": "#f1f5f9",

                primary: {
                    DEFAULT: "#3b82f6",
                    dark: "#1d4ed8",
                },
                accent: {
                    DEFAULT: "#0ea5e9", // sky-500 - más sutil que violet
                },
                "text-main": "#0f172a",
                "text-muted": "#64748b",

                success: "#10b981",
                danger: "#ef4444",
                warning: "#f59e0b",
                info: "#0ea5e9",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0", transform: "translateY(4px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
            },
            animation: {
                "fade-in": "fadeIn 0.3s ease-out forwards",
            },
        },
    },
    plugins: [],
};

export default config;
