import Database from 'better-sqlite3';
import * as fs from 'node:fs/promises';

import { DB_PATH, DB_SCHEMA_PATH } from './app/constants.ts';

try {
  const db = new Database(DB_PATH);
  const schema = await fs.readFile(DB_SCHEMA_PATH, 'utf-8');
  db.exec(schema);
} catch (e) {
  console.error('Error db init:', e);
}
