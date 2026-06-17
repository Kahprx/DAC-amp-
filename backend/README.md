DAC/AMP Backend

Quick start

1. Copy `.env.example` to `.env` and set `DATABASE_URL` and `REDIS_URL`.
2. Install dependencies: `npm install` in `backend` folder.
3. Generate Prisma client: `npm run prisma:generate`.
4. Run migrations: `npm run prisma:migrate`.
5. Seed database: `npm run prisma:seed`.
6. Start dev server: `npm run dev`.

API docs: GET `/api/docs`

Docker Compose (Postgres + Redis)

If you prefer Postgres + Redis locally, use the provided `docker-compose.yml` and `.env.docker`.

- Start services:

```powershell
cd backend
docker compose up -d
```

- Then either copy `.env.docker` to `.env` or set the same env vars, and run:

```powershell
npx prisma generate
npx prisma db push --accept-data-loss
npm run prisma:seed
npm run dev
```

Or run the helper script on Windows PowerShell:

```powershell
cd backend\scripts
./up-dev.ps1
```

Notes
- `.env.docker` uses `localhost` for DB/Redis so you can run the backend on the host while services run in Docker.
- If you want to run the backend inside Docker as well, update the `DATABASE_URL` host to `postgres` and `REDIS_URL` to `redis`.

