import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Enable React strict mode for better development experience
    reactStrictMode: true,

    // Environment variables that should be available on client
    env: {
        GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    },

    // Performance optimizations
    experimental: {
        // Optimize package imports for faster builds
        optimizePackageImports: ['lucide-react', 'recharts', 'date-fns'],
    },

    // Compiler optimizations
    compiler: {
        // Remove console.log in production
        removeConsole: process.env.NODE_ENV === 'production',
    },

    // Image optimization
    images: {
        formats: ['image/avif', 'image/webp'],
    },
};

export default nextConfig;
