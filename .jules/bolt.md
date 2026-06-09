## 2024-06-09 - Pre-compute Lookups in Render Loops
**Learning:** Codebase performance pattern: Avoid O(n) array lookups (like `.find()`) inside rendering `.map()` loops for relations, such as looking up related metadata in dynamic forms.
**Action:** Use `useMemo` to pre-compute an O(1) Map/dictionary lookup to maintain performance when arrays are rendered and relationships need to be resolved.
