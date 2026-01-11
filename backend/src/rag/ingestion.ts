import { activeStore, DocumentChunk } from './store';
import { mockEmbed } from './embeddings';

// Dynamic import for pdf-parse
let pdfParse: ((buffer: Buffer) => Promise<{ text: string }>) | null = null;
try {
    pdfParse = require('pdf-parse');
} catch (e) {
    console.warn('pdf-parse not available, PDF parsing disabled');
}

export async function processDocument(file: { buffer: Buffer, originalname: string, mimetype: string }) {
    let text: string;

    // Parse PDF files properly
    if ((file.mimetype === 'application/pdf' || file.originalname.endsWith('.pdf')) && pdfParse) {
        try {
            const pdfData = await pdfParse(file.buffer);
            text = pdfData.text;
            console.log(`Parsed PDF: ${file.originalname}, extracted ${text.length} characters`);
        } catch (err) {
            console.error('PDF parsing error:', err);
            text = ''; // Don't use raw bytes as fallback
        }
    } else {
        // Plain text files
        text = file.buffer.toString('utf-8');
    }

    if (!text || text.length < 10) {
        return {
            docId: file.originalname,
            chunksProcessed: 0,
            status: 'failed - no text extracted'
        };
    }

    // Simple chunking by paragraphs
    const rawChunks = text.split(/\n\s*\n/);
    const chunks: DocumentChunk[] = rawChunks.map((chunkText, i) => {
        const cleanText = chunkText.trim();
        if (!cleanText || cleanText.length < 10) return null;

        return {
            id: `${file.originalname}-${i}`,
            source: file.originalname,
            text: cleanText.substring(0, 2000),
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
