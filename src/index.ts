import {createServer} from "./server.ts";
import { openRouterService } from "./openRouterService.ts";
import { config } from "./config.ts";

const routerService = new openRouterService(config)

const server = createServer(routerService)

await server.listen({ port: 3333, host: '0.0.0.0' });

server.inject({method: 'POST', url: '/chat', body: { question: 'Hello world' }}).then(response => {
    console.log('Response from /chat endpoint:', response.statusCode, response.body)
})

