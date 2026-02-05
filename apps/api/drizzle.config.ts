import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    // Schema location
    schema: './src/db/schema.ts',

    // Output directory for migrations
    out: './drizzle',

    // Database dialect
    dialect: 'postgresql',

    // Database connection
    dbCredentials: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        user: process.env.DB_USERNAME || 'nexus',
        password: process.env.DB_PASSWORD || 'nexus',
        database: process.env.DB_DATABASE || 'nexus',
        ssl: false,
    },

    // Verbose output
    verbose: true,

    // Strict mode for migrations
    strict: true,
});
