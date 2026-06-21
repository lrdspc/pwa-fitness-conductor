## 2024-05-18 - WorkoutBuilder Render Loop
**Learning:** React component rendering with nested mapping arrays can hit O(N*M) time complexity if using `.find()` inside a `.map()`.
**Action:** Always pre-compute a dictionary/Map using `useMemo` for parent arrays when rendering relational data in a list to reduce complexity to O(N+M).
