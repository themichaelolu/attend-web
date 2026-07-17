# attend.

A production-grade social event platform built with Next.js 16, React 19, and TanStack Query. Plan, discover, and attend events with friends.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS v4 |
| State / data fetching | TanStack Query v5 |
| Validation | Zod v4 |
| Testing | Vitest + Testing Library |
| Language | TypeScript (strict) |

---

## Architecture

Strict **MVC** layering — each layer has one job and only depends on layers below it.

```
src/
├── models/          # Zod schemas + inferred TypeScript types
├── services/        # Mock I/O (120ms artificial latency, snapshot copies)
├── use-cases/       # Pure business logic — composes services, no UI concerns
├── controllers/     # React hooks — TanStack Query + router, no JSX
├── views/           # Pure components — props → JSX, no data fetching
├── hooks/           # Shared React hooks (useOnlineStatus)
├── lib/             # Pure utilities (format, pricing)
└── components/      # Shared UI primitives (Button, Avatar, Cover, …)
```

### Key rules
- **Views** receive all data as props — no `useQuery` inside view components
- **Controllers** return a flat object of data + callbacks — no JSX
- **Services** return snapshot copies (via `cloneEvent()`) — callers can't mutate the store by accident
- **Use-cases** are the only layer that combines multiple services or enforces business rules

---

## Pages

| Route | Page | Notes |
|---|---|---|
| `/` | Discover feed | Filter chips, featured card, this-week section |
| `/events/[id]` | Event detail | RSVP (going/maybe/declined), comments, confetti on "going" |
| `/events/[id]/checkout` | Checkout | Tier picker, quantity stepper, receipt; outside `(app)` layout |
| `/events/[id]/dashboard` | Organizer dashboard | Overview (stats, bar chart, funnel), Guests (check-in / nudge), Tickets, Tools |
| `/my` | My Events | Upcoming / Hosting / Past tabs |
| `/inbox` | Inbox | Notification feed (RSVP, comment, reminder, payment) |
| `/profile` | Profile | Stats, bio, settings rows |

**Create Event** is a 3-step modal launched from the Sidebar "New event" button (title/date/location → description/look → price/capacity).

---

## Data layer (mock)

The app uses an **in-memory mock database** (`src/services/mock-db.ts`) instead of a real API. Seed data includes:

- **5 events** — free, paid (tiered), unlisted, public, private
- **10 friend users** + the signed-in user (Maya Reyes)
- **5 notifications** across all kinds

To swap in a real backend, replace the service files in `src/services/` — the use-cases, controllers, and views require no changes.

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

### Other commands

```bash
npm test             # Vitest (watch mode)
npm run test:run     # Vitest (single run)
npm run build        # Production build
npm run lint         # ESLint
npx tsc --noEmit     # Type-check
npx next typegen     # Regenerate route types (run after adding routes)
```

---

## Testing

19 test files, 121 tests. Tests live next to the code they cover.

```
src/lib/pricing.test.ts
src/lib/format.test.ts
src/use-cases/*/…test.ts
src/controllers/*/…test.tsx
src/views/*/…test.tsx
```

**Patterns used:**
- Use-case tests hit the real mock-db (no mocking) — file-level isolation ensures a fresh module per file
- Controller tests mock use-cases via `vi.mock()`, use a `QueryClientWrapper` provider
- View tests mock the controller hook, test only rendering + interaction
- Optimistic rollback tested with a deferred Promise so the in-flight state can be asserted before rejection

---

## Offline support

- `useOnlineStatus` (via `useSyncExternalStore`) propagates `navigator.onLine` throughout the app
- `OfflineBanner` appears at the top of every page in the `(app)` layout and on the checkout layout
- RSVP buttons and the Pay button disable themselves when offline

---

## Design tokens

All visual tokens are CSS custom properties defined in `src/app/globals.css` under `@theme`:

```css
--bg, --surface, --ink, --ink-50, --ink-08 …
--primary, --primary-10, --on-primary …
--danger, --font-display, --font-ui, --font-mono
```

Light and dark themes are both defined; the active theme follows the OS preference via `prefers-color-scheme`.
