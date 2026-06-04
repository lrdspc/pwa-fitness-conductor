## 2024-05-24 - Pre-compute Lookups in React Renders
**Learning:** O(n) array lookups (like `.find()`) inside rendering loops (like `.map()`) can cause performance bottlenecks when iterating over related items (e.g., matching workout exercises to a list of all exercises).
**Action:** Always pre-compute a lookup dictionary using `useMemo` for static datasets that need to be accessed frequently during renders. This converts O(n*m) complexity to O(n+m), ensuring scalable O(1) lookups.
