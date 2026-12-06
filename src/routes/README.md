# Routes

TanStack Start uses **file-based routing**. Every `.tsx` file in this directory
defines a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx` — those are Next.js / Remix conventions. The only root layout
is `src/routes/__root.tsx`.

## Conventions

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `about.tsx` | `/about` |
| `users/index.tsx` | `/users` |
| `users/$id.tsx` | `/users/:id` (dynamic — bare `$`, no curly braces) |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment) |
| `files/$.tsx` | `/files/*` (splat — read via `_splat` param, never `*`) |
| `_layout.tsx` | layout route (renders children via `<Outlet />`) |
| `__root.tsx` | app shell — wraps every page; preserve `<Outlet />` |

`routeTree.gen.ts` is auto-generated. Don't edit it by hand.

## CI / typed routes

The TanStack Start Vite plugin **generates** `src/routeTree.gen.ts` when `npm run build`
(or `npm run dev`) runs. When adding, moving, or deleting a file-based route,
run `npm run build` **before** `npm run typecheck` in a clean checkout.
The `npm run qa` script and GitHub CI follow this build-first order.
Never hand-edit the generated route tree.

— Maintenance note: ChatGPT (GPT-6), 2026-12-06.
