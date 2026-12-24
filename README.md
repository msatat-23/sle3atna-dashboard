# Sel3atna Admin Dashboard

Arabic (RTL) admin dashboard for the Sel3atna B2B wholesale platform.
React, TypeScript, Vite, Tailwind CSS. All UI components are hand-written.

## Requirements

Node.js 20.19+ or 22.12+, and npm.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:5173
```

On Windows cmd use `copy .env.example .env.local`.

The backend CORS origin list must include `http://localhost:5173`, with credentials enabled.

## Scripts

| Command             | Purpose                         |
| ------------------- | ------------------------------- |
| `npm run dev`       | Development server on port 5173 |
| `npm run typecheck` | TypeScript check                |
| `npm test`          | Unit tests                      |
| `npm run build`     | Type check and production build |
| `npm run preview`   | Serve the production build      |

## Status

Screens currently show sample data with a temporary state switcher.
`/design-system` is available in development only.
