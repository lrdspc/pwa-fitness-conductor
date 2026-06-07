## 2024-05-18 - Avoid O(n) array lookups in map renderer
**Learning:** Found an `O(n)` `.find()` call inside a `.map()` loop in a React component's renderer (`WorkoutBuilder.tsx`). This pattern evaluates to `O(n * m)` during rendering, harming performance.
**Action:** Used `useMemo` to construct a lookup dictionary `Map<ID, T>` to bring lookup times to `O(1)`, resulting in an `O(m)` performance profile for rendering elements.
