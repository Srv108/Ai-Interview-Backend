import Fastify from "fastify";
import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { swaggerConfig, swaggerUiConfig } from "./config/swagger.js";
import routes from "./routes/route.js";

const app = Fastify({
  logger: true, // enables built-in logging
});

// Register plugins
await app.register(cors, { origin: "*" });
await app.register(swagger, swaggerConfig);
await app.register(swaggerUi, swaggerUiConfig);

// Register routes
app.register(routes, { prefix: "/api" });

// Run the server
const startServer = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log("🚀 Server running on http://localhost:3000");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

startServer();
