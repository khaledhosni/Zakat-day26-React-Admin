# Commerce Admin — React CSR (Phase 1)

A runnable source skeleton for the existing NestJS / Prisma 7 / PostgreSQL backend. No backend changes or mock data.

## Run

Requires Node.js 22 LTS recommended and the NestJS API running on port 3000.

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173. Swagger: http://localhost:3000/docs. Build: `npm run build`. Format: `npm run format`.

## Test credentials (seed database)

Admin: `admin@example.test` / `Demo1234!`. Customer: `customer001@example.test` / `Demo1234!` (must be denied access). Public registration creates CUSTOMER, not ADMIN. Register submits name, email and password, revokes the temporary refresh session, and returns to login. No privilege escalation is possible through this UI.

## Layers

`View (UI) → Controller (route/event orchestration) → ViewModel (TanStack Query and business state) → Repository (Axios requests) → Model (DTOs/types)`.

Zustand stores session and global notifications; TanStack Query owns server data. Tailwind v4 styles the layout and Material UI v7 provides accessible UI components. React Router protects ADMIN routes. Other feature folders have TODO notes and .gitkeep files; menu links show a placeholder rather than fake data.

## API contracts

Base URL `VITE_API_BASE_URL=http://localhost:3000/api`. Login and register return `{accessToken,refreshToken,tokenType,expiresIn}`; `/auth/me` returns `{id,name,email,role}`. Refresh and logout receive `{refreshToken}`. Dashboard GET `/dashboard?from=YYYY-MM-DD` returns customers, products, orders, deliveredRevenue, statuses (`_count._all`), lowStock. Request contracts from supplied Swagger; response fields checked against original backend source archive because Swagger lacks response schemas.

## Authentication

Access token is added to protected requests. A 401 triggers one shared refresh request per session generation, updates both tokens, and retries once. Stale responses use the already-rotated token. Refresh failure clears session. Role is obtained from `/auth/me`, not decoded from JWT. Server guards remain the security authority. `sessionStorage` is used for JSON tokens so refresh survives a page reload in one tab; it is accessible to JavaScript and is not a production HttpOnly-cookie solution. Avoid copying sessions across tabs; refresh rotation can invalidate a duplicated tab. For production use HTTPS and coordinate HttpOnly refresh cookies with the backend. No passwords stored.

Global error mapping, QueryCache/MutationCache notifications, render error boundary, form error feedback and dashboard retry UI are included. Unauthorized responses are not automatically retried by TanStack Query. Logout clears local state even if server revocation fails.

## Manual checks

1. Admin login -> dashboard real numbers; customer login -> denied.
2. Reload dashboard -> session restored through /auth/me.
3. Expire access token -> refresh, rotation, retry; invalid refresh -> login.
4. Submit duplicate registration -> error message; valid registration -> customer account.
5. Use date filter -> order statistics change; current inventory/customer/product totals remain unfiltered.
6. Logout -> protected routes unavailable, cached data removed.
7. Stop backend -> readable error; restart and retry.

## Verification limitation

TypeScript syntax was checked, but npm registry access is unavailable in the generation environment. Full dependency installation, type checking, production build, and live backend integration must be verified locally. Package versions are selected compatible major versions, not a verified lockfile.
