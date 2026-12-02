# Layout Lab

A flexbox playground: change a setting, watch the layout respond, and copy the CSS.

**Live demo:** https://kyungkwon01.github.io/layout-lab/

## Features

- **Every flexbox container property:** `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content` and `gap`
- **Generated CSS** that always matches the preview, with a one-click **Copy CSS** button
- **Honest output:** `align-content` only appears in the CSS once items can wrap, because before that it does nothing, and the control says so
- **A realistic preview:** 1–12 boxes of different sizes, so `stretch`, `baseline` and wrapping show a real difference
- **Keyboard and screen reader friendly:** native radio groups and sliders, labelled values like "24 px", and announced "Copied!" feedback

## How it works

All CSS settings live in one state object. The preview and the CSS are both
calculated from it, so they can never disagree. The number of boxes is kept
in separate state on purpose: it isn't CSS, so it never reaches the copied code.

The flexbox logic in [`src/flex.ts`](src/flex.ts) is plain TypeScript with no
React, so it's easy to test and to extend one property at a time. Two reusable
controls, [`OptionGroup`](src/components/OptionGroup.tsx) and
[`RangeControl`](src/components/RangeControl.tsx), handle every setting.

Wide layouts (like a big gap on a phone) scroll inside the preview instead of
the whole page. Grid items won't shrink below their content by default, so the
preview column gets `min-width: 0`.

## Tech

React 19 · TypeScript (strict) · Vite · Vitest · Testing Library

## Run it locally

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run unit and component tests |
| `npm run typecheck` | Type-check without building |
| `npm run build` | Production build into `dist/` |

## Deploy

Every push to `main` runs the tests, builds the app, and deploys it to GitHub
Pages through [GitHub Actions](.github/workflows/deploy.yml).

## License

[MIT](LICENSE)
