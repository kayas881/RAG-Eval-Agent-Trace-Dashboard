import dotenv from 'dotenv';
import fetch from 'node-fetch';
dotenv.config();

export interface LLMRequest {
    model: string;
    messages: { role: string; content: string }[];
    traceId?: string;
}

export interface LLMResponse {
    model: string;
    latencyMs: number;
    tokens: { prompt: number; completion: number };
    output: string;
    traceId?: string;
}

const AI_GATEWAY_BASE_URL = process.env.AI_GATEWAY_BASE_URL || 'https://gateway.truefoundry.ai';
const AI_GATEWAY_API_KEY = process.env.AI_GATEWAY_API_KEY || '';

export async function callLLM(request: LLMRequest): Promise<LLMResponse> {
    const startTime = Date.now();

    console.log('Calling AI Gateway:', `${AI_GATEWAY_BASE_URL}/chat/completions`);
    console.log('Model:', request.model);

    try {
        const response = await fetch(`${AI_GATEWAY_BASE_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${AI_GATEWAY_API_KEY}`,
            },
            body: JSON.stringify({
                model: request.model,
                messages: request.messages,
                max_tokens: 1024,
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('AI Gateway Error:', response.status, errorText);
            throw new Error(`AI Gateway returned ${response.status}: ${errorText}`);
        }

        const data = await response.json() as any;
        const endTime = Date.now();

        const output = data.choices?.[0]?.message?.content || 'No response generated';
        const usage = data.usage || { prompt_tokens: 0, completion_tokens: 0 };

        console.log('AI Gateway Response received, latency:', endTime - startTime, 'ms');

        return {
            model: data.model || request.model,
            latencyMs: endTime - startTime,
            tokens: {
                prompt: usage.prompt_tokens,
                completion: usage.completion_tokens
            },
            output,
            traceId: request.traceId
        };
    } catch (error) {
        console.error('Error calling AI Gateway:', error);

        // Fallback to mock response if API fails
        const endTime = Date.now();
        return {
            model: request.model,
            latencyMs: endTime - startTime,
            tokens: { prompt: 0, completion: 0 },
            output: `[ERROR] Failed to call AI Gateway: ${error instanceof Error ? error.message : 'Unknown error'}`,
            traceId: request.traceId
        };
    }
}
