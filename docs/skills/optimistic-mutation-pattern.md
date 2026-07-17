# Skill: Optimistic mutation with rollback (detail page)

## What this covers

A detail page (Event Detail) that reads one entity by route param and
supports multiple independent mutations against it (RSVP, post comment),
each reflected instantly in the UI before the server confirms, and rolled
back cleanly if the mutation fails. Also covers the SSR-by-id + notFound()
pattern for shareable/linkable detail pages.

## Data Flow Pattern

```
app/(app)/events/[id]/page.tsx (Server Component)
  → use-case (getEvent) — SSR fetch by id; notFound() if null
  → EventDetailContainer (Client Component)
      → useEventDetailController(eventId, initialDetail)
          → useQuery(["event", id], initialData: initialDetail)
          → useQuery(["me"], getCurrentUser)  — shared cache key, reusable
            by any other controller that needs the viewer's own identity
          → useMutation(setRsvp) — onMutate applies a pure optimistic
            transform, onError rolls back to the pre-mutation snapshot,
            onSettled invalidates to reconcile with the server
          → useMutation(postComment) — same shape
      → EventDetailView (pure props → JSX)
```

## Reusable Patterns Found

- **Pure optimistic-transform functions, tested in isolation.** Don't inline
  the optimistic state math inside `onMutate`. Extract it
  (`applyOptimisticRsvp(detail, status, me)`,
  `applyOptimisticComment(detail, comment)`) into a standalone module with
  no React/query dependency — it's then trivially unit-testable without
  mounting a `QueryClientProvider`, and the mutation wiring in the
  controller becomes thin plumbing.
- **Snapshot-and-restore rollback**: `onMutate` returns
  `{ previous: queryClient.getQueryData(key) }`; `onError` calls
  `queryClient.setQueryData(key, context.previous)`. This is the whole
  rollback mechanism — no manual "undo" logic needed.
- **`notFound()` vs. client `isNotFound`**: the Server Component calls
  Next's `notFound()` for the initial SSR request (real 404 status, custom
  `not-found.tsx`, wrapped in the nearest layout automatically). The
  controller *also* tracks an `isNotFound` derived boolean
  (`!isLoading && !isError && data === null`) for the rare case where a
  client-side refetch (not the initial load) discovers the entity is gone.
  Two mechanisms, two different triggers — don't try to collapse them into
  one.
- **Toggle-to-clear semantics belong in the service, not the view**: "click
  the status you already have to clear it" is domain behavior
  (`setEventRsvp` checks `wasSet` before deciding to add/omit), not a UI
  quirk — keeping it in the service means the same rule holds no matter
  which page eventually triggers an RSVP change.
- **Omit non-functional controls rather than stub them.** The source
  design had a "Message host" button and a plus-one stepper with no backing
  data model or feature. Both were left out rather than rendered as dead
  buttons — a control that does nothing on click is worse than not showing
  it.

## Controller Template

```ts
export function use<Detail>Controller({ id, initialDetail }) {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["<entity>", id], queryFn: () => getDetail(id), initialData: initialDetail });

  const mutation = useMutation({
    mutationFn: (arg) => doMutation(id, arg),
    onMutate: async (arg) => {
      await queryClient.cancelQueries({ queryKey: ["<entity>", id] });
      const previous = queryClient.getQueryData(["<entity>", id]);
      if (previous) queryClient.setQueryData(["<entity>", id], applyOptimistic(previous, arg));
      return { previous };
    },
    onError: (_e, _arg, ctx) => ctx?.previous !== undefined && queryClient.setQueryData(["<entity>", id], ctx.previous),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["<entity>", id] }),
  });

  return { data: query.data ?? null, isNotFound: !query.isLoading && !query.isError && query.data === null, mutate: mutation.mutate };
}
```

## View Template

Same three-state early-return shape as the feed pattern
(`isLoading` → skeleton, `isError` → `ErrorFallback`), plus a fourth:
`isNotFound` → `EmptyState`. Mutation-triggering controls take
`disabled={!online || isPending}` directly — no separate "offline mode" UI
branch needed, since `OfflineBanner` already covers the global notice.

## Test Boilerplate

```
describe("applyOptimistic<X>")  // pure function, no query client needed
  it("adds/updates the target state")
  it("clears/toggles when re-applied with the same value")
  it("leaves unrelated state untouched")

describe("use<Detail>Controller")
  it("returns loading:true before data resolves")
  it("returns data correctly after successful fetch")
  it("returns error correctly after failed fetch")
  it("reports not-found when the use-case resolves null")
  it("calls the mutation use-case with correct args")
  it("optimistically reflects the change before the mutation resolves")
  it("rolls back the optimistic update if the mutation fails")
  it("exposes the current online/offline status")

describe("<Detail>View")
  it("renders a skeleton while loading")
  it("renders an error fallback and retries on click")
  it("renders a not-found state")
  it("renders content once loaded")
  it("calls the mutation handler on user interaction")
  it("disables mutation controls when offline")
```

## Performance Decisions Made

- SSR by id (not ISR/SSG) — this data changes per-RSVP and the id space is
  unbounded/private-event-inclusive, so static generation doesn't fit.
  Fast LCP still comes from SSR + `initialData` handoff, not from caching.
- Confetti and the Share `Sheet` are plain conditional renders, not
  `next/dynamic` — both are tiny (no chart/editor/map-sized dependency), so
  lazy-loading them would add a network round-trip for no bundle-size win.

## Gotchas / Lessons Learned

- A mocked-rejection test (`mockRejectedValue`) can reject before
  `waitFor` ever observes the intermediate optimistic state — the
  assertion becomes flaky, not wrong. Use a manually-resolved/rejected
  `Promise` (capture the `resolve`/`reject` callback) when the test needs
  to assert an in-flight state before settling it.
- Vitest module isolation is per **file**, not per **test**. Use-case tests
  that mutate the shared mock "DB" module must pick distinct fixture
  records per `it()` (or run in a fresh file) — otherwise mutations from
  an earlier test in the same file leak into a later one.
