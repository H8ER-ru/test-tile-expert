# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Dev server at http://localhost:5173
npm run build        # Type-check (tsc -b) then Vite bundle
npm run lint         # ESLint
npm run test         # Vitest (single run)
npm run test:watch   # Vitest (watch mode)
```

Run a single test file:
```bash
npx vitest run src/entities/cart/model/cartSlice.test.ts
```

## Architecture

Feature-Sliced Design (FSD) — each layer imports only from layers below it:

```
app → pages → widgets → entities → shared
```

- **`app/store/index.ts`** — Redux store with typed hooks `useAppDispatch` / `useAppSelector`; two slices: `cart` and `grid`.
- **`entities/cart/model/cartSlice.ts`** — Cart state, reducers (`addItem`, `removeItem`, `updateQuantity`), and memoised selectors (`selectSubtotal`, `selectShipping`, `selectGrandTotal`). Shipping is $25 unless subtotal > $500.
- **`entities/grid/model/gridSlice.ts`** — 7×7 design grid state.
- **`entities/tile/model/catalog.ts`** — Static `TILE_CATALOG` array (source of truth for available tiles).
- **`widgets/checkout/model/schema.ts`** — Zod schema for the checkout form; cross-field refinement validates card fields only when `paymentMethod === 'credit_card'`.
- **`shared/ui/Field.tsx`** — Reusable form field wrapper.
- **`pages/order/ui/OrderPage.tsx`** — Composes all widgets; handles mobile (1-col) vs desktop (3-col) layout.

### Path alias

`@/` resolves to `src/` — configured in both `vite.config.ts` and `tsconfig.app.json`.

## Styling

Tailwind CSS v4. Custom design tokens are defined via `@theme` in `src/index.css` (not `tailwind.config.js`):
- Colors: `cream`, `brown`, `terracotta`, `olive`, `gold`, `navy`, `border`
- Fonts: `font-display` (Playfair Display), `font-body` (Inter)

## Tests

Three test files covering business logic only:

| File | What it covers |
|------|----------------|
| `entities/cart/model/cartSlice.test.ts` | Cart reducers + subtotal/shipping/grand-total selectors |
| `entities/grid/model/gridSlice.test.ts` | Grid placement and clear operations |
| `widgets/checkout/model/schema.test.ts` | Zod validation for all form fields and payment methods |

No component/UI tests — Vitest is used without a DOM renderer.
