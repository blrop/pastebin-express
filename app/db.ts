import Database from 'better-sqlite3';

type PASTE = {
  id: number;
  text: string;
}

export class Db {
  private db: InstanceType<typeof Database>;

  constructor(dbPath: string) {
    this.db = new Database(dbPath);
  }

  getPaste(id: number): PASTE | undefined {
    return this.db
      .prepare('SELECT id, text FROM pastes WHERE id = ?')
      .get(id) as (PASTE | undefined);
  }

  insertPaste(text: string): number | bigint {
    const result = this.db
      .prepare('INSERT INTO pastes (text) VALUES (?)')
      .run(text);

    return result.lastInsertRowid;
  }
}
