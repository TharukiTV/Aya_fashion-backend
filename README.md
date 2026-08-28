# MAA Fashion API

Node.js, Express, TypeScript, Prisma, and PostgreSQL backend for the MAA fashion store.

## Local setup

1. Copy `.env.example` to `.env` and update `DATABASE_URL`.
2. Install dependencies with `npm.cmd install`.
3. Generate the Prisma client with `npm.cmd run prisma:generate`.
4. Create the database migration with `npm.cmd run prisma:migrate -- --name init`.
5. Start the API with `npm.cmd run dev`.

The health endpoint is `GET http://localhost:4000/api/health`.
