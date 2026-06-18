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

Every catalog entry follows this shape (see `src/data/shoes.js`). Keep it
consistent across the catalog and any new data:

```js
{
  id: "string",            // stable unique id (kebab-case of the brand)
  brand: "string",
  style: "string | null",  // e.g. "Low-Top Canvas" (null if unknown)
  shipping: {
    worldwide: true,                 // true = ships globally
    location: "string",              // "Global" or a specific country
    freeShipping: "string | null"    // free-shipping terms, or null = none
  },
  source: {
    name: "string",        // store/source label, e.g. "Bailaz Official"
    url: "string | null"   // official link (null until filled in)
  }
}
```

**Optional enrichment fields** (not in the current brand source; add when
available — these power the original sorting spec): `color`, `design`,
`priceUSD`, `rating` (1–5), `material`.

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
