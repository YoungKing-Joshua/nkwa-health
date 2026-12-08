# Deploying the public demo to Vercel

The live demo runs in a container-backed Vercel Function using FrankenPHP, following Vercel's official guide
([Deploy Laravel on Vercel with Docker](https://vercel.com/kb/guide/laravel-php-with-docker)).
It is a **sample-data demo**, not a production setup. See [DEMO.md](DEMO.md) for what demo mode does.

Live: https://nkwa-health.vercel.app

## How it works

| File                             | Purpose                                                                                                      |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `vercel.json`                    | Declares one container service and sends every path to it                                                    |
| `Dockerfile`                     | Builds PHP deps and the Vite assets (fonts are bundled into `public/build`), then a FrankenPHP runtime image |
| `Caddyfile`                      | Serves `public/` and listens on `$PORT`                                                                      |
| `docker/start.sh`                | On every start: creates an empty SQLite file in `/tmp`, runs `migrate --seed`, then starts the server        |
| `.dockerignore`, `.vercelignore` | Keep `.env`, `vendor`, `node_modules`, databases and design files out of the image                           |

Stateless choices:

- **Database:** SQLite in `/tmp`, freshly migrated and seeded (about a second) on each cold start. Dates in the sample
  data are relative to the start time, so "today" always has appointments.
- **Sessions:** the `cookie` driver (an array driver would lose the login on every request). **Cache:** `array`.
  **Queue:** `sync`. **Mail:** `log`. **Logs:** stderr. Nothing depends on local disk.
- **Demo mode** is forced on by `start.sh`, which also refuses to run unless the database is SQLite under `/tmp`,
  so it can never touch a real database.
- `TRUSTED_PROXIES=*` makes Laravel use the proxy's HTTPS scheme and host. It is unset (off) everywhere else.

## Deploying

Needs the Vercel CLI, logged in. Docker is not needed locally; Vercel builds the image.

```bash
vercel link --project nkwa-health
# Secret: a Laravel key. Generate one without printing it, e.g. "base64:" + 32 random bytes in base64.
vercel env add APP_KEY --environment production --sensitive      # paste the key when prompted
vercel env add APP_NAME --environment production                 # Nkwa Health Clinic
vercel deploy --prod
```

Set secrets only as Vercel environment variables; never commit them. Everything else is set in the `Dockerfile`.

## Limits

- **Data resets** whenever an instance restarts or a new one starts. Changes visitors make (patients, appointments,
  notes, form requests) are temporary and may differ between instances.
- **Cold starts** add a second or two while the database is built.
- Password changes, staff creation, 2FA and profile edits are locked on purpose; the demo buttons sign in without a password.
- The session cookie is signed and encrypted with `APP_KEY`; rotating the key signs everyone out.
- Rate limits use the array cache, so they are per instance.
- Deployment URLs (the long `...vercel.app` ones) may require a Vercel login under Deployment Protection; the production
  alias above is public.
