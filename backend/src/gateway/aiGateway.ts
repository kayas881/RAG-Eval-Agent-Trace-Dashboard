import axios from 'axios';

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

export async function callLLM(request: LLMRequest): Promise<LLMResponse> {
    const startTime = Date.now();

    const endpoint = process.env.AI_GATEWAY_URL;
    const apiKey = process.env.AI_GATEWAY_API_KEY;
    const model = process.env.AI_MODEL_NAME || request.model;

    if (!endpoint || !apiKey) {
        console.warn("Missing AI Gateway Config. Falling back to Mock.");
        console.warn("Debug - Endpoint:", endpoint ? "Found" : "Missing");
        console.warn("Debug - API Key:", apiKey ? "Found" : "Missing");
        return mockCallLLM(request);
    }

    try {
        const response = await axios.post(endpoint, {
            model: model,
            messages: request.messages,
            temperature: 0.7
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            }
        });

        const data = response.data as any;
        const endTime = Date.now();

        return {
            model: data.model || model,
            latencyMs: endTime - startTime,
            tokens: {
                prompt: data.usage?.prompt_tokens || 0,
                completion: data.usage?.completion_tokens || 0
            },
            output: data.choices?.[0]?.message?.content || "",
            traceId: request.traceId
        };

    } catch (error: any) {
        console.error("AI Gateway Call Failed:", error.response?.data || error.message);
        // Fallback or throw? For demo stability, let's fallback to mock but log error.
        // But user asked for REAL api, so let's maybe just throw or return an error message in the output.
        // Better: Return a "Error Response" so dashboard sees it.
        const endTime = Date.now();
        return {
            model: model,
            latencyMs: endTime - startTime,
            tokens: { prompt: 0, completion: 0 },
            output: `[ERROR] AI Gateway call failed: ${error.message}. Check console logs.`,
            traceId: request.traceId
        };
    }
}

async function mockCallLLM(request: LLMRequest): Promise<LLMResponse> {
    // ... existing mock logic ...
    const startTime = Date.now();
    const query = request.messages.find(m => m.role === 'user')?.content || '';
    const latency = Math.floor(Math.random() * 800) + 200;
    await new Promise(resolve => setTimeout(resolve, latency));

    const output = `[MOCK RESPONSE] Based on the context provided, here is the answer to: "${query.substring(0, 50)}..."\n\n(AI Gateway Config Missing - Check .env)`;

    const endTime = Date.now();

    return {
        model: request.model,
        latencyMs: endTime - startTime,
        tokens: {
            prompt: Math.floor(query.length / 4),
            completion: Math.floor(output.length / 4)
        },
        output,
        traceId: request.traceId
    };
}
