## 2023-10-27 - O(n) Array Lookups in Rendering Loops
**Learning:** Codebase pattern - using `.find()` inside rendering `.map()` loops for relations (e.g. mapping exercise details across multiple workout steps). This leads to O(n*m) complexity which grows problematically for users with large datasets.
**Action:** Always pre-compute a lookup Map or Dictionary via `useMemo` for static reference data (like lists of options, exercises, profiles) to ensure O(1) lookups during re-renders.
