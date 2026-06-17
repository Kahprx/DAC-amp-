#!/usr/bin/env pwsh
# Start Postgres and Redis, then prepare Prisma and seed, finally start the dev server
docker compose up -d
Write-Host "Waiting 6 seconds for services to start..."
Start-Sleep -Seconds 6
Write-Host "Generating Prisma client..."
npx prisma generate
Write-Host "Pushing schema to DB..."
npx prisma db push --accept-data-loss
Write-Host "Seeding database..."
npm run prisma:seed
Write-Host "Starting dev server..."
npm run dev
