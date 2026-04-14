import test from "node:test"
import assert from "node:assert/strict"
import { createServer } from "../src/server.ts"
import { config } from "../src/config.ts"
import { type LLMResponse, openRouterService } from "../src/openRouterService.ts"


console.assert(
    process.env.OPENROUTER_API_KEY,
    "A variável de ambiente OPENROUTER_API_KEY não está definida. Por favor, defina-a para continuar."
)

test('routes to cheapes model by default', async () => {
    const customConfig = {
        ...config,
        provider : {
            ...config.provider,
            sort: {
                ...config.provider.sort,
                by: 'price',
            }
        }
    }

    const routerService = new openRouterService(customConfig)
    const app = createServer(routerService)

    const responde = await app.inject({method: 'POST', url: '/chat', body: { question: 'What is rate limiting' }})

    assert.equal(responde.statusCode, 200)
    const body = responde.json() as LLMResponse

    assert.equal(body.model, 'arcee-ai/trinity-large-preview:free')
})

test('routes to highhest throughput model by default', async () => { 
    const customConfig = {
        ...config,
        provider : {
            ...config.provider,
            sort: {
                ...config.provider.sort,
                by: 'latency',
            }
        }
    }

    const routerService = new openRouterService(customConfig)
    const app = createServer(routerService)

    const responde = await app.inject({method: 'POST', url: '/chat', body: { question: 'What is rate limiting' }})

    assert.equal(responde.statusCode, 200)
    const body = responde.json() as LLMResponse

    assert.equal(body.model, 'arcee-ai/trinity-large-preview:free')
})
