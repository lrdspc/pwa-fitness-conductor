## 2024-12-04 - O(n) Array Lookups in Rendering Loops

**Learning:** When rendering relationships in lists (like mapping `workoutExercises` and needing `exercises` data), using `exercises.find(ex => ex.id === id)` inside the `.map()` loop causes O(n*m) complexity and unnecessary re-evaluations during every render cycle.

**Action:** Always pre-compute a lookup `Map` or Dictionary using `useMemo` for relations to ensure O(1) lookups during re-renders.
