import { Global, Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as postgres from 'postgres';
import * as schema from './schema';

// Token for dependency injection
export const DRIZZLE = Symbol('DRIZZLE');

@Global()
@Module({
    providers: [
        {
            provide: DRIZZLE,
            useFactory: () => {
                const connectionString = `postgres://${process.env.DB_USERNAME || 'nexus'}:${process.env.DB_PASSWORD || 'nexus'}@${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || '5432'}/${process.env.DB_DATABASE || 'nexus'}`;

                // postgres package exports a function, handle both ESM and CJS
                const sql =
                    typeof postgres === 'function'
                        ? postgres
                        : (postgres as unknown as { default: typeof postgres }).default;

                const client = sql(connectionString, {
                    max: 10,
                    idle_timeout: 20,
                    connect_timeout: 10,
                });

                return drizzle(client, { schema });
            },
        },
    ],
    exports: [DRIZZLE],
})
export class DrizzleModule { }

// Type for injecting drizzle
export type DrizzleDB = ReturnType<typeof drizzle<typeof schema>>;
