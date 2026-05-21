
## 2024-05-18 - Optimize array lookups in map loops
**Learning:** Found an instance of O(n) array lookups (`.find()`) inside a `.map()` loop in a React component's render function, resulting in poor performance for larger lists.
**Action:** When mapping over items and needing relation lookup, always pre-compute a dictionary/Map using `useMemo` first, which provides O(1) lookups during rendering.
