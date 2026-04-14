import fastify from "fastify";
import { openRouterService } from "./openRouterService.ts";

export const createServer = (routerService: openRouterService) => {
  const server = fastify({})

  server.post("/chat", {
    schema: {
      body: {
        type: "object",
        required: ["question"],
        properties: {
          question: { type: "string", minLength: 5 }
        }
      }
    }
  }, async (request, reply) => {
        try {
            const { question } = request.body as { question: string }
            const response = await routerService.generate(question)
            reply.send(response)
        } catch (error) {
            console.error('Error handling /chat requests', error)
        }
    })

    return server;
}