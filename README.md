# Sel3atna Admin Dashboard

Arabic (RTL) admin dashboard for the Sel3atna B2B wholesale platform.
React, TypeScript, Vite, CSS Modules. All UI components are hand-written.

## Requirements

Node.js 20.19+ or 22.12+, and npm.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:5173
```

The backend CORS origin list must include `http://localhost:5173`, with credentials enabled.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server on port 5173 |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests |
| `npm run build` | Type check and production build |
| `npm run preview` | Serve the production build |

## Environment

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Base URL of the Sel3atna API, without a trailing slash |
| `VITE_USE_MOCKS` | `true` uses the in-memory mock API, `false` calls the real server |

## Structure

| Folder | Contents |
|---|---|
| `src/app` | Providers, router, guards, layouts |
| `src/api` | Mock and HTTP API clients |
| `src/features/<name>` | Pages, with their `components`, `hooks` and `model` |
| `src/components/ui` | Generic UI components |
| `src/components/shared` | Components shared by several features |
| `src/lib` | Helpers |
| `src/styles` | Reset, global styles and design tokens |

`components` and `lib` do not import from `features` or `app`.

## Styling

- Component styles are CSS Modules, wrapped in `@layer components`.
- Colors, type, radius and motion come from the CSS variables in `src/styles/tokens`.
- The `type-*` text classes are global (`styles/tokens/typography.css`).
- Use logical properties so RTL works. Emails, phones, IDs and codes stay LTR.
- Tables turn into cards below 1280px.
