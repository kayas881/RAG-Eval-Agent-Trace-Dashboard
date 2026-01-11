import express from 'express';
import multer from 'multer';
import { ingestService } from '../rag/ingestion';
import { retrieveContext } from '../rag/retrieval';
import { callLLM } from '../gateway/aiGateway';
import { addTrace, getTraces, getTraceById } from '../db/trace';

const router = express.Router();
const upload = multer(); // memory storage

router.post('/upload', upload.single('file'), async (req: any, res: any) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const result = await ingestService.processDocument({
            buffer: req.file.buffer,
            originalname: req.file.originalname,
            mimetype: req.file.mimetype
        });
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ingestion failed' });
    }
});

router.post('/query', async (req: any, res: any) => {
    try {
        const { question } = req.body;
        if (!question) return res.status(400).json({ error: 'Question is required' });

        // 1. Retrieve
        const retrievedChunks = retrieveContext(question);

        // 2. Build Prompt
        const contextText = retrievedChunks.map(c => c.text).join('\n\n');
        const systemPrompt = `You are a helpful assistant. Use the following context to answer the user's question:\n\n${contextText}`;

        console.log('=== DEBUG ===');
        console.log('Question:', question);
        console.log('Retrieved chunks:', retrievedChunks.length);
        console.log('Context preview:', contextText.substring(0, 500));
        console.log('=============');

        // 3. Call Gateway
        const response = await callLLM({
            model: 'groq/llama-3-1-8b-instant',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: question }
            ]
        });

        // 4. Log Trace
        const traceId = await addTrace({
            question,
            retrievedChunks,
            prompt: systemPrompt,
            model: response.model,
            latencyMs: response.latencyMs,
            tokens: response.tokens.completion + response.tokens.prompt,
            output: response.output
        });

        // 5. Return result
        res.json({
            answer: response.output,
            retrievedChunks: retrievedChunks,
            traceId: traceId,
            stats: {
                latency: response.latencyMs,
                tokens: response.tokens
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Query failed' });
    }
});

router.get('/traces', async (req: any, res: any) => {
    try {
        const traces = await getTraces();
        res.json(traces);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch traces' });
    }
});

router.get('/traces/:id', async (req: any, res: any) => {
    try {
        const trace = await getTraceById(req.params.id);
        if (!trace) return res.status(404).json({ error: 'Trace not found' });
        res.json(trace);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch trace' });
    }
});

export default router;
