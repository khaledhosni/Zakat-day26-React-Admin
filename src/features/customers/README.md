# Customer feature — final architecture

View → ViewModel (TanStack Query) → Zustand Store (client state + business actions) → Repository (Axios) → NestJS.
Model interfaces are shared by all layers. Server records are cached only in TanStack Query, not Zustand. Form drafts remain local to their respective pages. Existing global errors, authentication interceptors, and ADMIN routes are reused.

Routes: /customers, /customers/add, /customers/:id/edit.

Existing API: GET /customers, GET /customers/:id, POST /auth/register, PATCH /customers/:id. Registration uses publicApi and never replaces admin tokens; the new registration refresh session is revoked where possible. Edit changes active only, and deletion is reversible deactivation, not hard deletion. No backend changes needed.

Patch installation: back up src/features/customers and src/app/router.tsx; remove obsolete customer service/controller directories; extract patch from project root. If router was customized, merge customer routes rather than overwrite. No extra dependencies. Run npm run format, npm run build, npm run dev. Backend must be running at localhost:3000, frontend on localhost:5173.

Test: sign in as admin@example.test / Demo1234!, change page and page size, add a customer with a unique email, edit account status, deactivate, and confirm customer list/dashboard update. Verify admin session remains unchanged. Test invalid and duplicate email. No live API or browser test was performed here.
