#!/usr/bin/env bash
# Database backup: a compressed pg_dump written to ./backups, old dumps pruned.
#
#   scripts/backup.sh                       uses DATABASE_URI from the environment or .env
#   BACKUP_DIR=/var/backups/crackwits KEEP_DAYS=30 scripts/backup.sh
#   BACKUP_DOCKER=1 scripts/backup.sh       dump through the db container of docker-compose.prod.yml
#
# Run it from cron (see README, "Backups"). To restore:
#   gunzip -c backups/crackwits-YYYY-MM-DD-HHMM.sql.gz | psql "$DATABASE_URI"
set -euo pipefail

cd "$(dirname "$0")/.."

BACKUP_DIR="${BACKUP_DIR:-./backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y-%m-%d-%H%M)"
OUT="${BACKUP_DIR}/crackwits-${STAMP}.sql.gz"

mkdir -p "$BACKUP_DIR"
umask 077

if [[ "${BACKUP_DOCKER:-0}" == "1" ]]; then
  # Credentials stay inside the container; nothing secret is passed on the command line.
  docker compose -f docker-compose.prod.yml exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --clean --if-exists' | gzip > "$OUT"
else
  if [[ -z "${DATABASE_URI:-}" && -f .env ]]; then
    DATABASE_URI="$(grep -E '^DATABASE_URI=' .env | head -n1 | cut -d= -f2-)"
  fi
  : "${DATABASE_URI:?DATABASE_URI is not set}"
  pg_dump "$DATABASE_URI" --no-owner --clean --if-exists | gzip > "$OUT"
fi

# A dump that is suspiciously small means the dump failed halfway.
if [[ "$(wc -c < "$OUT")" -lt 1024 ]]; then
  echo "Backup looks empty: $OUT" >&2
  exit 1
fi

find "$BACKUP_DIR" -name 'crackwits-*.sql.gz' -mtime "+${KEEP_DAYS}" -delete
echo "Backup written: $OUT"
