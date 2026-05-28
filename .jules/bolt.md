## 2026-05-28 - Pre-compute lookups to prevent O(n) array lookups
**Learning:** Found a common anti-pattern where `.find()` is called repeatedly inside rendering `.map()` loops for relations, causing O(n) lookups during re-renders.
**Action:** Always pre-compute a lookup Map or Dictionary via `useMemo` to ensure O(1) lookups during re-renders.
