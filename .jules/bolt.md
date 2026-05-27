## 2025-05-18 - Avoid O(n) array lookups inside rendering loops
**Learning:** Found an O(n) lookup (`.find()`) nested inside a `.map()` render loop in `WorkoutBuilder.tsx` used for mapping relational data (exercise thumbnails). This pattern creates performance bottlenecks as data scales.
**Action:** Always pre-compute a lookup Map/Dictionary using `useMemo` for relation mappings to guarantee O(1) lookups during re-renders, thereby avoiding O(n^2) scaling issues.
