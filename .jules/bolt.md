
## 2023-11-20 - O(n) array lookups during rendering
**Learning:** Found a specific pattern in the application where O(n) array `.find()` lookups were being performed inside rendering loops (like `.map()` for exercises during workout generation). Since Next.js and React components re-render often, combining O(n) rendering paths and multiple data loops significantly harms rendering performance.
**Action:** When identifying rendering mapping loops that need cross-referencing to lookup data, proactively convert the reference data structures into an O(1) Map structure using `useMemo()` before entering the loop. This minimizes calculation latency per re-render cycle.
