# FoodForge CRM

Premium CRM for a food manufacturing company selling into retail and food-service channels.

## What Is Included

- Modern Next.js command center UI with executive metrics, account book, pipeline, orders, operations work, and production risk signals.
- Real persistence through Prisma and PostgreSQL.
- Server actions for adding accounts, opportunities, and tasks, plus moving opportunities and completing tasks.
- Seed data for realistic retail grocery, e-commerce grocery, national food service, and contract dining accounts.
- Render deployment blueprint with a free web service and free Postgres database.

## Local Run

Use a PostgreSQL database URL in `.env`, then run:

```bash
pnpm install
pnpm db:push
pnpm db:seed
pnpm dev
```

Then open `http://localhost:3000`.

## Online Hosting

The included `render.yaml` is ready for Render:

1. Push this repo to GitHub.
2. In Render, create a new Blueprint from the repo.
3. Render will create a free Postgres database and inject its internal connection string as `DATABASE_URL`.
4. The first production start runs `prisma db push`, seeds only when the account table is empty, and serves the CRM with `next start`.

Render Free web services spin down after inactivity. Render Free Postgres is useful for demos and trials, but it expires after Render's free database period unless upgraded.
