# Layout Lab

A flexbox playground: change a setting, watch the layout respond, and copy the CSS.
Start from a real layout pattern, or click any box to give it its own settings.

**Live demo:** https://kyungkwon01.github.io/layout-lab/

## Features

- **Every flexbox container property:** `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content` and `gap`
- **Settings for each box:** click a box to set its `flex-grow`, `flex-shrink`, `flex-basis`, `order` and `align-self`
- **Presets for real layouts:** Centered, Navbar, Card row, Sidebar and Sticky footer, one click each, then keep adjusting
- **Axis arrows** that show which way the main and cross axes run, and turn when you change `flex-direction` or `flex-wrap`
- **Reset box** and **Reset all** to undo quickly
- **Generated CSS** that always matches the preview, with a one-click **Copy CSS** button
- **Honest output:** the CSS leaves out lines that would do nothing. `align-content` appears only once items can wrap, and a box gets a rule only for the settings you changed
- **A realistic preview:** 1–12 boxes of different sizes, so `stretch`, `baseline` and wrapping show a real difference
- **Keyboard and screen reader friendly:** native radio groups and sliders, labelled values like "24 px", boxes that are real buttons, labelled axis arrows, and announced "Copied!" feedback. The `order` control notes that it doesn’t change reading or Tab order

## How it works

All state lives in [`App`](src/App.tsx): the container settings, the number of
boxes, each box's own settings, and the selected box. The preview and the CSS
are both calculated from that state, so they can never disagree. The number of
boxes is kept separate on purpose: it isn't CSS, so it never reaches the copied
code. A preset and Reset all are the same operation, replacing the whole layout
at once.

The flexbox logic in [`src/flex.ts`](src/flex.ts) is plain TypeScript with no
React, so it's easy to test and to extend one property at a time. Two reusable
controls, [`OptionGroup`](src/components/OptionGroup.tsx) and
[`RangeControl`](src/components/RangeControl.tsx), handle every setting, for
the container and for each box.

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
