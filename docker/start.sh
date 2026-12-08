#!/bin/sh
# Starts the public demo: builds a fresh, seeded SQLite database in /tmp, then runs the web server.
# Because the container is stateless, every cold start begins from clean sample data.
set -e

# Values typed into a hosting dashboard or piped from a shell can carry a trailing CR/LF; strip it.
for name in APP_KEY APP_NAME; do
    value=$(printenv "$name" || true)
    if [ -n "$value" ]; then
        export "$name=$(printf '%s' "$value" | tr -d '\r\n')"
    fi
done

# This image exists only to run the public demo, so demo mode is always on.
export APP_DEMO=true

# Safety rails: this script may only ever (re)create a throwaway demo database.
[ "$DB_CONNECTION" = "sqlite" ] || { echo "Refusing to start: demo needs DB_CONNECTION=sqlite." >&2; exit 1; }
case "$DB_DATABASE" in
    /tmp/*) ;;
    *) echo "Refusing to start: DB_DATABASE must live under /tmp." >&2; exit 1 ;;
esac

rm -f "$DB_DATABASE"
touch "$DB_DATABASE"
# The file was just created empty, so a plain migrate (not migrate:fresh, which Laravel blocks in production) is enough.
php artisan migrate --seed --force --no-interaction

exec frankenphp run --config /etc/frankenphp/Caddyfile
