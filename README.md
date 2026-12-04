# H1CCUP — Apparel System

The clothing storefront lives at the repository root. It includes an interactive winter intro, a ten-piece interactive clothing rail, a filterable 16-product collection, and a saved shopping bag.

## Preview the storefront

From this folder:

```sh
python3 -m http.server 5174 --bind 127.0.0.1
```

Open http://127.0.0.1:5174/ (redirects to `brand.html`). Use an HTTP server rather than opening the HTML directly; the bag loads `catalog.json`.

The ready-to-run winter and rail bundles are included. No Node setup or database is required to preview the storefront.

## Edit and rebuild the storefront interactions

```sh
cd mern/client
npm ci
npm run typecheck
npm run build:rail
npm run build:winter
```

- Component: `mern/client/src/components/ui/product-rail-gallery.tsx`
- Demo garments: `mern/client/src/rail-items.ts`
- Mounting and lazy loading: `mern/client/src/rail-entry.tsx`
- Scoped Tailwind styles: `mern/client/src/rail.css`
- Static output: `rail-assets/product-rail.js` and `rail-assets/product-rail.css`

The component uses React, TypeScript, and scoped Tailwind utilities. No shadcn components are required by the supplied rail. Tailwind's global preflight is disabled to avoid resetting the existing storefront. The rail mounts near the viewport, has no autoplay, and respects reduced-motion preferences.

The winter scene is in `mern/client/src/winter/` and `winter.css`. `npm run build:winter` writes the browser bundles to `assets/winter/runtime/`. A Three.js depth mesh follows the Teton skyline, forest and riverbank for a subtle shift in perspective beneath fine drifting snow. Motion drives the sweater’s hover and tap gestures, and a small WebGL mesh deforms the supplied sweater photograph. The alpine photograph also works as a still backdrop with reduced motion or without WebGL 2.

## Storefront files

- `brand.html`: home page, interactive lookbook, collection, and journal
- `storefront.css`: responsive visual styles
- `storefront.js`: navigation, filtering, saved bag, and quantity controls
- `catalog.json`: canonical product IDs, prices, image paths, and categories
- `cart.html`: bag contents and totals
- `myexplore.html`: legacy URL redirected to the journal
- `THIRD_PARTY.md`: rail attribution and asset details

The catalog retains the original product IDs and USD prices. The bag uses the existing `luxe-cart-items` localStorage key and normalizes saved entries against the catalog. It persists on this device and updates across tabs. The rail garments are an interactive demo lookbook, separate from the catalog. Checkout and payments are not connected; the UI makes this explicit.

## Existing MERN sample

The standalone API-backed cart example remains in `mern/`. Its `npm run dev` command opens that sample on port 5173, **not the root storefront**. See [mern/README.md](mern/README.md) for database and server setup. The storefront refresh does not change its API or credentials.

## Verification

- `npm run typecheck`, `npm run build:rail`, and the existing `npm run build`
- Desktop rail opening, front/back switching, Escape dismissal, and restored keyboard focus
- Mobile rail selection and dragging, detail layout, and collapsible navigation
- Category filtering and saved bag add/increase/decrease/remove behavior across navigation and reload
- Responsive overflow checks at 320, 390, 820, and 1440 pixels

Run `npm run build:rail` after changing rail source and refresh the browser when using the static preview server.
