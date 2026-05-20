## 2024-05-15 - Replace O(n) array lookups in render loops with O(1) Dictionary lookups
**Learning:** Avoid O(n) array lookups (e.g., using `.find()`) inside rendering `.map()` loops for relations, as they cause performance issues when scaling.
**Action:** Pre-compute a lookup Map or Dictionary via `useMemo` to ensure O(1) lookups during re-renders.
