## 2024-05-18 - Avoid O(n) array lookups in render loops
**Learning:** Found a common anti-pattern where `array.find()` is used inside `.map()` rendering loops. In Next.js, this causes an O(n) lookup per item rendered, which can become a bottleneck when arrays are large (e.g. lists of exercises).
**Action:** Always pre-compute a dictionary/Map using `useMemo` for O(1) lookups during rendering for relational data.
