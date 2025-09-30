# ABC Rental — Scheduling Card (Angular 17, Standalone)

A focused implementation of the scheduling card from the ABC Rental mock. Includes date/time selection, earliest-slot recommendations, timezone selector, a11y treatments, and suggestions for earlier bookings.

## Quick Start

```bash
npm install
npm start
# open http://localhost:4200
```

## Tech

- Angular 17 (standalone components)
- TypeScript (strict), SCSS
- RxJS signals API (`signal`, `computed`)
- No external UI libraries

## Features

- Time slot grid with disabled state + selection
- Earliest slot **preselected**; **Quick Pick (earliest)** action
- **Urgency** banner and **Recommended** badges
- **Timezone** selector
- **Toast** confirmation (non-blocking)
- **LocalStorage** selection persistence
- **Accessible dialog** for “Show More Dates” (focus trap, ESC to close, restore focus)
- Keyboard support (Enter/Space), visible focus, screen-reader friendly labels

## Accessibility

- `section[role="region"]` with `aria-labelledby`
- Buttons for all actions (no divs), `aria-pressed` on selected slot
- Dialog is `role="dialog" aria-modal="true"`; focus management + ESC close + tab trapping
- Toast uses `role="status" aria-live="polite"`
- Skip link: “Skip to scheduling”
- High-contrast focus outlines
- Timezone select has accessible label

## Design Tokens

Edit `src/styles.scss` under `:root { ... }` to paste your Figma tokens (brand colors, radii, shadows, etc.).
