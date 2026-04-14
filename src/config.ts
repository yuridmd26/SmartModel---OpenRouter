console.assert(
    process.env.OPENROUTER_API_KEY,
    "A variável de ambiente OPENROUTER_API_KEY não está definida. Por favor, defina-a para continuar."
)

export type ModelConfig = { 
    apiKey: string;
    httpReferer: string;
    xTitle: string;
    port: number;
    models: string[];
    temperature: number;
    maxTokens: number;
    systemPrompt: string;

    provider: {
        sort: {
            by: string,
            partition: string,
        }
    }
}

export const config: ModelConfig = {
    apiKey: process.env.OPENROUTER_API_KEY!,
    httpReferer: 'http://localhost:3000',
    xTitle: 'Smart Model Router Gateway',
    port: 3000,
    models: [
        //top 4 
        'arcee-ai/trinity-large-preview:free',
        'openrouter/aurora-alpha',
        'nvidia/nemotron-3-nano-30b-a3b',
    ],
    temperature: 0.2,
    maxTokens: 50,
    systemPrompt: 'You are a helpful assistant.',
    provider: {
        sort: {
            by: 'throughput',
            partition: 'none'
        }
    }
}