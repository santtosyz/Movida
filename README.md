# MOVIDA 3.0

MOVIDA is a mobile-first home management workspace. It connects household inventory, products and price history, budgeting, recurring maintenance, grocery planning, and a proactive household assistant.

## Product areas

- **Home dashboard:** a concise view of household progress, items still needed, estimated commitments, saved products, and upcoming maintenance.
- **Living inventory:** track items by room, quantity owned versus desired, category, condition, and location. Search and filter the inventory by household status and room.
- **Products and price history:** save products from store links, capture product details when available, record dated price observations, and review the recorded price range and trend.
- **Budget:** set a total budget and monthly savings target, compare estimated needs with registered purchases, and see the remaining amount.
- **Maintenance:** schedule one-time or recurring household tasks, link them to rooms and assets, and prioritize overdue and upcoming work.
- **Feira da Casa:** maintain a recurring shopping list, manage quantities and status, and query available Cambuí catalog results. Inventory shortages can be imported into the shopping list.
- **Household assistant:** local, rules-based recommendations that surface overdue maintenance, essential missing items, upcoming warranties, undecided purchases, and budget pressure.

## Connected workflows

- Marking a saved product as received updates the corresponding inventory item, or creates it when no matching item exists.
- The Feira da Casa can import missing quantities from the household inventory without duplicating existing list entries.
- The dashboard and assistant summarize the same inventory, products, budget, and maintenance data.

## Technology

- Next.js App Router and React
- TypeScript
- Supabase Auth and user-scoped data synchronization
- Local browser preferences for appearance
- Responsive mobile-first CSS and reduced-motion support

## Development

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

Required Supabase environment variables are documented in `src/lib/supabase.ts` and the deployment configuration. The application preserves the existing user-scoped data model; this release does not require a database migration.

## Scope and limitations

- Store links and catalog lookups depend on each provider's public availability and may require manual correction.
- Price history contains observations recorded by the user or captured from supported product pages. It is not a guarantee of live market pricing.
- The household assistant currently uses transparent local rules. It does not claim to be a generative AI service.
- The application does not place orders or process payments.
- Security, authentication, synchronization, and existing backup/restore workflows are intentionally kept outside the scope of this product redesign and remain in place.

## Release validation

Before promoting a preview to production, run typecheck and tests, confirm a successful Vercel production build, and manually verify the main workflows on a mobile device using an existing account.
