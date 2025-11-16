src/
│
├── config/              # Environment variables, app configs, DB connection, etc.
│   └── database.ts
│   └── env.ts
│
├── constants/           # Constant values (roles, error messages, enums)
│   └── roles.ts
│   └── messages.ts
│
├── plugins/             # Fastify plugins registration (CORS, JWT, Swagger, etc.)
│   └── cors.plugin.ts
│   └── jwt.plugin.ts
│
├── middlewares/         # Custom middlewares (auth check, validation, rate-limit logic)
│   └── authMiddleware.ts
│
├── models/              # Database model definitions (Prisma/OSM/Mongoose/TypeORM)
│   └── User.model.ts
│   └── Product.model.ts
│
├── repository/          # Repository/DAO layer = queries to DB
│   └── user.repository.ts
│   └── product.repository.ts
│
├── services/            # Business logic layer (uses repositories)
│   └── user.service.ts
│   └── product.service.ts
│
├── controllers/         # Controllers: validate request, call service, send reply
│   └── user.controller.ts
│   └── product.controller.ts
│
├── routes/              # Route definitions → connects controller with path
│   └── user.routes.ts
│   └── product.routes.ts
│
├── scripts/             # Cron jobs, migration scripts, seeding, CLI utilities
│   └── seedUsers.ts
│
├── schema/              # Fastify schema
│   └── user.schema.ts
│   └── product.schema.ts
│
├── zod_schema/          # Zod validation for request body/query params
│   └── user.zod.ts
│   └── product.zod.ts
│
├── types/               # Global TypeScript types & interfaces
│   └── User.types.ts
│   └── index.d.ts
│
└── app.ts               # Fastify instance bootstrap
└── server.ts            # Server start file
