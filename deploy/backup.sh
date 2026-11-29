#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="/etc/maali-at-home.env"
BACKUP_DIR="/var/backups/maali-at-home"
UPLOAD_DIR="/var/lib/maali-at-home/uploads"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"

if [[ ! -r "$ENV_FILE" ]]; then
  echo "Cannot read $ENV_FILE" >&2
  exit 1
fi

set -a
source "$ENV_FILE"
set +a

if [[ -z "${DATABASE_URL:-}" ]]; then
  echo "DATABASE_URL is missing" >&2
  exit 1
fi

install -d -m 0750 "$BACKUP_DIR"
pg_dump "$DATABASE_URL" --format=custom --file="$BACKUP_DIR/database-$STAMP.dump"

if [[ -d "$UPLOAD_DIR" ]]; then
  tar -C "$(dirname "$UPLOAD_DIR")" -czf "$BACKUP_DIR/uploads-$STAMP.tar.gz" "$(basename "$UPLOAD_DIR")"
fi

find "$BACKUP_DIR" -type f -mtime +14 -delete
echo "Backup completed: $STAMP"
