export interface Chunk {
    id: string;
    source: string;
    text: string;
    score: number;
    metadata?: any;
}

export interface TraceData {
    id: string;
    question: string;
    retrievedChunks: Chunk[];
    prompt: string;
    model: string;
    latencyMs: number;
    tokens: number | { prompt: number, completion: number };
    output: string;
    timestamp: number;
}

export interface QueryResult {
    answer: string;
    retrievedChunks: Chunk[];
    traceId?: string;
    stats: {
        latency: number;
        tokens: { prompt: number, completion: number };
    };
}
