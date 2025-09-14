
Important deployment notes:
- For reliable production use, set DATABASE_URL to a Postgres database and run Prisma migrate & seed.
- On Vercel, configure environment variables: DATABASE_URL and JWT_SECRET
- Run `npx prisma generate` and `node prisma/seed.js` locally or as a step when migrating to Postgres.
