# CLAUDE.md

Guidance for working in this repository.

## Project

An interactive, **minimalist** website that lets dancers search and browse
dance-shoe brands and models. Users explore a catalog of shoes, reorder/organize
results with drag-and-drop, and sort/filter by attributes like color, design,
price, rating, material, and shipping eligibility.

Design intent: **minimalist** — keep the UI clean and uncluttered, prefer
whitespace and a small set of clear controls over dense dashboards.

## Tech stack

- **React** (function components + hooks) bundled with **Vite**.
- Drag-and-drop via **@dnd-kit** (preferred over native HTML5 DnD for
  accessibility and touch support). If not yet installed, add `@dnd-kit/core`
  and `@dnd-kit/sortable`.
- Plain CSS (or CSS Modules). No heavy UI framework — minimalism is a goal.
- Catalog data starts as a static JS/JSON source under `src/data/`; treat it as
  the single source of truth until a real backend exists.

## Commands

> The project is being scaffolded. Once `package.json` exists, expect:

- `npm install` — install dependencies.
- `npm run dev` — start the Vite dev server (default http://localhost:5173).
- `npm run build` — production build to `dist/`.
- `npm run preview` — serve the production build locally.

If a script is missing, check `package.json` rather than assuming.

## Suggested structure

```
src/
  main.jsx              # React entry
  App.jsx               # layout + state for catalog/sort/filter
  components/
    ShoeCard.jsx        # single shoe (draggable)
    ShoeGrid.jsx        # sortable/droppable list of cards
    SortBar.jsx         # sort + filter controls
    ShippingBadge.jsx   # shipping eligibility display
  data/
    shoes.js            # catalog (source of truth for now)
  lib/
    sort.js             # pure sorting/comparison helpers
```

## Shoe data model

Every shoe object should carry the fields the UI sorts and filters on. Keep this
shape consistent across the catalog and any new data:

```js
{
  id: "string",            // stable unique id
  brand: "string",
  model: "string",
  color: "string",         // primary color (sortable/filterable)
  design: "string",        // e.g. "open-toe", "closed", "sneaker", "boot"
  priceUSD: 0,             // number, US dollars
  rating: 0,               // number 1–5 (supports halves, e.g. 4.5)
  material: "string",      // e.g. "leather", "suede", "satin", "synthetic"
  shipping: {
    eligibleLocations: ["string"], // regions/countries it ships to
    priceRange: { minUSD: 0, maxUSD: 0 } // shipping cost range in USD
  }
}
```

## Core features (keep these working)

1. **Drag-and-drop** — users can reorder shoe cards. Use `@dnd-kit/sortable`;
   keep drag handles keyboard-accessible.
2. **Sorting** — by `color`, `design`, `priceUSD`, `rating`, `material`, and
   **shipping eligibility** (eligible location + shipping `priceRange` in USD).
   Put comparison logic in `src/lib/sort.js` as pure functions so it stays
   testable.
3. **Search** — free-text match across brand/model (and ideally color/material).

When adding a new sortable attribute, also add the field to the data model above
and a corresponding option in `SortBar`.

## Conventions

- Match the surrounding code's style; favor small, focused components.
- Keep sorting/filtering logic **pure** and out of components.
- All monetary values are **USD**; ratings are on a **1–5** scale.
- Manual drag order is user intent — don't silently re-sort over it; treat
  applying a sort as an explicit user action.
