## 2024-05-23 - Avoid Array.find() Inside Render Maps
**Learning:** O(n) array lookups (e.g., using `.find()`) inside rendering `.map()` loops for resolving relations cause unnecessary performance overhead as the dataset grows.
**Action:** Always pre-compute a lookup Map or Dictionary via `useMemo` for relational data to ensure O(1) lookups during re-renders, replacing `.find()` with `.get()`.
