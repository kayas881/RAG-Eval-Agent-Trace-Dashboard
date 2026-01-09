import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database | null = null;

export async function getDb() {
    if (!db) {
        db = await open({
            filename: './traces.db',
            driver: sqlite3.Database
        });
        await db.exec(`
      CREATE TABLE IF NOT EXISTS traces (
        id TEXT PRIMARY KEY,
        question TEXT,
        retrievedChunks TEXT,
        prompt TEXT,
        model TEXT,
        latencyMs INTEGER,
        tokens INTEGER,
        output TEXT,
        timestamp INTEGER
      )
    `);
    }
    return db;
}
