import type { FastifyInstance } from "fastify";

async function routes(app: FastifyInstance) {
  app.get("/hello", async () => {
    return { message: "Hello from Fastify + TypeScript 🚀" };
  });
}

export default routes;
