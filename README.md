
# Notes SaaS (Multi-tenant)

This is a minimal multi-tenant Notes SaaS app implemented with **Next.js API routes** and **Prisma** (SQLite for local development, Postgres recommended for production). It's designed to be deployed on **Vercel**.

---

## Features implemented (per assignment)

- Multi-tenancy (shared-schema approach with `tenantId` on all tenant-scoped rows)
- JWT authentication (login endpoint issues a JWT)
- Roles: `Admin` and `Member`
- Mandatory test accounts (password for all accounts: `password`):
  - admin@acme.test (Admin, tenant: Acme)
  - user@acme.test (Member, tenant: Acme)
  - admin@globex.test (Admin, tenant: Globex)
  - user@globex.test (Member, tenant: Globex)
- Subscription gating:
  - Free plan: max **3 notes** per tenant.
  - Pro plan: unlimited notes.
  - Upgrade endpoint: `POST /api/tenants/:slug/upgrade` (Admin only)
- Notes CRUD endpoints with tenant isolation and role enforcement.
- Health endpoint: `GET /api/health` → `{ "status": "ok" }`
- Minimal frontend with login and notes UI; "Upgrade to Pro" shown when on Free plan and limit reached.
- CORS enabled for API routes.

---

## Chosen multi-tenancy approach

**Shared-schema with tenantId column** for all tenant-scoped tables. This keeps the schema simple while strongly enforcing tenant isolation at the application layer: every query filters by the authenticated user's `tenantId`. The README and code document the enforcement points.

This approach was chosen because:
- It is simple to implement and works well with managed databases (Postgres, MySQL, SQLite for local dev).
- It is easy to seed test tenants and accounts for automated testing.
- For production, you can switch to database-per-tenant later if you need physical isolation.

---

## Quick local setup (recommended)

1. Install dependencies:

```bash
npm install
npx prisma generate
npm run seed
npm run dev
```

2. Open `http://localhost:3000` to view the minimal frontend.

Environment variables (create a `.env` file in project root):
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="a_super_secret_change_me"
```
If deploying to Vercel, provide `DATABASE_URL` pointing to a Postgres (Vercel Postgres recommended) and set `JWT_SECRET` in Vercel dashboard.

---

## API endpoints (summary)

- `GET /api/health` — health check
- `POST /api/auth/login` — { email, password } → { token }
- `POST /api/tenants/:slug/upgrade` — Upgrade tenant to Pro (Admin only)
- `POST /api/notes` — Create note (Member/Admin)
- `GET /api/notes` — List tenant notes
- `GET /api/notes/:id` — Retrieve note (tenant-scoped)
- `PUT /api/notes/:id` — Update note (owner or tenant member)
- `DELETE /api/notes/:id` — Delete note (owner or tenant member)

---

## Testing

Automated tests should be able to:

- Access `/api/health`
- Log in using seeded accounts (password: `password`)
- Verify tenant isolation by ensuring accounts from different tenants can't see each other's notes
- Verify role-based restrictions (only Admin can call tenant upgrade)
- Verify Free plan limit of 3 notes and behavior after upgrading to Pro

---

## Deployment to Vercel

Recommended production setup:
- Use a managed Postgres database and set `DATABASE_URL` environment variable in Vercel.
- Run Prisma migrations on the chosen database; update `prisma/schema.prisma` if switching providers.
- Set `JWT_SECRET` environment variable on Vercel.

When deploying, Vercel will host both frontend and the API routes automatically.

---

## Notes and caveats

- For local development we use SQLite (`dev.db`). On serverless platforms, ephemeral filesystem means SQLite writes may not persist across invocations. For reliable production behavior please use managed Postgres (Vercel Postgres, PlanetScale, etc.).
- The code enforces tenant isolation at every DB query path — **do not bypass the helpers**.
- See `prisma/seed.js` for initial accounts and tenants.

---

Enjoy!

