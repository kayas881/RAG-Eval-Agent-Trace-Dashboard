import { activeStore, DocumentChunk } from './store';
import { mockEmbed } from './embeddings';

export function retrieveContext(query: string, topK: number = 3): DocumentChunk[] {
    const queryEmbedding = mockEmbed(query);
    const results = activeStore.similaritySearch(queryEmbedding, topK);
    return results;
}
