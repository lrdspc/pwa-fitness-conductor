## 2024-05-24 - O(n) Array Lookups in Rendering Loops
**Learning:** Found multiple instances of O(n) `.find()` calls on large arrays inside `.map()` rendering loops (e.g., matching IDs to entities for thumbnails). This causes redundant O(n^2) operations during every React re-render.
**Action:** Always pre-compute a lookup `Map` (or Dictionary object) using `useMemo` for any related data lookups needed inside a mapped list, reducing rendering complexity to O(n) total.
