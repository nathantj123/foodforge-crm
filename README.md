# FoodForge CRM

Premium CRM for a food manufacturing company selling into retail and food-service channels.

## What Is Included

- Modern Next.js command center UI with executive metrics, account book, pipeline, orders, operations work, and production risk signals.
- Real persistence through Prisma and SQLite for local development.
- Server actions for adding accounts, opportunities, and tasks, plus moving opportunities and completing tasks.
- Seed data for realistic retail grocery, e-commerce grocery, national food service, and contract dining accounts.
- Render deployment blueprint with a persistent disk so the online app stores data.

## Local Run

This workspace uses the bundled Codex Node runtime. In a normal terminal with Node installed:

```bash
pnpm install
pnpm db:init
pnpm dev
```

Then open `http://localhost:3000`.

## Online Hosting

The included `render.yaml` is ready for Render:

1. Push this repo to GitHub.
2. In Render, create a new Blueprint from the repo.
3. Render will use `DATABASE_URL=file:/data/foodforge.db` and mount a persistent disk at `/data`.
4. The first production start runs `prisma db push`, seeds only when the account table is empty, and serves the CRM with `next start`.

For Vercel or Supabase Postgres, switch `prisma/schema.prisma` to `provider = "postgresql"`, set `DATABASE_URL` to the hosted Postgres connection string, run `pnpm db:push`, and deploy with the same Next.js app.
