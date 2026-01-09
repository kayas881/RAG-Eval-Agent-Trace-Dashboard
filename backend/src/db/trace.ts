import { getDb } from './sqlite';
import { v4 as uuidv4 } from 'uuid';

export interface TraceData {
    question: string;
    retrievedChunks: any[];
    prompt: string;
    model: string;
    latencyMs: number;
    tokens: number;
    output: string;
}

export async function addTrace(data: TraceData) {
    const db = await getDb();
    const id = uuidv4();
    await db.run(
        `INSERT INTO traces (id, question, retrievedChunks, prompt, model, latencyMs, tokens, output, timestamp)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            id,
            data.question,
            JSON.stringify(data.retrievedChunks),
            data.prompt,
            data.model,
            data.latencyMs,
            data.tokens,
            data.output,
            Date.now()
        ]
    );
    return id;
}

export async function getTraces() {
    const db = await getDb();
    const rows = await db.all('SELECT * FROM traces ORDER BY timestamp DESC');
    return rows.map(r => ({
        ...r,
        retrievedChunks: JSON.parse(r.retrievedChunks)
    }));
}

export async function getTraceById(id: string) {
    const db = await getDb();
    const row = await db.get('SELECT * FROM traces WHERE id = ?', id);
    if (!row) return null;
    return {
        ...row,
        retrievedChunks: JSON.parse(row.retrievedChunks)
    };
}
