#!/bin/sh
set -e

echo "Docker entrypoint: waiting for database and preparing Prisma..."

MAX_RETRIES=30
SLEEP_TIME=2
i=0

until npx prisma db push --accept-data-loss >/dev/null 2>&1; do
  i=$((i+1))
  if [ "$i" -ge "$MAX_RETRIES" ]; then
    echo "prisma db push failed after $i attempts"
    break
  fi
  echo "Waiting for database (attempt $i/$MAX_RETRIES)..."
  sleep $SLEEP_TIME
done

echo "Generating Prisma client..."
npx prisma generate || true

if [ -f prisma/seed.ts ]; then
  echo "Seeding database (if needed)..."
  npx ts-node prisma/seed.ts || true
fi

exec "$@"
