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

    // Mock Logic
    const query = request.messages.find(m => m.role === 'user')?.content || '';

    // Simulate network latency (200-1000ms)
    const latency = Math.floor(Math.random() * 800) + 200;
    await new Promise(resolve => setTimeout(resolve, latency));

    const output = `[MOCK RESPONSE] Based on the context provided, here is the answer to: "${query.substring(0, 50)}..."\n\nThis is a provider-agnostic response via the AI Gateway.`;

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
