# Phase 7: cleanup and optimisation (after the site test is clean; rerun the click and workflow suites once after)

No behaviour changes in this phase. Each item: before number → change → after number → tests green → commit.

1. **Dead code:** unused files, exports, components, routes, legacy screens (prove nothing imports them: grep +
   `npx knip` / `ts-prune` / `vulture` for Python). Delete. Unused dependencies (`npx depcheck`) removed.
2. **Big files:** split files over ~1,500 lines by feature (move code, keep exports), no logic change. Only if the test
   suite covers them well; otherwise list for later.
3. **Bundle:** `next build` route sizes before/after; dynamic-import heavy components (charts, editors, PDF, xlsx);
   no server-only libs in client bundles; images via `next/image`; fonts via `next/font`.
4. **API calls:** requests per page before/after; remove duplicates, add caching (`staleTime`, revision/304), batch
   multi-cell saves into one request.
5. **Database:** the 10 slowest queries (EXPLAIN ANALYZE on the local copy); add indexes as new reversible migrations;
   select only needed columns/JSON keys; paginate lists.
6. **Lighthouse:** main pages ≥ 90 performance and accessibility; record before/after.
7. **Docs:** CLAUDE.md, README, ARCHITECTURE, SECURITY, OPERATIONS, DEPLOYMENT match the code (no stale paths,
   correct schedules, env var names list).
8. **Consistency:** one logger, one date helper, one money module, one fetch wrapper with timeout + abort.
