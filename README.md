# Bill Splitter

A web app where friends and flatmates share expenses and see who owes whom.

## Layout

- `apps/web`: Next.js frontend, http://localhost:3000
- `apps/api`: Express API, http://localhost:4000

One `npm install` at the root installs both apps (npm workspaces). All API routes live in `apps/api`.

## Run it

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. The page should show "API says: ok".

To run one app, use `npm run dev:api` or `npm run dev:web`. To add a package to one app, name its workspace:

```
npm install zod --workspace=@bill-splitter/api
```

The default settings work as they are. To change them, copy `.env.example` to `.env` in `apps/api`, or to `.env.local` in `apps/web`.
