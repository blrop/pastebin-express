import path from 'node:path';

export const PORT = 3000;
export const PASTES_URL = '/pastes';

export const DB_PATH = path.join(process.cwd(), 'db', 'database.db') ;
export const DB_SCHEMA_PATH = path.join(process.cwd(), 'db', 'schema.sql');
