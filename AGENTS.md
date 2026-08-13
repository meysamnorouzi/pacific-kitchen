# AGENTS.md

## Cursor Cloud specific instructions

This repo contains **two independent Next.js 16 (App Router, React 19, Tailwind v4, TypeScript) marketing sites** — they are not an npm workspace, so each has its own `package-lock.json` and `node_modules`:

- `pacific-kitchen` — repo root (`/workspace`). "Pacific Kitchen & Bath Renovation".
- `pacific-green` — nested at `samplle project/`. "Pacific Green Landscaping".

Both are frontend-only: no backend, database, API routes, env vars, or external services. Contact forms just build a `mailto:` link client-side, so nothing extra needs to run to test them.

Standard commands live in each project's `package.json` (`dev`, `build`, `start`, `lint`). Run them from the respective project directory (root, or `cd "samplle project"`).

Notes / gotchas:
- The update script installs deps for both projects. If you edit deps in `samplle project/`, install there separately — the root install does not cover it.
- Both dev servers default to port 3000. When running both at once, start one on another port, e.g. `npm run dev -- -p 3001` from `samplle project/`.
- Running the nested app prints a harmless Turbopack warning about multiple lockfiles / inferred workspace root — this is expected because of the two independent projects and does not break anything.
- There is **no test runner** in either project (no Jest/Vitest/Playwright); "testing" means running `dev`/`build` and verifying pages render.
- `npm run lint` currently reports one pre-existing error in `src/components/Header.tsx` (`react-hooks/set-state-in-effect`) in both projects. This is existing code, not an environment issue.
