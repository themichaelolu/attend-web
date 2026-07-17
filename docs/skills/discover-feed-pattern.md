# Skill: SSR-seeded filterable feed pattern

## What this covers

A list/feed page (Discover) that: renders instantly via SSR on first load,
supports client-side filter switching without a full page reload, and shows
a real derived stat ("N things this week") computed from the same fetched
data rather than a separate call.

## Data Flow Pattern

```
app/(app)/page.tsx (Server Component)
  → use-case (getFeed) — SSR fetch, filter = "all"
  → DiscoverContainer (Client Component)
      → useDiscoverController (initialItems = SSR data)
          → TanStack Query, keyed ["feed", filter]
          → initialData only applies when filter === initialFilter,
            so switching filters cleanly falls through to a real fetch
      → DiscoverView (pure props → JSX)
```

The use-case returns a page-specific **view-model**, not the raw domain
entity: `FeedItem = { event: Event; goingFriends: User[] }`. `Event.going`
is normalized to user ids (correct domain shape), but the view needs real
`User` records to render avatars — that resolution happens once, in the
use-case, via a batch `getUsersByIds`. Never resolve ids in the View; it
can't fetch, and fabricating placeholder avatars there is worse than not
rendering them.

## Reusable Patterns Found

- **SSR + TanStack Query handoff**: fetch the default query variant on the
  server, pass it as `initialData` keyed to that exact variant. Any other
  variant (different filter, different page) still fetches normally.
- **Batch resolution over N+1 calls**: `getUsersByIds(ids)` instead of
  looping `getUserById` per id — keeps the mock "latency" honest and models
  what a real API would offer.
- **Derived stats live in the controller, not the View**: "this week" count
  needed `Date.now()`. Next 16's React Compiler ESLint rules
  (`react-hooks/purity`) reject impure calls (`Date.now()`, `new Date()`) in
  component/hook render bodies unless captured once via
  `useState(() => Date.now())`. Capture time-dependent values there, derive
  everything else with `useMemo`, and pass only the final computed value
  (`thisWeekEvents`, `todayLabel`) down as props — keeps the View pure and
  satisfies the linter for free.
- **Loading/Error/Empty as three early returns in the View**, driven by
  booleans the controller computes (`isLoading`, `isError`, `isEmpty`) —
  never inferred from `data` shape directly in the View.

## Controller Template

```ts
export function use<Page>Controller({ initialFilter, initialItems } = {}) {
  const [filter, setFilter] = useState(initialFilter);
  const [now] = useState(() => Date.now()); // only if time-derived values are needed
  const query = useQuery({
    queryKey: ["<feed>", filter],
    queryFn: () => getFeed(filter),
    initialData: filter === initialFilter ? initialItems : undefined,
  });
  const items = useMemo(() => query.data ?? [], [query.data]);
  return {
    filter, setFilter, items,
    isLoading: query.isLoading,
    isError: query.isError,
    isEmpty: !query.isLoading && !query.isError && items.length === 0,
    retry: () => query.refetch(),
    goToEvent: (id: string) => router.push(`/events/${id}`),
  };
}
```

## View Template

```tsx
interface <Page>ViewProps {
  items: FeedItem[];
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  onRetry: () => void;
  onSelectEvent: (id: string) => void;
}

export function <Page>View(props: <Page>ViewProps) {
  if (props.isLoading) return <Skeleton />;
  if (props.isError) return <ErrorFallback onRetry={props.onRetry} />;
  // isEmpty is checked inline (not an early return) when the page still
  // needs to render a header/filter row above the empty state.
}
```

## Test Boilerplate

```
describe("useXController")
  it("starts loading, then returns fetched items")
  it("reports an error state when the use-case rejects")
  it("reports empty when the feed resolves with no items")
  it("refetches with the new filter/param when setter is called")
  it("navigates to the correct route on select")

describe("XView")
  it("renders a skeleton while loading")
  it("renders content once loaded")
  it("renders an error fallback and retries on click")
  it("renders an empty state when there are no items")
  it("calls onFilterChange / onSelect on user interaction")
```

## Performance Decisions Made

- SSR the default filter only — every other filter is a genuine client
  fetch, so the tradeoff is: fast LCP for the common case, no waterfall for
  the rare case.
- No `next/image` needed on this page — event covers are CSS gradients, no
  raster assets. Revisit once Create Event supports photo uploads.
- No dynamic imports needed — no modals/charts on this page.

## Gotchas / Lessons Learned

- Next.js 16 typegen (`npx next typegen`) must be re-run after adding or
  removing a route file (e.g. deleting the boilerplate root `page.tsx`) or
  `tsc --noEmit` fails on a stale `.next/types/validator.ts` reference.
- Headless Chromium screenshots can render web fonts oddly (a correct DOM
  text node can look like the wrong glyph in a screenshot) when the font
  didn't fully load in the sandboxed run. Verify via DOM/computed-style
  inspection (`page.evaluate`), not just the screenshot, before treating a
  visual oddity as a bug.
