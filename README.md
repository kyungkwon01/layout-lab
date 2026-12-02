# Layout Lab

A flexbox playground: change a setting, watch the layout respond, and copy the CSS.

> 🚧 In progress.

## Features

- **Live preview** of `flex-direction`, `justify-content` and `align-items`
- **Generated CSS** that always matches the preview
- **Boxes of different sizes,** so `stretch` and `baseline` show a real difference
- **Keyboard and screen reader friendly:** every control is a native radio group

## How it works

All settings live in one state object. The preview and the CSS are both
calculated from it, so they can never disagree. The flexbox logic in
[`src/flex.ts`](src/flex.ts) is plain TypeScript with no React, so it's
easy to test and to extend one property at a time.

## Tech

React 19 · TypeScript (strict) · Vite · Vitest

## Run it locally

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run unit tests |
| `npm run typecheck` | Type-check without building |
| `npm run build` | Production build into `dist/` |
