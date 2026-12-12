import { loadEnv } from '../lib/load-env';
import { join } from 'node:path';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import * as schema from './schema';

loadEnv();

async function runMigrations() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
        throw new Error('DATABASE_URL is not set');
    }

    const requiresSsl =
        process.env.NODE_ENV === 'production' ||
        connectionString.includes('ssl=true') ||
        connectionString.includes('sslmode=require');

    const pool = new Pool({
        connectionString,
        ssl: requiresSsl ? { rejectUnauthorized: false } : false,
    });

    const db = drizzle(pool, { schema });

    try {
        console.log('⏳ Running migrations...');
        await migrate(db, { migrationsFolder: join(process.cwd(), 'migrations') });
        console.log('✅ Migrations completed!');
    } finally {
        await pool.end();
    }
}

runMigrations().catch((err) => {
    console.error('❌ Migration failed:', err);
    process.exit(1);
});
