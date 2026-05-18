<!--
Personal project. Not meant to be public/production-ready.
-->

# Homeapp

Homeapp is a small Nuxt 3 “home dashboard” I built for **personal use**. It bundles a couple of utilities I use at home and integrates with **Notion** as a lightweight data source.

At the moment the main module is:

- **Generate Client Bill**: pulls products/dishes from Notion databases, lets you compose a bill in the UI, and stores bill history on disk.

## Tech

- Nuxt 3 + Nitro (server API under `server/api`)
- Element Plus UI
- Local auth (`@sidebase/nuxt-auth`) backed by a JSON users file
- Notion API (`@notionhq/client`)
- File-based storage via `unstorage` (sessions + saved bills)

## Notion integration

Homeapp expects two Notion databases:

- **Products DB** with properties: `Nombre` (title), `Precio` (number), `Cantidad` (number)
- **Dishes DB** with properties: `Nombre` (title), `Precio` (number), `Porcion` (number, optional; defaults to 1)

Those property names are currently hardcoded in `server/api/modules/generate-client-bill/data.get.ts`.

## Configuration

Create `.env` (or use `.env.example` as a template):

- `NUXT_NOTION_KEY` — Notion integration token
- `NUXT_NOTION_PRODUCTS_DATABASE_ID` — Products database id
- `NUXT_NOTION_DISHES_DATABASE_ID` — Dishes database id

Auth/session settings (optional, defaults are in `layers/auth/nuxt.config.ts`):

- `NUXT_SESSION_SALT` — salt for password hashing (recommended to set)
- `NUXT_SESSION_LIFE_TIME` — session lifetime in seconds (default: 7 days)
- `NUXT_USERS_FILE` — path to users JSON (default: `./.data/users.json`)
- `NUXT_DATA_DIR` — data directory for Nitro storages (default: `./.data`)
- `NUXT_LOGS_DIR` — directory for application logs (default: `./.logs`)

### Users file

Users live in a JSON file (default `./.data/users.json`) with the shape:

```json
[
  { "id": "1", "username": "me", "password": "<sha512(password + salt)>" }
]
```

See `layers/auth/server/api/auth/login.post.ts` for the exact hashing logic.

## Development

```bash
yarn install
yarn dev
```

App runs on `http://localhost:3000` by default.

## Docker

Dev compose (builds from local sources, loads `../.env`):

```bash
docker compose -f docker/docker-compose.yml up --build
```

This maps `http://localhost:1234` → container `:3000`.

Production compose uses a prebuilt image:

```bash
docker compose -f docker/docker-compose.prod.yml up -d
```

Note: make sure the `env_file` path in `docker/docker-compose.prod.yml` points to a real env file on your server.

## Notes / Disclaimer

This repository is intentionally optimized for my own workflow and is **not** hardened for multi-tenant or public deployment.
