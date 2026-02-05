import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import * as Joi from 'joi';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrizzleModule } from './db/drizzle.module';
import { StaffModule } from './modules/staff/staff.module';
import { AuthModule } from './modules/auth/auth.module';
import { WorkersModule } from './modules/workers/workers.module';
import { LaundryModule } from './modules/laundry/laundry.module';

@Module({
    imports: [
        // Configuration with validation
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
            validationSchema: Joi.object({
                NODE_ENV: Joi.string()
                    .valid('development', 'production', 'test')
                    .default('development'),
                PORT: Joi.number().default(4000),
                DB_HOST: Joi.string().required(),
                DB_PORT: Joi.number().default(5432),
                DB_USERNAME: Joi.string().required(),
                DB_PASSWORD: Joi.string().required(),
                DB_DATABASE: Joi.string().required(),
                CORS_ORIGIN: Joi.string().default('http://localhost:3000'),
                JWT_SECRET: Joi.string().required(),
            }),
        }),

        // Drizzle ORM (replaces TypeORM)
        DrizzleModule,

        // Rate Limiting (protection against brute force)
        ThrottlerModule.forRoot([{
            ttl: 60000, // 60 seconds
            limit: 10,  // 10 requests per minute globally
        }]),

        // Feature Modules
        StaffModule,
        AuthModule,
        WorkersModule,
        LaundryModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }

