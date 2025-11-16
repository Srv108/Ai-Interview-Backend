import type { FastifySwaggerUiOptions } from "@fastify/swagger-ui";

export const swaggerConfig = {
  openapi: {
    info: {
      title: "Fastify API Docs",
      description: "API documentation for Fastify backend",
      version: "1.0.0",
    },
  },
};

export const swaggerUiConfig: FastifySwaggerUiOptions = {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "list",
    deepLinking: false,
  },
};
