## 2024-06-08 - O(1) Lookups in Render Loops
**Learning:** Using `.find()` inside a rendering array's `.map()` loop creates an O(n^2) or O(n * m) performance bottleneck during React re-renders. This is particularly noticeable when mapping over relational data (e.g., matching selected exercises to a larger list of available exercises).
**Action:** Always pre-compute a lookup `Map` (or dictionary object) using `useMemo` before the return statement, converting the lookup complexity from O(n) to O(1).
