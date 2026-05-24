## 2024-05-24 - Pre-computing Lookup Maps for O(1) Relational Data Rendering
**Learning:** Avoid using O(n) array lookups (e.g., using `.find()`) inside rendering loops (`.map()`) for relation lookups, especially as list sizes grow. This is an O(n*m) pattern that causes performance drops during re-renders.
**Action:** Always pre-compute a dictionary or Map via `useMemo` for O(1) lookups during rendering, achieving O(n+m) render complexity and significantly improving React rendering performance when dealing with nested relational rendering like Exercises in a Workout.
