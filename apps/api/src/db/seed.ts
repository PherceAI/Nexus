import { drizzle } from 'drizzle-orm/postgres-js';
import postgres = require('postgres');
import * as schema from './schema';
import { machines, laundryCycleTypes } from './schema';

const connectionString = process.env.DATABASE_URL || `postgres://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_DATABASE}`;
const client = postgres(connectionString);
const db = drizzle(client, { schema });

async function seed() {
    console.log('🌱 Seeding database...');

    try {
        // Machines Data
        const machinesData = [
            { name: 'Lavadora 1', capacityKg: 20, type: 'washer', status: 'ACTIVE' },
            { name: 'Lavadora 2', capacityKg: 20, type: 'washer', status: 'ACTIVE' },
            { name: 'Lavadora 3', capacityKg: 35, type: 'washer', status: 'ACTIVE' },
            { name: 'Secadora 1', capacityKg: 25, type: 'dryer', status: 'ACTIVE' },
            { name: 'Secadora 2', capacityKg: 25, type: 'dryer', status: 'ACTIVE' },
        ];

        console.log('Inserting machines...');
        await db.insert(machines).values(machinesData).onConflictDoNothing();

        // Cycle Types Data
        const cycleTypesData = [
            { name: 'Blancos 60°', defaultDurationMin: 60, temperatureLevel: 'hot', isActive: 'true' },
            { name: 'Color 40°', defaultDurationMin: 40, temperatureLevel: 'warm', isActive: 'true' },
            { name: 'Delicado 30°', defaultDurationMin: 30, temperatureLevel: 'cold', isActive: 'true' },
            { name: 'Rápido', defaultDurationMin: 15, temperatureLevel: 'warm', isActive: 'true' },
        ];

        console.log('Inserting cycle types...');
        await db.insert(laundryCycleTypes).values(cycleTypesData).onConflictDoNothing();

        console.log('✅ Seeding completed!');
    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        await client.end();
    }
}

seed();
