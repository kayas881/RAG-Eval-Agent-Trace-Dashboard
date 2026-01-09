import fs from 'fs';
import path from 'path';

export interface DocumentChunk {
    id: string;
    source: string;
    text: string;
    embedding: number[];
    metadata?: any;
}

export class VectorStore {
    private chunks: DocumentChunk[] = [];

    constructor() {
        this.chunks = [];
    }

    addChunks(newChunks: DocumentChunk[]) {
        this.chunks.push(...newChunks);
    }

    similaritySearch(queryEmbedding: number[], topK: number = 3): DocumentChunk[] {
        const scored = this.chunks.map(chunk => ({
            ...chunk,
            score: this.cosineSimilarity(queryEmbedding, chunk.embedding)
        }));

        // Sort by score descending
        scored.sort((a, b) => b.score - a.score);

        return scored.slice(0, topK);
    }

    private cosineSimilarity(vecA: number[], vecB: number[]): number {
        const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
        const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
        const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
        return dotProduct / (magnitudeA * magnitudeB);
    }

    getChunks() {
        return this.chunks;
    }
}

export const activeStore = new VectorStore();
