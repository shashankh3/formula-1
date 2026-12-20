import { Pool } from 'pg';
import { attachDatabasePool } from '@neon/functions';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}

export const pool = new Pool({
  connectionString,
  max: 5,
});

attachDatabasePool(pool);
