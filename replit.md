# AlloDresseur

Site web professionnel d'éducation canine et boutique en ligne pour AlloDresseur, basé à Fès, Maroc.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/allodresseur run dev` — run the frontend (port 25539)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `ADMIN_PASSWORD` — Admin panel password (default: `admin123`)
- Optional env: `SESSION_SECRET` — JWT signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui + wouter + TanStack Query
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Auth: bcryptjs + jsonwebtoken (localStorage sessions)
- Build: esbuild (CJS bundle)

## Where things live

- DB schema: `lib/db/src/schema/`
- API spec: `lib/api-spec/openapi.yaml`
- API routes: `artifacts/api-server/src/routes/`
- Frontend pages: `artifacts/allodresseur/src/pages/`
- Frontend hooks: `artifacts/allodresseur/src/hooks/`
- Generated API client: `lib/api-client-react/src/generated/`

## Architecture decisions

- Frontend-only auth: JWT tokens stored in localStorage. No server-side sessions needed for this scale.
- Admin password is set via `ADMIN_PASSWORD` env variable (default: `admin123`) — change before deploying to production.
- Photos on the "À propos" page are placeholder zones — replace them with real image URLs in the component.
- Products support both emoji fallbacks and real image URLs (`imageUrl` field).

## Product

- Public site: Homepage, Services, Boutique (shop with cart), About Us, Contact
- Client portal: Registration/login with email+password, order history dashboard
- Admin panel: Password-protected, manages products, services, orders, and clients

## User preferences

- French language throughout the UI
- Brand colors: deep brown (#3D2B1F), amber (#D4782A), cream (#FDF8F0), green (#2D5A3D)
- Admin password: changeable via ADMIN_PASSWORD env variable
- Photo placeholders on About Us page — replace with real images when ready

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `openapi.yaml`
- Admin password defaults to `admin123` — MUST change in production via ADMIN_PASSWORD env var
- Demo client account: `demo@allodresseur.ma` / `demo123`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
