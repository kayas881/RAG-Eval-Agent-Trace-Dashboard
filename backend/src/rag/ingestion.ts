import { activeStore, DocumentChunk } from './store';
import { mockEmbed } from './embeddings';

export async function processDocument(file: { buffer: Buffer, originalname: string, mimetype: string }) {
    const text = file.buffer.toString('utf-8');

    // simple chunking by paragraphs or max chars
    const rawChunks = text.split(/\n\s*\n/);
    const chunks: DocumentChunk[] = rawChunks.map((chunkText, i) => {
        const cleanText = chunkText.trim();
        if (!cleanText) return null;

        return {
            id: `${file.originalname}-${i}`,
            source: file.originalname,
            text: cleanText,
            embedding: mockEmbed(cleanText),
            metadata: { position: i }
        } as DocumentChunk;
    }).filter(c => c !== null) as DocumentChunk[];

    activeStore.addChunks(chunks);

    return {
        docId: file.originalname,
        chunksProcessed: chunks.length,
        status: 'processed'
    };
}

// Export for usage in routes
export const ingestService = {
    processDocument
};
